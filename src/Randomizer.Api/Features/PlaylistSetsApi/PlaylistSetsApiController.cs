using System.Linq.Expressions;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Randomizer.Api.Features.Authentication;
using Randomizer.Dal;

namespace Randomizer.Api.Features.PlaylistSetsApi;


[ApiController]
[Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Policy = RouteUserIdAuthorizationHandler.RouteUserIdPolicyName)]
[Route("api/v1/users/{userId}/playlist-sets")]
public class PlaylistSetsApiController(RandomizerContext dbContext) : ControllerBase
{
	private readonly Expression<Func<PlaylistSet, GetPlaylistSetApiModel>> playlistSetProjection = (x) => new GetPlaylistSetApiModel
	{
		Playlists = x.PlaylistSetPlaylistMappings.Select(x => new PlaylistMetadata
		{
			PlaylistType = x.Playlist.PlaylistType,
			PlaylistName = x.Playlist.PlaylistName,
			RemotePlaylistId = x.Playlist.RemotePlaylistId,
			TrackCount = x.Playlist.TrackCount,
			PlaylistId = x.PlaylistId
		}).ToList(),
		PlaylistSetId = x.PlaylistSetId,
		PlaylistSetName = x.PlaylistSetName
	};

	[HttpGet("{playlistSetId:Guid}")]
	[ProducesResponseType(typeof(GetPlaylistSetApiModel), 200)]
	[ProducesResponseType(typeof(ValidationProblemDetails), 400)]
	[ProducesResponseType(typeof(ProblemDetails), 401)]
	[ProducesResponseType(typeof(ProblemDetails), 404)]
	[ProducesResponseType(typeof(ProblemDetails), 500)]
	public async Task<IActionResult> GetPlaylistSet([FromRoute] string userId, [FromRoute] Guid playlistSetId)
	{
		var res = await dbContext.PlaylistSets.Where(x => x.UserId == userId && x.PlaylistSetId == playlistSetId)
						.Select(playlistSetProjection)
						.SingleOrDefaultAsync(HttpContext.RequestAborted);

		if (res == null)
		{
			return NotFound();
		}

		return Ok(res);
	}

	[HttpGet]
	[ProducesResponseType(typeof(List<GetPlaylistSetApiModel>), 200)]
	[ProducesResponseType(typeof(ValidationProblemDetails), 400)]
	[ProducesResponseType(typeof(ProblemDetails), 401)]
	[ProducesResponseType(typeof(ProblemDetails), 500)]
	public async Task<IActionResult> GetPlaylistSets([FromRoute] string userId)
	{
		var res = await dbContext.PlaylistSets.Where(x => x.UserId == userId)
				.Select(playlistSetProjection)
				.ToListAsync(HttpContext.RequestAborted);

		return Ok(res);
	}

	[HttpDelete("{playlistSetId:Guid}")]
	[ProducesResponseType(204)]
	[ProducesResponseType(typeof(ValidationProblemDetails), 400)]
	[ProducesResponseType(typeof(ProblemDetails), 401)]
	[ProducesResponseType(typeof(ProblemDetails), 404)]
	[ProducesResponseType(typeof(ProblemDetails), 500)]
	public async Task<IActionResult> DeletePlaylistSet([FromRoute] string userId, [FromRoute] Guid playlistSetId)
	{
		var res = await dbContext.PlaylistSets.Where(x => x.UserId == userId && x.PlaylistSetId == playlistSetId).ExecuteDeleteAsync(HttpContext.RequestAborted);
		if (res > 0)
		{
			return NoContent();
		}
		return NotFound();
	}

	[HttpPost]
	[ProducesResponseType(201)]
	[ProducesResponseType(typeof(ValidationProblemDetails), 400)]
	[ProducesResponseType(typeof(ProblemDetails), 401)]
	[ProducesResponseType(typeof(ProblemDetails), 422)]
	[ProducesResponseType(typeof(ProblemDetails), 500)]
	public async Task<IActionResult> AddPlaylistSet([FromRoute] string userId, [FromBody] UpdateOrCreatePlaylistSetApiModel payload)
	{
		var existingPlaylists = await dbContext.Playlists
						.Where(x => x.UserId == userId &&
								payload.Playlists.Contains(x.PlaylistId))
						.Select(x => x.PlaylistId)
						.ToListAsync(HttpContext.RequestAborted);

		var nonExistentPlaylists = existingPlaylists.Except(payload.Playlists);
		if (nonExistentPlaylists.Any())
		{
			return Problem("One or more playlists attached to this playlistSet does not exist", statusCode: 422);
		}

		dbContext.PlaylistSets.Add(new PlaylistSet
		{
			PlaylistSetName = payload.Name,
			UserId = userId,
			PlaylistSetPlaylistMappings = payload.Playlists.Select(x => new PlaylistSetPlaylistMapping
			{
				PlaylistId = x
			}).ToList()
		});
		await dbContext.SaveChangesAsync(HttpContext.RequestAborted);
		return Created();
	}

	[HttpPut("{playlistSetId:Guid}")]
	[ProducesResponseType(204)]
	[ProducesResponseType(typeof(ValidationProblemDetails), 400)]
	[ProducesResponseType(typeof(ProblemDetails), 401)]
	[ProducesResponseType(typeof(ProblemDetails), 404)]
	[ProducesResponseType(typeof(ProblemDetails), 422)]
	[ProducesResponseType(typeof(ProblemDetails), 500)]
	public async Task<IActionResult> UpdatePlaylistSet([FromRoute] string userId, [FromRoute] Guid playlistSetId, [FromBody] UpdateOrCreatePlaylistSetApiModel payload)
	{
		var res = await dbContext.PlaylistSets.Include(x => x.PlaylistSetPlaylistMappings).Where(x => x.UserId == userId && x.PlaylistSetId == playlistSetId).SingleOrDefaultAsync(HttpContext.RequestAborted);
		if (res == null)
		{
			return NotFound();
		}

		var existingPlaylists = await dbContext.Playlists
						.Where(x => x.UserId == userId &&
								payload.Playlists.Contains(x.PlaylistId))
						.Select(x => x.PlaylistId)
						.ToListAsync(HttpContext.RequestAborted);

		var nonExistentPlaylists = existingPlaylists.Except(payload.Playlists);
		if (nonExistentPlaylists.Any())
		{
			return Problem("One or more playlists attached to this playlistSet does not exist", statusCode: 422);
		}


		res.PlaylistSetName = payload.Name;
		res.PlaylistSetPlaylistMappings = payload.Playlists.ConvertAll(x => new PlaylistSetPlaylistMapping
		{
			PlaylistId = x,
			PlaylistSetId = playlistSetId
		});
		await dbContext.SaveChangesAsync(HttpContext.RequestAborted);
		return NoContent();
	}

}
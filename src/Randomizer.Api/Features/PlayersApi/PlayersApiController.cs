using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Randomizer.Api.Features.Authentication;
using Randomizer.Dal;

namespace Randomizer.Api.Features.PlayersApi;


[ApiController]
[Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Policy = RouteUserIdAuthorizationHandler.RouteUserIdPolicyName)]
[Route("api/v1/users/{userId}/playlist-sets/{playlistSetId:Guid}/player")]
public class PlaylistSetsApiController(RandomizerContext dbContext) : ControllerBase
{
	[HttpGet]
	[ProducesResponseType(typeof(GetPlayerApiModel), 200)]
	[ProducesResponseType(typeof(ValidationProblemDetails), 400)]
	[ProducesResponseType(typeof(ProblemDetails), 401)]
	[ProducesResponseType(typeof(ProblemDetails), 404)]
	[ProducesResponseType(typeof(ProblemDetails), 500)]
	public async Task<IActionResult> GetPlayer([FromRoute] string userId, [FromRoute] Guid playlistSetId)
	{
		var res = await dbContext.PlaylistSets.Where(x => x.PlaylistSetId == playlistSetId && x.UserId == userId)
						.Select(x => new
						{
							x.PlaylistSetId,
							Tracks = x.PlaylistSetPlaylistMappings.Select(y => new
							{
								y.Playlist.PlaylistType,
								Tracks = y.Playlist.PlaylistTracks.Select(z => new
								{
									z.TrackName,
									z.RemoteTrackId,
									z.PlaylistTrackId
								})
							}),
							Player = x.Player == null ? null : new
							{
								x.Player.CurrentTrackIndex,
								x.Player.OrderingSeed
							}
						})
						.AsSplitQuery()
						.SingleOrDefaultAsync(HttpContext.RequestAborted);

		if (res == null)
		{
			return NotFound();
		}
		int seed = res.Player?.OrderingSeed ?? 0;

		var random = new Random(seed);
		var tracks = res.Tracks.SelectMany(x => x.Tracks.Select(y => new GetPlayerTrackApiModel
		{
			LocalTrackId = y.PlaylistTrackId,
			RemoteTrackId = y.RemoteTrackId,
			TrackName = y.TrackName,
			TrackType = x.PlaylistType
		})).OrderBy(o => random.Next()).ToList();

		int index = 0;
		if (res.Player is not null && res.Player.CurrentTrackIndex < tracks.Count)
		{
			index = res.Player.CurrentTrackIndex;
		}


		return Ok(new GetPlayerApiModel
		{
			CurrentTrackIndex = index,
			Seed = seed,
			Tracks = tracks
		});
	}

	[HttpPut]
	[ProducesResponseType(204)]
	[ProducesResponseType(typeof(ValidationProblemDetails), 400)]
	[ProducesResponseType(typeof(ProblemDetails), 401)]
	[ProducesResponseType(typeof(ProblemDetails), 422)]
	[ProducesResponseType(typeof(ProblemDetails), 500)]
	public async Task<IActionResult> UpdatePlayer([FromRoute] string userId, [FromRoute] Guid playlistSetId, [FromBody] UpdatePlayerApiModel payload)
	{
		var res = await dbContext.PlaylistSets
				.Where(x => x.UserId == userId && x.PlaylistSetId == playlistSetId)
				.Select(x => new
				{
					x.PlaylistSetId,
					x.Player
				})
				.SingleOrDefaultAsync(HttpContext.RequestAborted);

		if (res == null)
		{
			return Problem("This playlist set does not exist", statusCode: 422);
		}
		var player = res.Player;
		if (player == null)
		{
			player = dbContext.Players.Add(new Player
			{
				PlaylistSetId = playlistSetId
			}).Entity;
		}
		player.CurrentTrackIndex = payload.CurrentTrackIndex;
		player.OrderingSeed = payload.Seed;

		await dbContext.SaveChangesAsync(HttpContext.RequestAborted);
		return NoContent();
	}

}
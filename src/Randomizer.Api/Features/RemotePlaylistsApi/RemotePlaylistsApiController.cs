using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Randomizer.Api.Features.RemotePlaylistsApi.RemotePlaylistsService;
using Randomizer.Dal;

namespace Randomizer.Api.Features.RemotePlaylistsApi;


[ApiController]
[Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
[Route("api/v1/remote-playlists")]
public class RemotePlaylistsApiController(IRemotePlaylistsServiceResolver serviceResolver) : ControllerBase
{
	[HttpGet]
	[ProducesResponseType(typeof(GetRemotePlaylistApiModel), 200)]
	[ProducesResponseType(typeof(ValidationProblemDetails), 400)]
	[ProducesResponseType(typeof(ProblemDetails), 401)]
	[ProducesResponseType(typeof(ProblemDetails), 404)]
	[ProducesResponseType(typeof(ProblemDetails), 500)]
	public async Task<ActionResult<GetRemotePlaylistApiModel>> GetRemotePlaylistContents([Required] string playlistId, [Required] MusicProvider musicProvider)
	{
		var res = await serviceResolver.GetService(musicProvider)
						.GetPlaylistContents(playlistId, HttpContext.RequestAborted);

		return Ok(new GetRemotePlaylistApiModel
		{
			PlaylistId = playlistId,
			MusicProvider = musicProvider,
			PlaylistName = res.PlaylistName,
			Tracks = res.Tracks.ConvertAll<PlaylistTrackApiModel>(x => new()
			{
				RemoteTrackId = x.RemoteTrackId,
				TrackName = x.TrackName
			})
		});
	}
};
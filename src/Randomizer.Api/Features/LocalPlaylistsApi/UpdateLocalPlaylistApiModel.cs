using System.ComponentModel.DataAnnotations;
using Randomizer.Dal;

namespace Randomizer.Api.Features.LocalPlaylistsApi;

public record class UpdateLocalPlaylistApiModel
{
	[Required, MaxLength(255)]
	public required string PlaylistName { get; init; }

	public required MusicProvider MusicProvider { get; init; }
	public required List<PlaylistTrackApiModel> Tracks { get; init; }
	[MaxLength(100)]
	public required string RemotePlaylistId { get; init; }
}
public record class PlaylistTrackApiModel
{
	[MaxLength(100)]
	public required string RemoteTrackId { get; init; }
	[MaxLength(255)]
	public required string TrackName { get; init; }
}
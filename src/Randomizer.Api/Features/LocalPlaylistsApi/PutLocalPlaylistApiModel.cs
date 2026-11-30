using Randomizer.Dal;

namespace Randomizer.Api.Features.LocalPlaylistsApi;

public record class PutLocalPlaylistApiModel
{
	public required string PlaylistName { get; init; }
	public required MusicProvider MusicProvider { get; init; }
	public required List<PlaylistTrackApiModel> Tracks { get; init; }
	public required string RemotePlaylistId { get; init; }
}
public record class PlaylistTrackApiModel
{
	public required string RemoteTrackId { get; init; }
	public required string TrackName { get; init; }
}
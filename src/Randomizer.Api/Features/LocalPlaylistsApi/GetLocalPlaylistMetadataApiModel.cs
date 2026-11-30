using Randomizer.Dal;

namespace Randomizer.Api.Features.LocalPlaylistsApi;

public class GetLocalPlaylistMetadataApiModel
{
	public required string PlaylistName { get; init; }
	public required MusicProvider MusicProvider { get; init; }
	public required int TrackCount { get; init; }
	public required string RemotePlaylistId { get; init; }
}
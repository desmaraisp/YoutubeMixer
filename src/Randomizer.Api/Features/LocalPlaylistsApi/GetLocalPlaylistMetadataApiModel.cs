using Randomizer.Dal;

namespace Randomizer.Api.Features.LocalPlaylistsApi;

public class GetLocalPlaylistMetadataApiModel
{
	public required Guid PlaylistId { get; init; }
	public required string PlaylistName { get; init; }
	public required MusicProvider MusicProvider { get; init; }
	public required int TrackCount { get; init; }
	public required int UsedByPlaylistSets { get; init; }
	public required string RemotePlaylistId { get; init; }
}
using Randomizer.Dal;

namespace Randomizer.Api.Features.PlaylistSetsApi;

public record GetPlaylistSetApiModel
{
	public required string PlaylistSetName { get; init; }
	public required Guid PlaylistSetId { get; init; }
	public required List<PlaylistMetadata> Playlists { get; init; }
}

public record PlaylistMetadata
{
	public required Guid PlaylistId { get; init; }
	public required string PlaylistName { get; init; }
	public required string RemotePlaylistId { get; init; }
	public required int TrackCount { get; init; }
	public required MusicProvider PlaylistType { get; init; }
}
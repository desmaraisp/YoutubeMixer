namespace Randomizer.Dal;

public class Playlist
{
	public Guid PlaylistId { get; set; }
	public required string PlaylistName { get; set; }
	public required string RemotePlaylistId { get; set; }
	public required MusicProvider PlaylistType { get; set; }
	public required int TrackCount { get; set; }
	public required string UserId { get; set; }

	public List<PlaylistTrack> PlaylistTracks { get; set; } = [];
	public List<PlaylistSetPlaylistMapping> PlaylistSetPlaylistMappings { get; set; } = [];
}
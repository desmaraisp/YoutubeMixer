namespace Randomizer.Dal;

public class PlaylistTrack
{
	public Guid PlaylistTrackId { get; set; }
	public required string TrackName { get; set; }
	public required string RemoteTrackId { get; set; }

	public Guid PlaylistId { get; set; }
	public Playlist Playlist { get; set; } = null!;
}
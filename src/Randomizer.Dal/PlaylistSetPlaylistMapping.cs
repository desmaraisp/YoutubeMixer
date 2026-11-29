namespace Randomizer.Dal;

public class PlaylistSetPlaylistMapping
{
	public Guid PlaylistSetPlaylistMappingId { get; set; }
	public Guid PlaylistSetId { get; set; }
	public PlaylistSet PlaylistSet { get; set; } = null!;
	public Guid PlaylistId { get; set; }
	public Playlist Playlist { get; set; } = null!;
}
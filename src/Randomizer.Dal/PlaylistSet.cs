namespace Randomizer.Dal;

public class PlaylistSet
{
	public Guid PlaylistSetId { get; set; }
	public required string PlaylistSetName { get; set; }
	public required string Owner { get; set; }
	public List<PlaylistSetPlaylistMapping> PlaylistSetPlaylistMappings { get; set; } = [];
	public Player? Player { get; set; } = null!;
}
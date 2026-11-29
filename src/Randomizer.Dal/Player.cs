namespace Randomizer.Dal;

public class Player
{
	public Guid PlayerId { get; set; }
	public int CurrentTrackIndex { get; set; }
	public int OrderingSeed { get; set; }

	public Guid PlaylistSetId { get; set; }
	public PlaylistSet PlaylistSet { get; set; } = null!;
}
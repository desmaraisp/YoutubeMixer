using System.ComponentModel.DataAnnotations;

namespace Randomizer.Api.Features.PlaylistSetsApi;

public record UpdateOrCreatePlaylistSetApiModel
{
	[Required, MaxLength(255)]
	public required string Name { get; init; }
	public required List<Guid> Playlists { get; init; }
}
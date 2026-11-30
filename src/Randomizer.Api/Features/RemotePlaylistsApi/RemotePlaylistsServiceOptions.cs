using System.ComponentModel.DataAnnotations;

namespace Randomizer.Api.Features.RemotePlaylistsApi;

public class RemotePlaylistsServiceOptions
{
	[Required]
	public required string SpotifyClientId { get; init; }

	[Required]
	public required string SpotifyClientSecret { get; init; }

	public YoutubeServiceImplementation YoutubeServiceImplementation { get; init; } = YoutubeServiceImplementation.GoogleApi;
}

public enum YoutubeServiceImplementation
{
	Fake,
	GoogleApi
}
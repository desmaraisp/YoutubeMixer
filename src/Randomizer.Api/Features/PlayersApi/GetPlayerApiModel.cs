using Randomizer.Dal;

namespace Randomizer.Api.Features.PlayersApi;

public record GetPlayerApiModel
{
	public required int Seed { get; init; }
	public required int CurrentTrackIndex { get; init; }
	public required List<GetPlayerTrackApiModel> Tracks { get; init; }
}

public record GetPlayerTrackApiModel
{
	public required Guid LocalTrackId { get; init; }
	public required string RemoteTrackId { get; init; }
	public required MusicProvider TrackType { get; init; }
	public required string TrackName { get; init; }
}

public record UpdatePlayerApiModel
{
	public required int Seed { get; init; }
	public required int CurrentTrackIndex { get; init; }
}

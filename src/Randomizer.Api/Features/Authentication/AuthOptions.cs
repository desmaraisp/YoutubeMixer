using System.ComponentModel.DataAnnotations;

namespace Randomizer.Api.Features.Authentication;

public record class AuthOptions
{
	[Required]
	public required string FirebaseProjectId { get; init; }

	public bool InsecureAllowUnsignedTokens { get; init; }
}

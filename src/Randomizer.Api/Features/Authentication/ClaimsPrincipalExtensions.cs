using System.Security.Claims;

namespace Randomizer.Api.Features.Authentication;

public static class ClaimsPrincipalExtensions
{
	public static string? GetUserId(this ClaimsPrincipal user)
	{
		return user.Identities.FirstOrDefault()?.Claims.Single(x => x.Type == ClaimTypes.NameIdentifier).Value;
	}
}
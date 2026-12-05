using Microsoft.AspNetCore.Authorization;

namespace Randomizer.Api.Features.Authentication;

public class VerifiedEmailRequirement : IAuthorizationRequirement
{
}

public class VerifiedEmailHandler : AuthorizationHandler<VerifiedEmailRequirement>
{
	protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, VerifiedEmailRequirement requirement)
	{
		var emailVerified = context.User.Identities.FirstOrDefault()?.Claims.FirstOrDefault(x => x.Type == "email_verified");
		if (emailVerified is null || !bool.TryParse(emailVerified.Value, out var boolValue) || !boolValue)
		{
			context.Fail(new AuthorizationFailureReason(this, "Email address not verified"));
		}

		context.Succeed(requirement);
		return Task.CompletedTask;
	}
}
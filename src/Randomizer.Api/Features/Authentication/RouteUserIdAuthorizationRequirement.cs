using Microsoft.AspNetCore.Authorization;

namespace Randomizer.Api.Features.Authentication;

public class RouteUserIdAuthorizationRequirement : IAuthorizationRequirement
{
}

public class RouteUserIdAuthorizationHandler : AuthorizationHandler<RouteUserIdAuthorizationRequirement>
{
	public const string RouteUserIdPolicyName = "RouteUserId";
	protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, RouteUserIdAuthorizationRequirement requirement)
	{
		if (context.Resource is not HttpContext httpContext)
		{
			context.Fail();
			return Task.CompletedTask;
		}

		var userIdInUrl = httpContext.Request.RouteValues["userId"]?.ToString();
		if (string.IsNullOrWhiteSpace(userIdInUrl))
		{
			context.Fail();
			return Task.CompletedTask;
		}

		var userId = context.User.GetUserId();
		if (userIdInUrl != userId)
		{
			context.Fail();
			return Task.CompletedTask;
		}

		context.Succeed(requirement);
		return Task.CompletedTask;
	}
}
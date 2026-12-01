using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using Microsoft.IdentityModel.Protocols.OpenIdConnect;

namespace NorthwindTradersAPI
{
    public class CustomAuthorizationAttribute : Attribute, IAuthorizationFilter
    {
        public void OnAuthorization(AuthorizationFilterContext context)
        {
            var header = context.HttpContext.Request.Headers["Authorization"].FirstOrDefault();
            var token = header?.Split(" ").LastOrDefault();
            if (string.IsNullOrEmpty(token))
            {
                context.Result = new JsonResult(
                    "You are not authorized to access this resource.")
                {
                    StatusCode = StatusCodes.Status401Unauthorized
                };
            }
            else
            {
                var tokenValidator = context
                    .HttpContext
                    .RequestServices
                    .GetRequiredService<TokenValidator>();
                var status = tokenValidator.ValidateToken(token).Result;
                if (!status)
                {
                    context.Result = new JsonResult(
                    "You are not authorized to access this resource.")
                    {
                        StatusCode = StatusCodes.Status401Unauthorized
                    };
                }
            }
        }
    }
}

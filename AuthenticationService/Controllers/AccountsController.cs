using AuthenticationService.Infrastructure;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace AuthenticationService.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AccountsController : ControllerBase
    {
        ILogger<AccountsController> _logger; 
        public AccountsController(ILogger<AccountsController> logger)
        {
            _logger = logger;
        }
        [HttpPost]
        public async Task<ActionResult<AuthResponse>> Authenticate(AuthRequest request)
        {
            _logger.LogInformation("Authenticate Method called.");
            var user = new UserService().Authenticate(
                request.EmailId, request.Password);
            if (user == null)
            {
                _logger.LogError("User not validated.");
                return Unauthorized();
            }
            else
            {
                _logger.LogInformation("User validated. Generating token");
                var token = new TokenManager().GenerateJwtToken(user);
                if (string.IsNullOrWhiteSpace(token))
                {
                    _logger.LogInformation("Token not generated.");
                    return StatusCode(500, "Token not generated");
                }
                var response = new AuthResponse
                {
                    EmailId = request.EmailId,
                    RoleName = user.RoleName,
                    Token = token
                };
                return Ok(response);
            }
        }
        [HttpGet(template: "validate")]
        public async Task<IActionResult> Validate()
        {
            if (HttpContext.Items["email"]==null && 
                HttpContext.Items["role"]==null)
            {
                return Unauthorized(new { Status = false});
            } else
            {
                return Ok(new { Status = true });
            }
        }
    }
}

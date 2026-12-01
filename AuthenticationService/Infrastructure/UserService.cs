using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Reflection.Metadata.Ecma335;
using System.Security.Claims;
using System.Text;

namespace AuthenticationService.Infrastructure
{
    public class AuthRequest
    {
        public string EmailId {  get; set; }
        public string Password { get; set; }
    }
    public class AuthResponse
    {
        public string EmailId { get; set; }
        public string RoleName {  get; set; }
        public string Token {  get; set; }
    }
    public record User(string EmailId, string Password, string RoleName); 
    
    public class UserService
    {
        static List<User> usersList =
        [
            new User("admin1", "admin_12", "Administrator"),
            new User("admin2", "admin_12", "Administrator"),
            new User("user1", "user_12", "User"),
            new User("user2", "user_12", "User"),
        ];
        public User Authenticate(string emailId, string password)
        {
            return usersList.FirstOrDefault(
                c => c.EmailId == emailId && c.Password == password)!;
        }
        public bool Validate(string emailId)
        {
            return usersList.Any(c=>c.EmailId==emailId);
        }
    }
    public record AppSettings(string AppName="AuthService")
    {
        public string SecretKey { get; set; } = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456";
        public byte[] SecretKeyBytes { 
            get => Encoding.UTF8.GetBytes(SecretKey); 
        }
        public SymmetricSecurityKey SecurityKey
        {
            get => new SymmetricSecurityKey(SecretKeyBytes);
        }
        public SigningCredentials SigningCredentials
        {
            get => new SigningCredentials(SecurityKey,
                SecurityAlgorithms.HmacSha256);
        }
    }
    public class TokenManager
    {
        const string email = "EmailId";
        const string role = "RoleName"; 
        public string GenerateJwtToken(User user)
        {
            var appSettings = new AppSettings();
            var identity = new ClaimsIdentity([
                new Claim(email, user.EmailId),
                new Claim(role, user.RoleName),
            ]);
            var signingCredentials = appSettings.SigningCredentials;
            SecurityTokenDescriptor descriptor = new SecurityTokenDescriptor
            {
                Subject = identity,
                Expires = DateTime.UtcNow.AddDays(1),
                SigningCredentials = signingCredentials
            };
            var tokenHandler = new JwtSecurityTokenHandler();
            var token = tokenHandler.CreateToken(descriptor);
            return tokenHandler.WriteToken(token);
        }
        public (string EmailId, string RoleName) ValidateToken(string token)
        {
            var appSettings = new AppSettings();
            TokenValidationParameters parameters = new ()
            {
                ValidateIssuer = false,
                ValidateAudience = false,
                IssuerSigningKey = appSettings.SecurityKey,
                ClockSkew=TimeSpan.Zero
            };
            var tokenHandler = new JwtSecurityTokenHandler();
            tokenHandler.ValidateToken(token, parameters, out SecurityToken validatedToken); 
            if(validatedToken is not null)
            {
                var jwtToken = (validatedToken as JwtSecurityToken)!;
                var emailId = jwtToken.Claims.First(c => c.Type == email).Value;
                var roleName = jwtToken.Claims.First(c => c.Type == role).Value;
                return (emailId, roleName); 
            }
            return ("", "");
        }
    }
    public class JwtMiddleware
    {
        RequestDelegate _next; 
        ILogger<JwtMiddleware> _logger;

        public JwtMiddleware(
            RequestDelegate next, 
            ILogger<JwtMiddleware> logger) 
        => (_next, _logger) = (next, logger);
        public async Task Invoke(HttpContext context)
        {
            _logger.LogInformation("JwtMiddleware started."); 
            var header = context.Request.Headers["Authorization"].FirstOrDefault();
            var token = header?.Split(' ').LastOrDefault();
            if (!string.IsNullOrWhiteSpace(token))
            {
                _logger.LogInformation($"{token} is found.");
                var (emailId, roleName) = new TokenManager().ValidateToken(token);
                _logger.LogInformation(
                    $"Token validated. Email is {emailId} and Role is {roleName}");
                context.Items["email"] = emailId;
                context.Items["role"] = roleName;
            } else
            {
                _logger.LogError("Token missing/not found.");
            }
            _logger.LogInformation("JwtMiddleware execution ended.");
            await _next(context);
        }

    }
}


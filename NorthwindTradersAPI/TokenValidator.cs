namespace NorthwindTradersAPI
{
    public class TokenValidator
    {
        ILogger<TokenValidator> _logger;
        public TokenValidator(ILogger<TokenValidator> logger) => _logger = logger;

        public async Task<bool> ValidateToken(string token)
        {
            using (HttpClient client2 = new HttpClient())
            {
                client2.DefaultRequestHeaders.Authorization =
               new System.Net.Http.Headers.AuthenticationHeaderValue(
                   scheme: "Bearer",
                   parameter: token
                   );
                var resp1 = await client2.GetAsync(
                    "http://localhost:11500/api/accounts/validate"
                    );
                if (resp1.IsSuccessStatusCode)  //Status Code = 200 
                {
                    return true;
                }
                else
                {
                    return false;
                }
            }
        }
    }
}

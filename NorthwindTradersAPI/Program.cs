
using Microsoft.EntityFrameworkCore;
using NorthwindTradersAPI.DAL;

namespace NorthwindTradersAPI
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.
            //1. Get the connection string 
            var connStr = builder.Configuration.GetConnectionString("NorthwindConnection");
            //2. AddDbContext 
            builder.Services.AddDbContext<NorthwindDbContext>(
                options => options.UseSqlServer(connStr)
                           .UseQueryTrackingBehavior(
                                QueryTrackingBehavior.NoTracking)
                            );
            //3. Inject Repository 
            builder.Services.AddScoped<
                IProductRepository, 
                ProductRepository >();

             

            //Configure the CORS policy 
            builder.Services.AddCors(config =>
            {
                config.AddPolicy("AllowAll", options =>
                {
                    options
                    //.WithOrigins(
                    //    "http://www.capgemini.com", 
                    //    "http://localhost:4200"
                    //)
                    .AllowAnyOrigin() //*, all domains are allowed.
                    .AllowAnyHeader() //all HTTP headers like Accept, au... 
                    .AllowAnyMethod(); //allows all HTTP Verbs Get/Put/... 
                });
            });

            builder.Services.AddScoped<TokenValidator>();
            builder.Services.AddControllers(options =>
            {
                options.Filters.Add(new CustomAuthorizationAttribute());
            });

            // Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
            builder.Services.AddOpenApi();

            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.MapOpenApi();
            }
            app.UseCors(policyName: "AllowAll");
            //app.UseCors(policy =>
            //{
            //    policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
            //});
            app.UseAuthorization();

            app.MapControllers();
             
            app.Run();
        }
    }
}

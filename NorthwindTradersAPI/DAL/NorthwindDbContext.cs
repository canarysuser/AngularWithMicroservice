using Microsoft.EntityFrameworkCore;

namespace NorthwindTradersAPI.DAL
{
    public class NorthwindDbContext : DbContext
    { 
        public DbSet<Product> Products { get; set; }

        public NorthwindDbContext(
            DbContextOptions<NorthwindDbContext> options) : base(options) 
        { 
        }
    }
}

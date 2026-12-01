
using Microsoft.EntityFrameworkCore;

namespace NorthwindTradersAPI.DAL
{
    public class ProductRepository : IProductRepository
    {
        NorthwindDbContext _context;
        ILogger<ProductRepository> _logger;

        public ProductRepository(
            NorthwindDbContext context,
            ILogger<ProductRepository> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task<bool> CreateProductAsync(Product item)
        {
            _context.Products.Add(item);
            try
            {
                await _context.SaveChangesAsync();
                return true;
            }
            catch (Exception)
            {
                throw;
            }
        }

        public async Task<Product> GetProductAsync(int productId) =>
            await _context.Products
                    .AsNoTracking()
                    .FirstOrDefaultAsync(c => c.ProductId == productId);

        public async Task<IEnumerable<Product>> GetProductsAsync()
            => await _context.Products
                .AsNoTracking()
                .ToListAsync();

        public async Task<IEnumerable<Product>> GetProductsByCategoryAsync(int categoryId) =>
            await _context.Products
                .Where(c => c.CategoryId == categoryId)
                .AsNoTracking()
                .ToListAsync();
        

        public async Task<bool> RemoveProductAsync(int productId)
        {
            var item = _context.Products.Find(productId);
            try
            {
                if (item is not null)
                {
                    _logger.LogWarning($"{nameof(RemoveProductAsync)}: item is null");
                    _context.Products.Remove(item);
                    await _context.SaveChangesAsync();
                    return true;
                }
                else
                {
                    return false;
                }
            }
            catch (Exception)
            {
                _logger.LogError($"Error: {nameof(RemoveProductAsync)} ");
                throw;
            }
        }

        public async Task<bool> UpdateProductAsync(int productId, Product item)
        {
            var obj = _context.Products.Find(productId);
            try
            {
                if (obj is not null)
                {
                    _context.Products.Update(obj);
                    await _context.SaveChangesAsync();
                    return true;
                }
                else
                    return false;
            }
            catch (Exception)
            {
                throw;
            }

        }
    }
}

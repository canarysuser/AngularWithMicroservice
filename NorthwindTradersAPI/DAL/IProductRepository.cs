namespace NorthwindTradersAPI.DAL
{
    public interface IProductRepository
    {
        Task<IEnumerable<Product>> GetProductsAsync();
        Task<Product> GetProductAsync(int productId);
        Task<IEnumerable<Product>> GetProductsByCategoryAsync(int categoryId);
        Task<bool> CreateProductAsync(Product item);
        Task<bool> UpdateProductAsync(int productId, Product item);
        Task<bool> RemoveProductAsync(int productId);

    }
}

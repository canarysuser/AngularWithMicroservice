using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using NorthwindTradersAPI.DAL;

namespace NorthwindTradersAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        ILogger<ProductsController> _logger;
        IProductRepository _repository;
        public ProductsController(
            ILogger<ProductsController> logger,
            IProductRepository repository
            ) => (_logger, _repository) = (logger, repository);

        [HttpGet(template: "list")]
        public async Task<ActionResult<IEnumerable<Product>>> Get()
        {
            try
            {
                var products = await _repository.GetProductsAsync();
                return Ok(products);
            }
            catch (Exception ex)
            {
                _logger.LogError("Error at " + nameof(Get) + "Products");
                return StatusCode(500, ex.Message);
            }
        }
        [HttpGet(template: "categories/{categoryId:int}")]
        public async Task<ActionResult<IEnumerable<Product>>> GetBy(int? categoryId = 0)
        {
            try
            {
                var products = await _repository.GetProductsByCategoryAsync(categoryId ?? 0);
                if (products == null)
                {
                    _logger.LogWarning($"Product for category {categoryId} not found.");
                    return NotFound();
                }
                _logger.LogInformation($"returning Products for cateogry");
                return Ok(products);
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error at {nameof(GetBy)}category");
                return StatusCode(500, ex.Message);
            }
        }
        [HttpGet(template: "{productId:int}")]
        public async Task<ActionResult<Product>> GetProduct(int? productId = 0)
        {
            try
            {
                var product = await _repository.GetProductAsync(
                    productId: productId ?? 0
                );
                if (product == null)
                {
                    _logger.LogWarning($"Product {productId} not found.");
                    return NotFound();
                }
                _logger.LogInformation("Found and returned Product");
                return Ok(product);
            }
            catch (Exception ex)
            {
                _logger.LogError($"Error in {nameof(GetProduct)}.");
                return StatusCode(500, ex.Message);
            }
        }
        [HttpPut(template: "update/{productId:int}")]
        public async Task<ActionResult<bool>> Update(int? productId,
            [FromBody] Product model)
        {
            if (!ModelState.IsValid)
            {
                _logger.LogError("Model state is not valid.");
                return BadRequest("Missing elements in input model");
            }
            try
            {
                var result = await _repository.UpdateProductAsync(
                    productId ?? 0, model);
                _logger.LogInformation("Update succeeded.");
                return Ok(true);
            } catch (Exception ex)
            {
                _logger.LogError("Error updating Products");
                return StatusCode(500, ex.Message);
            }
        }
        [HttpPost(template: "create")]
        public async Task<ActionResult<bool>> CreateNew(Product product)
        {
            if (!ModelState.IsValid)
            {
                _logger.LogWarning("Missing fields in input arguments");
                return BadRequest("Missing fields in input arguments");
            }
            try
            {
                var result = await _repository.CreateProductAsync(product);
                _logger.LogInformation("Product created successfully");
                return Ok(result);
            } catch (Exception ex)
            {
                _logger.LogError("Error creating new product");
                return StatusCode(500, ex.Message);
            }
        }
        [HttpDelete(template: "{productId:int}")]
        public async Task<ActionResult<bool>> Delete(int? productId)
        {
            if(!productId.HasValue)
            {
                _logger.LogWarning("Missing input arguments");
                return BadRequest("Missing input arguments"); 
            }
            try
            {
                var result = await _repository.RemoveProductAsync(productId ?? 0);
                _logger.LogInformation("Delete operation completed successfully"); 
                return Ok(result);
            } catch (Exception ex)
            {
                _logger.LogError("Error deleting Product"); 
                return StatusCode(500, ex.Message);
            }
        }
    }
}

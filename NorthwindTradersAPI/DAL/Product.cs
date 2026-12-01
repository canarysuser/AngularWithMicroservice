using System.ComponentModel.DataAnnotations;

namespace NorthwindTradersAPI.DAL
{
    public class Product
    {
        [Key]
        public int ProductId {  get; set; }
        public string ProductName { get; set; }
        public decimal UnitPrice { get; set; }
        public short UnitsInStock { get; set; }
        public bool Discontinued {  get; set; }
        public int? CategoryId { get; set; }
    }
}

namespace API.Entities
{
    public class Product
    {
        public int ProductId { get; set; }
        public required string ProductName { get; set; }
        public required string Description { get; set; }
        public long Price { get; set; }
        public required string PictureUrl { get; set; }
        public required string Type { get; set; }

        public required string Brand { get; set; }
        public int QualityInStock { get; set; }

        public string? PublicId {get;set;}
    }
}
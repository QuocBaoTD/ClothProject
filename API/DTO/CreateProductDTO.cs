using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace API.DTO
{
    public class CreateProductDTO
    {
        [Required]
        public string ProductName { get; set; } = string.Empty;
        [Required]
        public string Description { get; set; } = string.Empty;
        [Required]
        [Range(100, double.PositiveInfinity, ErrorMessage = "Price must be greater than 0")]        
        public long Price { get; set; }
        [Required]
        public IFormFile File { get; set; } = null!;
        [Required]
        public required string Type { get; set; }
        [Required]
        public required string Brand { get; set; }
        [Required]
        [Range(0, 200)]
        public int QualityInStock { get; set; }
    }
}
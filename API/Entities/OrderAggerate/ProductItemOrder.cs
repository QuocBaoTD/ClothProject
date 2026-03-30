using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace API.Entities.OrderAggerate
{   
    [Owned]
    public class ProductItemOrder
    {
        public int ProductId { get; set; }
        public required string Name { get; set; }
        public required  string ImageUrl { get; set; }
    }
}
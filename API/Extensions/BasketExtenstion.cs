using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using API.DTO;
using API.Entities;
using API.Entities.OrderAggerate;
using Microsoft.EntityFrameworkCore;

namespace API.Extensions
{
    public static class BasketExtenstion
    {

        public static BasketDTO TotDto(this Basket basket)
        {
            return new BasketDTO
            {
                BasketId = basket.BasketId,
                ClientSecret = basket.ClientSecret,
                Coupon = basket.Coupon,
                BasketItems = basket.BasketItems.Select(p => new BasketItemDto
                {
                    ProductId = p.ProductId,
                    Name = p.Product.ProductName,
                    Price = p.Product.Price,
                    Brand = p.Product.Brand,
                    Type = p.Product.Type,
                    PictureUrl = p.Product.PictureUrl,
                    Quantity = p.Quantity
                
                }).ToList()
            };
        }


        public static async Task<Basket> GetBasketItemAsync(this IQueryable<Basket> query, string? basketId)
        {
            return await query.Include(p => p.BasketItems).ThenInclude(p => p.Product).FirstOrDefaultAsync(p => p.BasketId == basketId) ?? throw new Exception("Basket not found");
        }
        
    }
}
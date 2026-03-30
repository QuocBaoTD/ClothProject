using API.DTO;
using API.Entities.OrderAggerate;
using Microsoft.EntityFrameworkCore;

namespace API.Extensions
{
    public static class OrderExtension
    {
        public static IQueryable<OrderDTO> ProjectDTO(this IQueryable<Order> query)
        {
            return query.Select(p => new OrderDTO
            {
                Id = p.Id,
                BuyerEmail = p.BuyerEmail,
                OrderDate = p.OrderDate,
                ShippingAddress = p.ShippingAddress,
                PaymentSummary = p.PaymentSummary,
                DeliveryFee = p.DeliveryFee,
                SubTotal = p.SubTotal,
                OrderStatus = p.OrderStatus.ToString(),
                Discount = p.Discount,
                Total = p.GetTotal(),
                OrderItems = p.OrderItems.Select(x => new OrderItemDTO()
                {
                    ProductId = x.ProductItemOrder.ProductId,
                    Name = x.ProductItemOrder.Name,
                    PictureUrl = x.ProductItemOrder.ImageUrl,
                    Price = x.Price,
                    Quantity = x.Quantity
                }).ToList()
            }).AsNoTracking();
        }


        public static OrderDTO ToDTO(this Order p)
        {
            return new OrderDTO
            {
                Id = p.Id,
                BuyerEmail = p.BuyerEmail,
                OrderDate = p.OrderDate,
                ShippingAddress = p.ShippingAddress,
                PaymentSummary = p.PaymentSummary,
                DeliveryFee = p.DeliveryFee,
                SubTotal = p.SubTotal,
                OrderStatus = p.OrderStatus.ToString(),
                Total = p.GetTotal(),
                Discount = p.Discount,
                OrderItems = p.OrderItems.Select(x => new OrderItemDTO()
                {
                    ProductId = x.Id,
                    Name = x.ProductItemOrder.Name,
                    PictureUrl = x.ProductItemOrder.ImageUrl,
                    Price = x.Price,
                    Quantity = x.Quantity
                }).ToList()
            };
        }
    }
}
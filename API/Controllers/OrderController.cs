using API.Data;
using API.DTO;
using API.Entities;
using API.Entities.OrderAggerate;
using API.Extensions;
using API.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers
{
    public class OrderController : BaseApiController
    {
        private readonly ApplicationDbContext _dbContext;
        private readonly DiscountService _discountService;

        public OrderController(ApplicationDbContext dbContext, 
        DiscountService discountService)
        {
            _dbContext = dbContext;
            _discountService = discountService;
        }

        [HttpGet]
        public async Task<ActionResult<List<OrderDTO>>> GetOrders()
        {
            var orders = await _dbContext.Orders
                        .ProjectDTO()
                        .Where(p => p.BuyerEmail == User.GetUserName())
                        .ToListAsync();


            return orders;
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<OrderDTO>> GetOrderDetails(int id)
        {
            var order = await _dbContext.Orders
                        .ProjectDTO()
                        .Where(p => p.BuyerEmail == User
                        .GetUserName() && p.Id == id)
                        .FirstOrDefaultAsync();

            if (order is null)
            {
                return NotFound();
            }

            return order;
        }

        [HttpPost]
        public async Task<ActionResult> CreateOrder(CreatedOrderDTO orderDTO)
        {
            var basket = await _dbContext.Baskets.GetBasketItemAsync(Request.Cookies["basketId"]);

            if (basket is null || basket.BasketItems.Count == 0 || string.IsNullOrEmpty(basket.PaymentIntentId))
            {
                return BadRequest("Basket is empty or not found");
            }

            var item = CreateOrderItem(basket.BasketItems);

            if (item is null)
            {
                return BadRequest("item out of stock");
            }

            var subtotal = item.Sum(p => p.Quantity * p.Price);

            var deliveryFee = CalculateDeliveryFee(subtotal);

            var order = await _dbContext.Orders
                                .Include(p => p.OrderItems)
                                .FirstOrDefaultAsync(p => p.PaymentIntenId == basket.PaymentIntentId);


            long discount = 0;

            if (basket.Coupon != null)
            {
                discount = await _discountService.CalculateDiscountFromAmount(basket.Coupon, subtotal);
            }

            if (order is null)
            {
                order = new Order
                {
                    OrderItems = item,
                    BuyerEmail = User.GetUserName(),
                    ShippingAddress = orderDTO.ShippingAddress,
                    DeliveryFee = deliveryFee,
                    SubTotal = subtotal,
                    Discount = discount,
                    PaymentSummary = orderDTO.PaymentSummary,
                    PaymentIntenId = basket.PaymentIntentId
                };

                _dbContext.Orders.Add(order);
            }
            else
            {
                order.OrderItems = item;

            }

            var result = await _dbContext.SaveChangesAsync() > 0;

            if (!result) return BadRequest("Problem creating order");

            return CreatedAtAction(nameof(GetOrderDetails), new { id = order.Id }, order.ToDTO());
        }

        private static long CalculateDeliveryFee(long subtotal)
        {

            return subtotal > 1000 ? 0 : 500;
        }

        private static List<OrderItem>? CreateOrderItem(List<BasketItem> basketItems)
        {
            List<OrderItem> orderItems = [];

            foreach (var item in basketItems)
            {
                if (item.Product.QualityInStock < item.Quantity) return null;
                var OrderItem = new OrderItem()
                {
                    ProductItemOrder = new ProductItemOrder
                    {
                        ProductId = item.ProductId,
                        Name = item.Product.ProductName,
                        ImageUrl = item.Product.PictureUrl

                    },
                    Price = item.Product.Price,
                    Quantity = item.Quantity,
                };

                orderItems.Add(OrderItem);
                item.Product.QualityInStock -= item.Quantity;
            }


            return orderItems;

        }
    }
}
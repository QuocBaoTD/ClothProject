using API.Data;
using API.DTO;
using API.Entities.OrderAggerate;
using API.Extensions;
using API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Stripe;

namespace API.Controllers
{
    public class PaymentController(PaymentServices paymentServices, ApplicationDbContext context, IConfiguration configuration, ILogger<PaymentController> logger) : BaseApiController
    {
        private readonly PaymentServices _paymentServices = paymentServices;
        private readonly IConfiguration _configuration = configuration;
        private readonly ApplicationDbContext _context = context;
        private readonly ILogger<PaymentController> _logger = logger;

        [Authorize]
        [HttpPost]
        public async Task<ActionResult<BasketDTO>> CreateOrUpdatePaymentIntent()
        {
            var basket = await _context.Baskets.GetBasketItemAsync(Request.Cookies["basketId"]);

            if (basket == null)
            {
                return BadRequest("Problem with basket");
            }

            var intent = await _paymentServices.CreateOrUpdatePaymentIntent(basket);

            if (intent is null)
            {
                return BadRequest("Problem creating payment intent");
            }

            basket.PaymentIntentId ??= intent.Id;
            basket.ClientSecret ??= intent.ClientSecret;

            if (_context.ChangeTracker.HasChanges())
            {
                var result = await _context.SaveChangesAsync() > 0;

                if (!result)
                {
                    return BadRequest("Problem updating basket with intent");
                }
            }

            return basket.TotDto();
        }

        [HttpPost("webhook")]
        public async Task<IActionResult> StripeWebHook()
        {
            var json = await new StreamReader(Request.Body).ReadToEndAsync();

            try
            {
                var stripeEvent = ConstructStripeEvent(json);

                if (stripeEvent.Data.Object is not PaymentIntent paymentIntent)
                {
                    return BadRequest("Invalid event data");
                }

                if (paymentIntent.Status == "succeeded")
                {
                    await HandleSucceedPaymentIntent(paymentIntent);
                }
                else
                {
                    await HandleFailedPaymentIntent(paymentIntent);
                }
                return Ok();
            }
            catch (StripeException ex)
            {
                _logger.LogError(ex, "Stripe web hook error");
                return StatusCode(StatusCodes.Status500InternalServerError, "Webhook error");

            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Unexpected error occurred");
                return StatusCode(StatusCodes.Status500InternalServerError, "Unexpected error");
            }
        }

        private async Task HandleFailedPaymentIntent(PaymentIntent paymentIntent)
        {
            var order = await _context.Orders
                            .Include(p => p.OrderItems)
                            .FirstOrDefaultAsync(p => p.PaymentIntenId == paymentIntent.Id)
                            ?? throw new Exception("Order not found");

            foreach (var item in order.OrderItems)
            {
                var productItem = await _context.Products.FindAsync(item.ProductItemOrder.ProductId)
                                    ?? throw new Exception("Problem updating in order stock");

                productItem.QualityInStock += item.Quantity;
            }
            order.OrderStatus = OrderStatus.PaymentFailed;

            await _context.SaveChangesAsync();
        }

        private async Task HandleSucceedPaymentIntent(PaymentIntent paymentIntent)
        {
            var order = await _context.Orders.Include(p => p.OrderItems).FirstOrDefaultAsync(p => p.PaymentIntenId == paymentIntent.Id) ?? throw new Exception("Order not found");


            if (order.GetTotal() != paymentIntent.Amount)
            {
                order.OrderStatus = OrderStatus.PaymentMismatch;
            }
            else
            {
                order.OrderStatus = OrderStatus.PaymentReceived;
            }

            var basket = await _context.Baskets
                    .FirstOrDefaultAsync(p => p.PaymentIntentId == paymentIntent.Id);

            if (basket != null) _context.Baskets.Remove(basket);

            await _context.SaveChangesAsync();
        }

        private Event ConstructStripeEvent(string json)
        {
            try
            {
                return EventUtility.ConstructEvent(json,
                Request.Headers["Stripe-Signature"],
                _configuration["StripeSettings:WhSecret"]);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Fail to construct stripe event");
                throw new StripeException("Invalid signature");
            }
        }
    }
}
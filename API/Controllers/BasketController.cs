
using API.Data;
using API.DTO;
using API.Entities;
using API.Extensions;
using API.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers
{
    public class BasketController(ApplicationDbContext context,
    PaymentServices paymentServices,
    DiscountService discountService) : BaseApiController
    {
        private readonly ApplicationDbContext _context = context;
        private readonly PaymentServices _paymentService = paymentServices;

        private readonly DiscountService _discoutService = discountService;

        [HttpGet]
        public async Task<ActionResult<BasketDTO>> GetBasKet()
        {
            var basket = await GetBasketBack();

            if (basket is null)
            {
                return NoContent();
            }

            return basket.TotDto();
        }

        [HttpPost]
        public async Task<ActionResult<BasketDTO>> AddItemToBasket(int productId, int quantity)
        {
            //get basket
            var basket = await GetBasketBack();

            if (basket == null)
            {

                CreateNewBasket();
            }

            var product = await _context.Products.FindAsync(productId);

            if (product is null) return BadRequest("Problem adding item to basket");

            basket?.AddItem(product, quantity);

            var result = await _context.SaveChangesAsync() > 0;

            if (result) return CreatedAtAction(nameof(GetBasKet), basket?.TotDto());

            return BadRequest("Problem updating basket");
        }

        private Basket CreateNewBasket()
        {
            var basketId = Guid.NewGuid().ToString();

            var cookieOptions = new CookieOptions
            {
                IsEssential = true,
                Expires = DateTime.UtcNow.AddDays(30),
            };
            Response.Cookies.Append("basketId", basketId, cookieOptions);

            var basket = new Basket { BasketId = basketId };

            _context.Baskets.Add(basket);

            return basket;
        }

        [HttpDelete]
        public async Task<ActionResult> DeleteItemFromBasket(int productId, int quantity)
        {
            //get basket
            var basket = await GetBasketBack();

            if (basket is null) return BadRequest("There is something wrong");

            basket.RemoveItem(productId, quantity);
            var result = await _context.SaveChangesAsync() > 0;

            if (result) return Ok();
            return BadRequest("Problem updating basket");
        }

        [HttpPost("{code}")]
        public async Task<ActionResult<BasketDTO>> AddCouponCode(string code)
        {
            var basket = await GetBasketBack();

            if (basket is null || string.IsNullOrEmpty(basket.ClientSecret)) return BadRequest("Unable to apply voucher");


            var coupon = await _discoutService.GetCouponFromPromotionCode(code);

            if (coupon is null)
            {
                return BadRequest("Invalid coupon");
            }

            basket.Coupon = coupon;

            var intent = await _paymentService.CreateOrUpdatePaymentIntent(basket);

            if (intent is null)
            {
                return BadRequest("Problem applying coupon to basket");
            }

            var result = await _context.SaveChangesAsync() > 0;

            if (result) return CreatedAtAction(nameof(GetBasKet), basket.TotDto());

            return BadRequest("Problem in updating basket");

        }

        [HttpDelete("remove-coupon")]
        public async Task<ActionResult> RemoveCouponFromBasket()
        {
            var basket = await GetBasketBack();

            if (basket is null || basket.Coupon is null || string.IsNullOrEmpty(basket.ClientSecret))
            {
                return BadRequest("Unable to update basket with coupon");
            }

            var intent = await _paymentService.CreateOrUpdatePaymentIntent(basket, true);

            if (intent is null)
            {
                return BadRequest("Problem removing coupon from basket");
            }

            basket.Coupon = null;

            var result = await _context.SaveChangesAsync() > 0;

            if (result) return Ok();

            return BadRequest("Problem in updating basket");
        }

        private async Task<Basket?> GetBasketBack()
        {
            return await _context.Baskets.Include(p => p.BasketItems).ThenInclude(p => p.Product).FirstOrDefaultAsync(p => p.BasketId == Request.Cookies["basketId"]);
        }
    }
}
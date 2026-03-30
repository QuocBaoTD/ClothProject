using API.Entities;
using Stripe;

namespace API.Services
{
    public class PaymentServices(IConfiguration config, DiscountService discountService)
    {
        public async Task<PaymentIntent> CreateOrUpdatePaymentIntent(Basket basket, bool removeCoupon = false)
        {
            StripeConfiguration.ApiKey = config["StripeSettings:SecretKey"];

            var service = new PaymentIntentService();
            var intent = new PaymentIntent();

            long subTotal = basket.BasketItems.Sum(x => x.Quantity * x.Product.Price);

            var deliveryFee = subTotal > 1000 ? 0 : 500;

            long discount = 0;
            
            if (basket.Coupon is not null)
            {
                discount = await discountService.CalculateDiscountFromAmount(basket.Coupon, subTotal, removeCoupon);
            }

            var total = subTotal - discount + deliveryFee;

            if (string.IsNullOrEmpty(basket.PaymentIntentId))
            {
                var options = new PaymentIntentCreateOptions
                {
                    Amount = total,
                    Currency = "usd",
                    PaymentMethodTypes = ["card"]
                };

                intent = await service.CreateAsync(options);
            }
            else
            {
                var options = new PaymentIntentUpdateOptions
                {
                    Amount = total,

                };
                await service.UpdateAsync(basket.PaymentIntentId, options);
            }
            return intent;
        }
    }
}
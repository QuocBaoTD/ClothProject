using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using API.Entities;
using Stripe;
using Stripe.V2;

namespace API.Services
{
    public class DiscountService
    {
        public DiscountService(IConfiguration config)
        {
            StripeConfiguration.ApiKey = config["StripeSettings:SecretKey"];
        }

        public async Task<AddCoupon?> GetCouponFromPromotionCode(string code)
        {
            var promotionService = new PromotionCodeService();

            var options = new PromotionCodeListOptions
            {
                Code = code
            };


            var coupon = await promotionService.ListAsync(options);

            var promotionCoupon = coupon.FirstOrDefault();

            if (promotionCoupon != null || promotionCoupon?.Coupon != null)
            {
                return new AddCoupon()
                {
                    CouponId = promotionCoupon.Id,
                    Name = promotionCoupon.Coupon.Name,
                    PercentOff = promotionCoupon.Coupon.PercentOff,
                    AmountOff = promotionCoupon.Coupon.AmountOff,
                    PromotionCode = promotionCoupon.Code
                };
            }

            return null;
        }

        public async Task<long> CalculateDiscountFromAmount(AddCoupon addCoupon, long amount, bool removeDiscount = false)
        {
            var couponService = new CouponService();

            var coupon = await couponService.GetAsync(addCoupon.CouponId);

            if (coupon is null)
            {
                throw new ArgumentNullException(nameof(coupon));
            }

            if (coupon.AmountOff.HasValue && !removeDiscount)
            {
                return (long)coupon.AmountOff;
            }
            else if (coupon.PercentOff.HasValue && !removeDiscount)
            {
                return (long)Math.Round(amount * (coupon.PercentOff.Value / 100), MidpointRounding.AwayFromZero);
            }

            return 0;
        }
    }

}
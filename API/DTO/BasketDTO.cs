using API.Entities;

namespace API.DTO
{
    public class BasketDTO
    {
        public required string BasketId { get; set; }

        public List<BasketItemDto> BasketItems { get; set; } = [];

        public string? ClientSecret { get; set; }

        public AddCoupon? Coupon { get; set; }
    }
}
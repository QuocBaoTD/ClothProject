
namespace API.Entities
{
    public class Basket
    {
        public int Id { get; set; }
        public required string BasketId { get; set; }

        //One baskey have many item
        public List<BasketItem> BasketItems { get; set; } = [];

        public string? ClientSecret { get; set; }

        public string? PaymentIntentId { get; set; }

        public AddCoupon? Coupon { get; set; }

        public void AddItem(Product product, int quatity)
        {
            if (product is null) ArgumentNullException.ThrowIfNull(product);
            if (quatity <= 0) throw new ArgumentException("Quantity should be greater than zero", nameof(quatity));

            var existingItem = FindItem(product.ProductId);

            if (existingItem is null)
            {
                BasketItems.Add(new BasketItem
                {
                    Product = product,
                    Quantity = quatity
                });
            }
            else
            {
                existingItem.Quantity += quatity;
            }
        }

        public void RemoveItem(int productId, int quatity)
        {
            if (quatity <= 0) throw new ArgumentException("Quatity should be greater than zero", nameof(quatity));

            var item = FindItem(productId);
            if (item == null) return;

            item.Quantity -= quatity;

            if (item.Quantity <= 0)
            {
                BasketItems.Remove(item);
            }
        }

        private BasketItem? FindItem(int productId)
        {
            return BasketItems.FirstOrDefault(item => item.ProductId == productId);
        }
    }


}
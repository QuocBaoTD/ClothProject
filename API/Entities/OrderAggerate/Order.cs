using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace API.Entities.OrderAggerate
{
    public class Order
    {
        public int Id { get; set; }
        public required string BuyerEmail { get; set; }
        public required ShippingAddress ShippingAddress { get; set; }
        public DateTime OrderDate { get; set; } = DateTime.UtcNow;

        public List<OrderItem> OrderItems { get; set; } = [];

        public long SubTotal { get; set; }
        public long DeliveryFee { get; set; }
        public long Discount { get; set; }
        public required string PaymentIntenId { get; set; }
        public OrderStatus OrderStatus { get; set; } = OrderStatus.Pending;
        public required PaymentSummary PaymentSummary { get; set; }

        public long GetTotal()
        {
            return SubTotal + DeliveryFee - Discount;
        }
    }
}
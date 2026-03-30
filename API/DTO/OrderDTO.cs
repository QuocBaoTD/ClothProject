using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using API.Entities.OrderAggerate;

namespace API.DTO
{
    public class OrderDTO
    {
        public int Id { get; set; }
        public required string BuyerEmail { get; set; }
        public required ShippingAddress ShippingAddress { get; set; }
        public DateTime OrderDate { get; set; }

        public List<OrderItemDTO> OrderItems { get; set; } = [];

        public long SubTotal { get; set; }
        public long DeliveryFee { get; set; }
        public long Discount { get; set; }
        public required string OrderStatus { get; set; }
        public required PaymentSummary PaymentSummary { get; set; }

        public long Total { get; set; }
    }
}
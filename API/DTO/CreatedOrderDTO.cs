using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using API.Entities.OrderAggerate;

namespace API.DTO
{
    public class CreatedOrderDTO
    {
        public required ShippingAddress ShippingAddress { get; set; }

        public required PaymentSummary PaymentSummary { get; set; }
    }
}
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace API.RequestHelpers
{
    public class PaginationPrams
    {
        private const int PageMaxSize = 50;
        public int PageNumber { get; set; } = 1;

        private int _PageSize { get; set; } = 8;

        public int PageSize
        {
            get => _PageSize;
            set => _PageSize = value > PageMaxSize ? PageMaxSize : value;
        }
    }
}
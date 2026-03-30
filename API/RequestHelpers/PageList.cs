using Microsoft.EntityFrameworkCore;

namespace API.RequestHelpers
{
    public class PageList<T> : List<T>
    {
        public PageList(List<T> items, int count, int pageNumber, int pageSize)
        {
            PaginationMetadata = new()
            {
                TotalCount = count,
                PageSize = pageSize,
                CurrentPage = pageNumber,
                TotalPages = (int)Math.Ceiling(count / (double)pageSize)
            };

            AddRange(items);
        }


        public PaginationMetadata PaginationMetadata { get; set; }
        public static async Task<PageList<T>> GetPageListAsync(IQueryable<T> query, int pageNumber, int pageSize)
        {
            var count = await query.CountAsync();
            var item = await query.Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync(); //current page = 1 then 1 - 1 = 0 * 5 page so take all the page => pagenumber - 1 * 5 and take the page size (2 - 1) * 5 = 5 skip 5 and and take 5 

            return new PageList<T>(item, count, pageNumber, pageSize);
        }

    }
}
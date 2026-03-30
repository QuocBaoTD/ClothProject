using API.Entities;

namespace API.Extensions
{
    public static class ProductExtension
    {
        public static IQueryable<Product> Sort(this IQueryable<Product> query, string? orderBy)
        {
            query = orderBy switch
            {
                "price" => query.OrderBy(x => x.Price),
                "priceDesc" => query.OrderByDescending(x => x.Price),
                _ => query.OrderBy(x => x.ProductName)
            };

            return query;
        }

        public static IQueryable<Product> SearchProduct(this IQueryable<Product> query, string? searchTerm)
        {
            if (string.IsNullOrEmpty(searchTerm)) return query;

            var lowerCaseSearchTerm = searchTerm.Trim().ToLower();

            return query.Where(x => x.ProductName.ToLower().Contains(lowerCaseSearchTerm));

        }

        public static IQueryable<Product> FilerProduct(this IQueryable<Product> query, string? brand, string? type)
        {
            var brandList = new List<string>();
            var typeList = new List<string>();


            if (!string.IsNullOrEmpty(brand))
            {
                brandList.AddRange(brand.ToLower().Split(","));
            }

            if (!string.IsNullOrEmpty(type))
            {
                typeList.AddRange(type.ToLower().Split(","));
            }

            query = query.Where(x => brandList.Count == 0 || brandList.Contains(x.Brand.ToLower()));
            query = query.Where(x => typeList.Count == 0 || typeList.Contains(x.Type.ToLower()));

            return query;

        }
    }
}

using API.Entities;
using API.Entities.OrderAggerate;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace API.Data
{
    public class ApplicationDbContext(DbContextOptions options) : IdentityDbContext<User>(options)
    {

        public required DbSet<Product> Products { get; set; }
        public required DbSet<Basket> Baskets { get; set; }
        public DbSet<Order> Orders { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);


            modelBuilder.Entity<IdentityRole>().HasData(
                new IdentityRole { Id = "6885a11f-4906-4748-b417-82ef34ac5ff6", Name = "Member", NormalizedName = "MEMBER" },
                new IdentityRole { Id = "9448ac4d-f567-4b05-975b-50feac00e4b8", Name = "Admin", NormalizedName = "ADMIN" }

            );
        }

    }
}
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using API.Data;
using API.DTO;
using API.Entities;
using API.Extensions;
using API.RequestHelpers;
using API.Services;
using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers
{
    public class ProductController : BaseApiController
    {
        private readonly ApplicationDbContext _dbContext;
        private readonly IMapper _mapper;
        private readonly ImageService _imageService;

        public ProductController(ApplicationDbContext dbContext, IMapper mapper, ImageService imageService)
        {
            _dbContext = dbContext;
            _mapper = mapper;
            _imageService = imageService;
        }

        [HttpGet]
        public async Task<ActionResult<List<Product>>> GetProducts([FromQuery] ProductPrams productPrams)
        {
            var query = _dbContext.Products
                        .Sort(productPrams.OrderBy)
                        .SearchProduct(productPrams.SearchTerm)
                        .FilerProduct(productPrams.Brand, productPrams.Type)
                        .AsQueryable();

            var products = await PageList<Product>.GetPageListAsync(query, productPrams.PageNumber,
                                                 productPrams.PageSize);

            Response.AddPaginationHeader(products.PaginationMetadata);

            return products;
        }

        [HttpGet("{productId}")]
        public async Task<ActionResult<Product>> GetProductById(int productId)
        {
            var product = await _dbContext.Products.FirstOrDefaultAsync(p => p.ProductId == productId);

            if (product is null)
            {
                return NotFound();
            }
            return product;
        }
        [HttpGet("filters")]
        public async Task<IActionResult> GetFilter()
        {
            var brands = await _dbContext.Products.Select(p => p.Brand).Distinct().ToListAsync();
            var types = await _dbContext.Products.Select(p => p.Type).Distinct().ToListAsync();


            return Ok(new { brands, types });
        }


        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<ActionResult<Product>> CreateProduct(CreateProductDTO ProductDTO)
        {
            var product = _mapper.Map<Product>(ProductDTO);


            if (ProductDTO.File != null)
            {
                var imageServiceResult = await _imageService.AddImageAsync(ProductDTO.File);

                if (imageServiceResult.Error != null)
                {
                    return BadRequest(imageServiceResult.Error.Message);
                }

                product.PictureUrl = imageServiceResult.SecureUrl.AbsoluteUri;
                product.PublicId = imageServiceResult.PublicId;
            }

            _dbContext.Products.Add(product);

            var result = await _dbContext.SaveChangesAsync() > 0;


            if (result)
            {
                return CreatedAtAction(nameof(GetProductById), new { productId = product.ProductId }, product);
            }

            return BadRequest("Problem creating product");
        }


        [Authorize(Roles = "Admin")]
        [HttpPut]
        public async Task<ActionResult> UpdateProduct(UpdateProductDTO updateProductDTO)
        {
            var product = await _dbContext.Products.FindAsync(updateProductDTO.ProductId);


            if (product is null)
            {
                return NotFound();
            }
            _mapper.Map(updateProductDTO, product);

            if (updateProductDTO.File != null)
            {
                var imageResult = await _imageService.AddImageAsync(updateProductDTO.File);

                if (imageResult.Error != null)
                {
                    return BadRequest(imageResult.Error.Message);
                }

                if (!string.IsNullOrEmpty(product.PublicId))
                {
                    await _imageService.DeleteImageAsync(product.PublicId);
                }

                product.PictureUrl = imageResult.SecureUrl.AbsoluteUri;
                product.PublicId = imageResult.PublicId;

            }

            var result = await _dbContext.SaveChangesAsync() > 0;

            if (result)
            {
                return NoContent();
            }

            return BadRequest("Problem updating product");
        }

        [Authorize(Roles ="Admin")]
        [HttpDelete("{productId:int}")]
        public async Task<ActionResult> DeleteProduct(int productId)
        {
            var product = await _dbContext.Products.FindAsync(productId);

            if (product is null)
            {
                return NotFound();
            }

            if (!string.IsNullOrEmpty(product.PublicId))
            {
                await _imageService.DeleteImageAsync(product.PublicId);
            }

            _dbContext.Products.Remove(product);

            var result = await _dbContext.SaveChangesAsync() > 0;

            if (result)
            {
                return Ok();
            }

            return BadRequest("Problem deleting product");
        }
    }
}
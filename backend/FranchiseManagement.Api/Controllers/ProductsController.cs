using FranchiseManagement.Api.Data;
using FranchiseManagement.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FranchiseManagement.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Product>>> GetAll([FromQuery] int? branchId)
    {
        var query = db.Products.AsNoTracking().AsQueryable();
        if (branchId.HasValue) query = query.Where(p => p.BranchId == branchId.Value);
        return Ok(await query.OrderBy(p => p.Name).ToListAsync());
    }

    [HttpPost]
    public async Task<ActionResult<Product>> Create(Product input)
    {
        if (!await db.Branches.AnyAsync(b => b.Id == input.BranchId))
            return BadRequest(new { message = "The selected branch does not exist." });
        if (input.Stock < 0)
            return BadRequest(new { message = "Stock cannot be negative." });

        var product = new Product
        {
            BranchId = input.BranchId,
            Name = input.Name.Trim(),
            Stock = input.Stock
        };
        db.Products.Add(product);
        await db.SaveChangesAsync();
        return Created($"/api/products/{product.Id}", product);
    }

    [HttpPatch("{id:int}/stock")]
    public async Task<IActionResult> UpdateStock(int id, [FromBody] UpdateStockRequest request)
    {
        if (request.Stock < 0)
            return BadRequest(new { message = "Stock cannot be negative." });

        var product = await db.Products.FindAsync(id);
        if (product is null) return NotFound(new { message = "Product not found." });

        product.Stock = request.Stock;
        await db.SaveChangesAsync();
        return Ok(product);
    }
}

public record UpdateStockRequest(int Stock);

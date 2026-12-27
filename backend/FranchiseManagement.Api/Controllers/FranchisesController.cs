using FranchiseManagement.Api.Data;
using FranchiseManagement.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FranchiseManagement.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FranchisesController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Franchise>>> GetAll() =>
        Ok(await db.Franchises
        .AsNoTracking()
        .Include(f => f.Branches)
            .ThenInclude(b => b.Products)
        .OrderBy(f => f.Name)
        .ToListAsync());

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Franchise>> GetById(int id)
    {
        var franchise = await db.Franchises.AsNoTracking()
            .Include(f => f.Branches).ThenInclude(b => b.Products)
            .FirstOrDefaultAsync(f => f.Id == id);
        return franchise is null ? NotFound(new { message = "Franchise not found." }) : Ok(franchise);
    }

    [HttpPost]
    public async Task<ActionResult<Franchise>> Create(Franchise input)
    {
        if (string.IsNullOrWhiteSpace(input.Name))
        {
            return BadRequest(new { message = "Franchise name is required." });
        }

        var franchise = new Franchise { Name = input.Name.Trim() };

        db.Franchises.Add(franchise);
        await db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = franchise.Id }, franchise);
    }
}

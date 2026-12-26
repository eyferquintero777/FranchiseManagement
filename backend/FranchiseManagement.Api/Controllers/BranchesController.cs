
using FranchiseManagement.Api.Data;
using FranchiseManagement.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FranchiseManagement.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BranchesController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Branch>>> GetAll([FromQuery] int? franchiseId)
    {
        var query = db.Branches
            .AsNoTracking()
            .Include(b => b.Products)
            .AsQueryable();

        if (franchiseId.HasValue)
            query = query.Where(b => b.FranchiseId == franchiseId.Value);

        return Ok(await query.OrderBy(b => b.Name).ToListAsync());
    }

    [HttpPost]
    public async Task<ActionResult<Branch>> Create(Branch input)
    {
        if (!await db.Franchises.AnyAsync(f => f.Id == input.FranchiseId))
            return BadRequest(new { message = "The selected franchise does not exist." });

        var branch = new Branch
        {
            FranchiseId = input.FranchiseId,
            Name = input.Name.Trim()
        };

        db.Branches.Add(branch);
        await db.SaveChangesAsync();

        return Created($"/api/branches/{branch.Id}", branch);
    }
}

using CrmAI.Application.DTOs;
using CrmAI.Application.Interfaces;
using CrmAI.Application.Validators;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CrmAI.API.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ClientsController : ControllerBase
{
    private readonly IClientService _clientService;

    public ClientsController(IClientService clientService)
    {
        _clientService = clientService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ClientDto>>> GetAll([FromQuery] string? priority, [FromQuery] string? search)
    {
        var clients = await _clientService.GetAllClientsAsync(priority, search);
        return Ok(clients);
    }

    [HttpPost]
    public async Task<ActionResult<ClientDto>> Create([FromBody] CreateClientDto dto)
    {
        var validator = new CreateClientDtoValidator();
        var validationResult = await validator.ValidateAsync(dto);

        if (!validationResult.IsValid)
        {
            return BadRequest(validationResult.Errors);
        }

        var createdClient = await _clientService.CreateClientAsync(dto);
        return CreatedAtAction(nameof(GetAll), new { id = createdClient.Id }, createdClient);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<ClientDto>> Update(string id, [FromBody] UpdateClientDto dto)
    {
        try
        {
            var updatedClient = await _clientService.UpdateClientAsync(id, dto);
            return Ok(updatedClient);
        }
        catch (KeyNotFoundException)
        {
            return NotFound(new { message = $"Client with ID {id} not found" });
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        await _clientService.DeleteClientAsync(id);
        return NoContent();
    }

    [HttpPost("{id}/analyze")]
    public async Task<ActionResult<ClientDto>> Analyze(string id)
    {
        try
        {
            var result = await _clientService.AnalyzeClientAsync(id);
            return Ok(result);
        }
        catch (KeyNotFoundException)
        {
            return NotFound(new { message = $"Client with ID {id} not found" });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }
}

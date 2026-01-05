using CrmAI.Application.DTOs;
using CrmAI.Application.Interfaces;
using CrmAI.Domain.Entities;
using CrmAI.Domain.Enums;
using CrmAI.Domain.Interfaces;

namespace CrmAI.Application.Services;

public class ClientService : IClientService
{
    private readonly IClientRepository _repository;
    private readonly IAiService _aiService;

    public ClientService(IClientRepository repository, IAiService aiService)
    {
        _repository = repository;
        _aiService = aiService;
    }

    public async Task<IEnumerable<ClientDto>> GetAllClientsAsync(string? priorityFilter = null, string? searchQuery = null)
    {
        var clients = await _repository.SearchAsync(searchQuery);

        if (!string.IsNullOrEmpty(priorityFilter) && Enum.TryParse<ClientPriority>(priorityFilter, true, out var priority))
        {
            clients = clients.Where(c => c.AiAnalysis?.Priority == priority);
        }

        return clients.Select(MapToDto);
    }

    public async Task<ClientDto> CreateClientAsync(CreateClientDto dto)
    {
        var client = new Client
        {
            FirstName = dto.FirstName,
            LastName = dto.LastName,
            Email = dto.Email,
            Phone = dto.Phone,
            Company = dto.Company,
            RawData = dto.RawData
        };

        // Trigger AI Analysis
        if (!string.IsNullOrWhiteSpace(client.RawData))
        {
            var analysis = await _aiService.AnalyzeClientDataAsync(client.RawData);
            client.AiAnalysis = analysis;
        }

        await _repository.CreateAsync(client);

        return MapToDto(client);
    }

    public async Task DeleteClientAsync(string id)
    {
        await _repository.DeleteAsync(id);
    }

    public async Task<ClientDto> UpdateClientAsync(string id, UpdateClientDto dto)
    {
        var client = await _repository.GetByIdAsync(id);
        if (client == null)
        {
            throw new KeyNotFoundException($"Client with ID {id} not found");
        }

        // Update AI analysis fields if provided
        if (client.AiAnalysis != null)
        {
            if (dto.Priority.HasValue)
                client.AiAnalysis.Priority = dto.Priority.Value;
            
            if (dto.Summary != null)
                client.AiAnalysis.Summary = dto.Summary;
            
            if (dto.Keywords != null)
                client.AiAnalysis.Keywords = dto.Keywords;
        }

        // Mark as manually edited if flag is set
        if (dto.IsManuallyEdited.HasValue)
            client.IsManuallyEdited = dto.IsManuallyEdited.Value;

        await _repository.UpdateAsync(client);

        return MapToDto(client);
    }

    public async Task<ClientDto> AnalyzeClientAsync(string id)
    {
        var client = await _repository.GetByIdAsync(id);
        if (client == null)
        {
            throw new KeyNotFoundException($"Client with ID {id} not found");
        }

        if (string.IsNullOrWhiteSpace(client.RawData))
        {
            throw new InvalidOperationException("Client has no data to analyze");
        }

        var analysis = await _aiService.AnalyzeClientDataAsync(client.RawData);
        client.AiAnalysis = analysis;
        client.IsManuallyEdited = false; // Reset manual edit flag on re-analysis

        await _repository.UpdateAsync(client);

        return MapToDto(client);
    }

    private static ClientDto MapToDto(Client client)
    {
        return new ClientDto
        {
            Id = client.Id,
            FirstName = client.FirstName,
            LastName = client.LastName,
            Email = client.Email,
            Company = client.Company,
            Priority = client.AiAnalysis?.Priority ?? ClientPriority.Low,
            Summary = client.AiAnalysis?.Summary ?? string.Empty,
            Keywords = client.AiAnalysis?.Keywords ?? new List<string>(),
            IsManuallyEdited = client.IsManuallyEdited
        };
    }
}

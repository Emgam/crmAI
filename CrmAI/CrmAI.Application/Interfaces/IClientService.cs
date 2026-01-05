using CrmAI.Application.DTOs;

namespace CrmAI.Application.Interfaces;

public interface IClientService
{
    Task<IEnumerable<ClientDto>> GetAllClientsAsync(string? priorityFilter = null, string? searchQuery = null);
    Task<ClientDto> CreateClientAsync(CreateClientDto dto);
    Task<ClientDto> UpdateClientAsync(string id, UpdateClientDto dto);
    Task DeleteClientAsync(string id);
    Task<ClientDto> AnalyzeClientAsync(string id);
}

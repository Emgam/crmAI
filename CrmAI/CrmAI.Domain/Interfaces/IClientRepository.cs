using CrmAI.Domain.Entities;

namespace CrmAI.Domain.Interfaces;

public interface IClientRepository
{
    Task<Client?> GetByIdAsync(string id);
    Task<IEnumerable<Client>> GetAllAsync();
    Task<IEnumerable<Client>> SearchAsync(string? searchQuery);
    Task CreateAsync(Client client);
    Task UpdateAsync(Client client);
    Task DeleteAsync(string id);
}

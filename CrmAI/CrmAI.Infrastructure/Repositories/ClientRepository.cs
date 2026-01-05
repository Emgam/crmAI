using CrmAI.Domain.Entities;
using CrmAI.Domain.Interfaces;
using MongoDB.Driver;

namespace CrmAI.Infrastructure.Repositories;

public class ClientRepository : IClientRepository
{
    private readonly IMongoCollection<Client> _clients;

    public ClientRepository(IMongoDatabase database)
    {
        _clients = database.GetCollection<Client>("clients");
    }

    public async Task<Client?> GetByIdAsync(string id)
    {
        return await _clients.Find(c => c.Id == id).FirstOrDefaultAsync();
    }

    public async Task<IEnumerable<Client>> GetAllAsync()
    {
        return await _clients.Find(_ => true).ToListAsync();
    }

    public async Task<IEnumerable<Client>> SearchAsync(string? searchQuery)
    {
        if (string.IsNullOrWhiteSpace(searchQuery))
        {
            return await GetAllAsync();
        }

        var filter = Builders<Client>.Filter.Or(
            Builders<Client>.Filter.Regex(c => c.FirstName, new MongoDB.Bson.BsonRegularExpression(searchQuery, "i")),
            Builders<Client>.Filter.Regex(c => c.LastName, new MongoDB.Bson.BsonRegularExpression(searchQuery, "i")),
            Builders<Client>.Filter.Regex(c => c.Company, new MongoDB.Bson.BsonRegularExpression(searchQuery, "i")),
            Builders<Client>.Filter.Regex(c => c.Email, new MongoDB.Bson.BsonRegularExpression(searchQuery, "i"))
        );

        return await _clients.Find(filter).ToListAsync();
    }

    public async Task CreateAsync(Client client)
    {
        await _clients.InsertOneAsync(client);
    }

    public async Task UpdateAsync(Client client)
    {
        await _clients.ReplaceOneAsync(c => c.Id == client.Id, client);
    }

    public async Task DeleteAsync(string id)
    {
        await _clients.DeleteOneAsync(c => c.Id == id);
    }
}

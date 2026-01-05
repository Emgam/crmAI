using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace CrmAI.Domain.Entities;

public class Client
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Company { get; set; } = string.Empty;
    
    // The raw text (Notes or CV content) to be analyzed
    public string RawData { get; set; } = string.Empty;
    
    public AiAnalysisResult? AiAnalysis { get; set; }
    
    public bool IsManuallyEdited { get; set; } = false;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

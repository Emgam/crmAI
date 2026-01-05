using CrmAI.Domain.Entities;
using CrmAI.Domain.Enums;

namespace CrmAI.Application.DTOs;

public class ClientDto
{
    public string Id { get; set; } = string.Empty;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Company { get; set; } = string.Empty;
    public ClientPriority Priority { get; set; }
    public string Summary { get; set; } = string.Empty;
    public List<string> Keywords { get; set; } = new();
    public bool IsManuallyEdited { get; set; }
}

public class CreateClientDto
{
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Company { get; set; } = string.Empty;
    public string RawData { get; set; } = string.Empty; // Notes or CV
}

public class UpdateClientDto
{
    public ClientPriority? Priority { get; set; }
    public string? Summary { get; set; }
    public List<string>? Keywords { get; set; }
    public bool? IsManuallyEdited { get; set; }
}

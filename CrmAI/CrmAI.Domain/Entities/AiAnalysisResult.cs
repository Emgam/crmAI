using CrmAI.Domain.Enums;

namespace CrmAI.Domain.Entities;

public class AiAnalysisResult
{
    public ClientPriority Priority { get; set; }
    public string Summary { get; set; } = string.Empty;
    public List<string> Keywords { get; set; } = new();
    public double ConfidenceScore { get; set; } = 0.0;
    public DateTime AnalyzedAt { get; set; }
}

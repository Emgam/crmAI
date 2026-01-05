using CrmAI.Domain.Entities;

namespace CrmAI.Application.Interfaces;

public interface IAiService
{
    Task<AiAnalysisResult> AnalyzeClientDataAsync(string rawData);
}

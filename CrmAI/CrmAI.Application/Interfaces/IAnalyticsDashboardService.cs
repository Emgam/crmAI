using CrmAI.Application.DTOs;

namespace CrmAI.Application.Interfaces;

public interface IAnalyticsDashboardService
{
    Task<DashboardMetricsDto> GetMetricsAsync();
    Task<List<ClientAcquisitionTrendDto>> GetClientAcquisitionTrendAsync(int days);
    Task<PriorityDistributionDto> GetPriorityDistributionAsync();
    Task<List<PriorityEvolutionDto>> GetPriorityEvolutionAsync(int days);
    Task<List<KeywordTrendDto>> GetTrendingKeywordsAsync(int limit);
    Task<List<ClientHealthMetricDto>> GetClientHealthMatrixAsync();
    Task<List<ActivityItemDto>> GetRecentActivityAsync(int limit);
}

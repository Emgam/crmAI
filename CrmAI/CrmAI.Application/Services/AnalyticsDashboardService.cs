using CrmAI.Application.DTOs;
using CrmAI.Application.Interfaces;
using CrmAI.Domain.Entities;
using CrmAI.Domain.Enums;
using CrmAI.Domain.Interfaces;

namespace CrmAI.Application.Services;

public class AnalyticsDashboardService : IAnalyticsDashboardService
{
    private readonly IClientRepository _clientRepository;

    public AnalyticsDashboardService(IClientRepository clientRepository)
    {
        _clientRepository = clientRepository;
    }

    public async Task<DashboardMetricsDto> GetMetricsAsync()
    {
        var clients = await _clientRepository.GetAllAsync();
        var totalClients = clients.Count();
        
        // Simple mock for "last month" comparison since we don't have historical snapshots yet
        // In a real app we'd query created date < last month
        var lastMonthCount = clients.Count(c => c.CreatedAt < DateTime.UtcNow.AddMonths(-1));
        var growth = lastMonthCount > 0 ? ((double)(totalClients - lastMonthCount) / lastMonthCount) * 100 : 100;

        var highPriority = clients.Count(c => c.AiAnalysis?.Priority == ClientPriority.High);
        
        // Mocking trend
        var highPriorityTrend = "stable"; 

        var analysesToday = clients.Count(c => c.AiAnalysis?.AnalyzedAt.Date == DateTime.UtcNow.Date);

        // Calculate average value score (Mock logic based on priority for now)
        // High = 90, Medium = 50, Low = 20
        var avgValue = clients.Any() ? clients.Average(c => 
            c.AiAnalysis?.Priority == ClientPriority.High ? 90 : 
            c.AiAnalysis?.Priority == ClientPriority.Medium ? 50 : 20) : 0;

        return new DashboardMetricsDto
        {
            TotalClients = totalClients,
            ClientGrowthPercentage = Math.Round(growth, 1),
            HighPriorityClients = highPriority,
            HighPriorityTrend = highPriorityTrend,
            AnalysesCompletedToday = analysesToday,
            AverageClientValueScore = Math.Round(avgValue, 1),
            ActiveOpportunities = highPriority // treating high priority as active opps for now
        };
    }

    public async Task<List<ClientAcquisitionTrendDto>> GetClientAcquisitionTrendAsync(int days)
    {
        var clients = await _clientRepository.GetAllAsync();
        var startDate = DateTime.UtcNow.AddDays(-days);

        var grouped = clients
            .Where(c => c.CreatedAt >= startDate)
            .GroupBy(c => c.CreatedAt.Date)
            .Select(g => new ClientAcquisitionTrendDto
            {
                Date = g.Key,
                Count = g.Count()
            })
            .OrderBy(x => x.Date)
            .ToList();

        return grouped;
    }

    public async Task<PriorityDistributionDto> GetPriorityDistributionAsync()
    {
        var clients = await _clientRepository.GetAllAsync();
        
        return new PriorityDistributionDto
        {
            High = clients.Count(c => c.AiAnalysis?.Priority == ClientPriority.High),
            Medium = clients.Count(c => c.AiAnalysis?.Priority == ClientPriority.Medium),
            Low = clients.Count(c => c.AiAnalysis?.Priority == ClientPriority.Low),
            Total = clients.Count()
        };
    }

    public async Task<List<PriorityEvolutionDto>> GetPriorityEvolutionAsync(int days)
    {
        // Since we don't store historical priority changes yet, we will mock this 
        // by generating a plausible "evolution" based on current state and some random variance
        // In a real implementation, we would need a 'ClientHistory' table.
        
        var date = DateTime.UtcNow.AddDays(-days);
        var trend = new List<PriorityEvolutionDto>();
        var clients = await _clientRepository.GetAllAsync();

        var currentHigh = clients.Count(c => c.AiAnalysis?.Priority == ClientPriority.High);
        var currentMedium = clients.Count(c => c.AiAnalysis?.Priority == ClientPriority.Medium);
        var currentLow = clients.Count(c => c.AiAnalysis?.Priority == ClientPriority.Low);

        // Backcast
        for (int i = 0; i <= days; i+= (days > 30 ? 7 : 1)) // Weekly points for long duration
        {
            var d = DateTime.UtcNow.AddDays(-i);
            // Mock random small fluctuation
             trend.Add(new PriorityEvolutionDto
             {
                 Date = d,
                 HighCount = Math.Max(0, currentHigh - (i / 5)), // fake trend: high priority growing
                 MediumCount = Math.Max(0, currentMedium + (i / 10)),
                 LowCount = Math.Max(0, currentLow + (i / 5))
             });
        }

        return trend.OrderBy(x => x.Date).ToList();
    }

    public async Task<List<KeywordTrendDto>> GetTrendingKeywordsAsync(int limit)
    {
        var clients = await _clientRepository.GetAllAsync();
        var allKeywords = clients
            .Where(c => c.AiAnalysis != null && c.AiAnalysis.Keywords != null)
            .SelectMany(c => c.AiAnalysis!.Keywords)
            .Select(k => k.ToLower().Trim())
            .GroupBy(k => k)
            .Select(g => new KeywordTrendDto
            {
                Keyword = g.Key,
                Frequency = g.Count(),
                Sentiment = "neutral", // would need sentiment analysis on keyword context
                Growth = 0 // requires history
            })
            .OrderByDescending(k => k.Frequency)
            .Take(limit)
            .ToList();

        return allKeywords;
    }

    public async Task<List<ClientHealthMetricDto>> GetClientHealthMatrixAsync()
    {
        var clients = await _clientRepository.GetAllAsync();
        var metrics = new List<ClientHealthMetricDto>();
        var random = new Random();

        foreach (var client in clients)
        {
            var priority = client.AiAnalysis?.Priority ?? ClientPriority.Low;
            var priorityScore = priority == ClientPriority.High ? 85 + random.Next(-10, 15) :
                                priority == ClientPriority.Medium ? 50 + random.Next(-15, 15) :
                                20 + random.Next(-10, 15);
            
            // Mock engagement calculated from 'RawData' length as a proxy for "notes/interactions"
            var engagement = Math.Min(100, (client.RawData?.Length ?? 0) / 10); 
            
            metrics.Add(new ClientHealthMetricDto
            {
                ClientId = client.Id,
                ClientName = $"{client.FirstName} {client.LastName}",
                Priority = priority,
                PriorityScore = Math.Clamp(priorityScore, 0, 100),
                EngagementLevel = engagement,
                PotentialValue = priorityScore * 1000, // Mock value
                DaysSinceLastContact = random.Next(1, 60) // Mock
            });
        }

        return metrics;
    }

    public async Task<List<ActivityItemDto>> GetRecentActivityAsync(int limit)
    {
        var clients = await _clientRepository.GetAllAsync();
        var activities = new List<ActivityItemDto>();

        foreach (var client in clients)
        {
            // Client Created Activity
            activities.Add(new ActivityItemDto
            {
                 Id = Guid.NewGuid().ToString(),
                 ClientId = client.Id,
                 ClientName = $"{client.FirstName} {client.LastName}",
                 Type = "NewClient",
                 Description = "New client added to CRM",
                 Timestamp = client.CreatedAt
            });

            // Analysis Activity
            if (client.AiAnalysis != null)
            {
                activities.Add(new ActivityItemDto
                {
                    Id = Guid.NewGuid().ToString(),
                    ClientId = client.Id,
                    ClientName = $"{client.FirstName} {client.LastName}",
                    Type = "AnalysisCompleted",
                    Description = $"AI Analysis completed: {client.AiAnalysis.Priority} Priority",
                    Timestamp = client.AiAnalysis.AnalyzedAt,
                    NewPriority = client.AiAnalysis.Priority
                });
            }
        }

        return activities.OrderByDescending(x => x.Timestamp).Take(limit).ToList();
    }
}

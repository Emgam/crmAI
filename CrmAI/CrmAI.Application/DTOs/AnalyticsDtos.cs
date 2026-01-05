using CrmAI.Domain.Enums;

namespace CrmAI.Application.DTOs;

public class DashboardMetricsDto
{
    public int TotalClients { get; set; }
    public double ClientGrowthPercentage { get; set; } // Comparison to last month
    public int HighPriorityClients { get; set; }
    public string HighPriorityTrend { get; set; } = "stable"; // "up", "down", "stable"
    public int AnalysesCompletedToday { get; set; }
    public double AverageClientValueScore { get; set; } // 0-100
    public int ActiveOpportunities { get; set; }
}

public class PriorityDistributionDto
{
    public int High { get; set; }
    public int Medium { get; set; }
    public int Low { get; set; }
    public int Total { get; set; }
}

public class ClientAcquisitionTrendDto
{
    public DateTime Date { get; set; }
    public int Count { get; set; }
}

public class PriorityEvolutionDto
{
    public DateTime Date { get; set; }
    public int HighCount { get; set; }
    public int MediumCount { get; set; }
    public int LowCount { get; set; }
}

public class KeywordTrendDto
{
    public string Keyword { get; set; } = string.Empty;
    public int Frequency { get; set; }
    public string Sentiment { get; set; } = "neutral"; // "positive", "neutral", "negative"
    public double Growth { get; set; } // Growth rate
}

public class ClientHealthMetricDto
{
    public string ClientId { get; set; } = string.Empty;
    public string ClientName { get; set; } = string.Empty;
    public double EngagementLevel { get; set; } // 0-100 X-axis
    public double PriorityScore { get; set; } // 0-100 Y-axis
    public double PotentialValue { get; set; } // Bubble size
    public int DaysSinceLastContact { get; set; } // Color
    public ClientPriority Priority { get; set; }
}

public class ActivityItemDto
{
    public string Id { get; set; }
    public string ClientId { get; set; }
    public string ClientName { get; set; }
    public string Type { get; set; } // "NewClient", "AnalysisCompleted", "NoteAdded"
    public string Description { get; set; }
    public DateTime Timestamp { get; set; }
    public ClientPriority? NewPriority { get; set; }
}

using CrmAI.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CrmAI.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize] // Ensure all endpoints are protected
public class AnalyticsController : ControllerBase
{
    private readonly IAnalyticsDashboardService _analyticsService;

    public AnalyticsController(IAnalyticsDashboardService analyticsService)
    {
        _analyticsService = analyticsService;
    }

    [HttpGet("dashboard/metrics")]
    public async Task<IActionResult> GetDashboardMetrics()
    {
        var metrics = await _analyticsService.GetMetricsAsync();
        return Ok(metrics);
    }

    [HttpGet("dashboard/acquisition-trend")]
    public async Task<IActionResult> GetAcquisitionTrend([FromQuery] int days = 30)
    {
        var trend = await _analyticsService.GetClientAcquisitionTrendAsync(days);
        return Ok(trend);
    }

    [HttpGet("priority/distribution")]
    public async Task<IActionResult> GetPriorityDistribution()
    {
        var dist = await _analyticsService.GetPriorityDistributionAsync();
        return Ok(dist);
    }

    [HttpGet("priority/evolution")]
    public async Task<IActionResult> GetPriorityEvolution([FromQuery] int days = 90)
    {
        var evolution = await _analyticsService.GetPriorityEvolutionAsync(days);
        return Ok(evolution);
    }

    [HttpGet("keywords/trending")]
    public async Task<IActionResult> GetTrendingKeywords([FromQuery] int limit = 50)
    {
        var keywords = await _analyticsService.GetTrendingKeywordsAsync(limit);
        return Ok(keywords);
    }

    [HttpGet("clients/health-matrix")]
    public async Task<IActionResult> GetClientHealthMatrix()
    {
        var matrix = await _analyticsService.GetClientHealthMatrixAsync();
        return Ok(matrix);
    }

    [HttpGet("activity-feed")]
    public async Task<IActionResult> GetActivityFeed([FromQuery] int limit = 10)
    {
        var activity = await _analyticsService.GetRecentActivityAsync(limit);
        return Ok(activity);
    }
}

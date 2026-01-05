using CrmAI.Application.Interfaces;
using CrmAI.Domain.Entities;
using CrmAI.Domain.Enums;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace CrmAI.Infrastructure.Services;

public class LocalAiService : IAiService
{
    private readonly HttpClient _httpClient;

    public LocalAiService(HttpClient httpClient)
    {
        _httpClient = httpClient;
        _httpClient.BaseAddress = new Uri("http://localhost:8000/");
    }

    public async Task<AiAnalysisResult> AnalyzeClientDataAsync(string rawData)
    {
        try
        {
            var request = new { text = rawData };
            var response = await _httpClient.PostAsJsonAsync("analyze", request);

            if (!response.IsSuccessStatusCode)
            {
                return FallbackResult($"Local AI Error: {response.StatusCode}");
            }

            var result = await response.Content.ReadFromJsonAsync<LocalAiResponse>();

            return new AiAnalysisResult
            {
                Priority = Enum.TryParse<ClientPriority>(result?.Priority, true, out var p) ? p : ClientPriority.Low,
                Summary = result?.Summary ?? "No summary available.",
                Keywords = result?.Keywords ?? new List<string>(),
                AnalyzedAt = DateTime.UtcNow
            };
        }
        catch (Exception ex)
        {
            return FallbackResult($"Connection Failed: {ex.Message}");
        }
    }

    private static AiAnalysisResult FallbackResult(string message)
    {
        return new AiAnalysisResult
        {
            Priority = ClientPriority.Low,
            Summary = message,
            AnalyzedAt = DateTime.UtcNow
        };
    }

    private class LocalAiResponse
    {
        [JsonPropertyName("priority")]
        public string Priority { get; set; } = string.Empty;

        [JsonPropertyName("summary")]
        public string Summary { get; set; } = string.Empty;

        [JsonPropertyName("keywords")]
        public List<string> Keywords { get; set; } = new();
    }
}

using CrmAI.Application.Interfaces;
using CrmAI.Domain.Entities;
using CrmAI.Domain.Enums;
using OpenAI.Chat; // Using the official OpenAI library namespaces
using System.Text.Json;

namespace CrmAI.Infrastructure.Services;

public class OpenAiService : IAiService
{
    private readonly ChatClient _chatClient;

    public OpenAiService(string apiKey)
    {
        // For simplicity in this demo, we initialize directly. 
        // In prod, use IHttpClientFactory or DI for the client.
        // Assuming "gpt-4o-mini" or "gpt-3.5-turbo"
        _chatClient = new ChatClient("gpt-4o-mini", apiKey);
    }

    public async Task<AiAnalysisResult> AnalyzeClientDataAsync(string rawData)
    {
        var prompt = $@"
Analyze the following client data and extract structured insights.

DATA:
{rawData}

TASK:
1. Determine Priority (High/Medium/Low).
   - High: C-level execs, large budget explicit, urgent timeline.
   - Medium: Mid-level management, potential specific project.
   - Low: Students, vague inquiries, no clear budget.
2. Generate a professional summary (max 2 sentences).
3. Extract top 5 technical or business keywords.

OUTPUT FORMAT (JSON ONLY):
{{
  ""priority"": ""High|Medium|Low"",
  ""summary"": ""..."",
  ""keywords"": [""tag1"", ""tag2""...]
}}
";

        try
        {
            var chatCompletion = await _chatClient.CompleteChatAsync(new List<ChatMessage>
            {
                new SystemChatMessage("You are an expert sales analyst. Response must be valid JSON."),
                new UserChatMessage(prompt)
            });

            var responseText = chatCompletion.Value.Content[0].Text;
            
            // Basic cleanup if markdown backticks are included
            responseText = responseText.Replace("```json", "").Replace("```", "").Trim();

            var result = JsonSerializer.Deserialize<AiAnalysisDto>(responseText, new JsonSerializerOptions { PropertyNameCaseInsensitive = true });
            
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
            // Fallback for API errors (401, 429) or parsing errors
            // Log the exception if a logger was available, but for now just return fallback
            Console.WriteLine($"AI Analysis Failed: {ex.Message}");

            return new AiAnalysisResult 
            { 
                Priority = ClientPriority.Low, 
                Summary = $"AI Analysis Unavailable: {ex.Message}", 
                AnalyzedAt = DateTime.UtcNow 
            };
        }
    }

    // Internal DTO for deserialization
    private class AiAnalysisDto
    {
        public string Priority { get; set; } = string.Empty;
        public string Summary { get; set; } = string.Empty;
        public List<string> Keywords { get; set; } = new();
    }
}

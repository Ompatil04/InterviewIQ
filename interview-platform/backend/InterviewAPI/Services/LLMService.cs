using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using InterviewAPI.Models;

namespace InterviewAPI.Services;

public interface ILLMService
{
    Task<QuestionsResponse> GenerateQuestionsAsync(GenerateQuestionsRequest req);
    Task<FeedbackResponse> EvaluateAnswerAsync(EvaluateAnswerRequest req);
}

public class GeminiService : ILLMService
{
    private readonly HttpClient _http;
    private readonly string _model;

    private static readonly JsonSerializerOptions JsonIn = new()
    {
        PropertyNameCaseInsensitive = true
    };

    private static readonly JsonSerializerOptions JsonOut = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull
    };

    public GeminiService(HttpClient http, IConfiguration config)
    {
        _http  = http;
        _model = config["LLM:Model"]!;

        _http.BaseAddress = new Uri(config["LLM:BaseUrl"]!);
        _http.Timeout = TimeSpan.FromMinutes(3); // free models can be slow
        _http.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", config["LLM:ApiKey"]!);

        // Required by OpenRouter
        _http.DefaultRequestHeaders.Add("HTTP-Referer", "http://localhost:5287");
        _http.DefaultRequestHeaders.Add("X-Title", "InterviewAI");
    }

    // ── Generate Interview Questions ─────────────────────────
    public async Task<QuestionsResponse> GenerateQuestionsAsync(GenerateQuestionsRequest req)
    {
        var prompt = $$"""
            Generate exactly {{req.Count}} interview questions for a {{req.Level}}-level {{req.Role}} position.
            Return ONLY a raw JSON object. No markdown, no explanation, no code blocks.
            Use this exact format:
            {
              "questions": [
                { "id": "1", "text": "question here", "difficulty": "easy",   "topic": "topic here" },
                { "id": "2", "text": "question here", "difficulty": "medium", "topic": "topic here" },
                { "id": "3", "text": "question here", "difficulty": "hard",   "topic": "topic here" }
              ]
            }
            difficulty must be exactly one of: easy, medium, or hard.
            """;

        var raw     = await CallLLMAsync("You are an expert technical interviewer.", prompt);
        var cleaned = ExtractJson(raw);

        var doc       = JsonDocument.Parse(cleaned);
        var questions = doc.RootElement
                           .GetProperty("questions")
                           .Deserialize<List<InterviewQuestion>>(JsonIn)!;

        return new QuestionsResponse(req.Role, req.Level, questions);
    }

    // ── Evaluate a Candidate Answer ──────────────────────────
    public async Task<FeedbackResponse> EvaluateAnswerAsync(EvaluateAnswerRequest req)
    {
        var prompt = $$"""
            You are a senior technical interviewer evaluating a candidate's answer.

            Role: {{req.Role}}
            Question: {{req.Question}}
            Candidate's Answer: {{req.Answer}}

            Evaluate the answer fairly and return ONLY a raw JSON object.
            No markdown, no explanation, no code blocks.
            Use this exact format:
            {
              "score": 75,
              "grade": "B",
              "summary": "brief overall assessment here",
              "strengths": ["strength 1", "strength 2"],
              "improvements": ["improvement 1", "improvement 2"],
              "modelAnswer": "ideal answer here"
            }
            score: integer 0-100.
            grade: exactly one of A, B, C, D, F (A=90+, B=80+, C=70+, D=60+, F=below 60).
            """;

        var raw     = await CallLLMAsync("You are a strict but fair technical interviewer.", prompt);
        var cleaned = ExtractJson(raw);

        return JsonSerializer.Deserialize<FeedbackResponse>(cleaned, JsonIn)!;
    }

    // ── OpenAI-Compatible API Call ───────────────────────────
    private async Task<string> CallLLMAsync(string system, string user)
    {
        var body = new
        {
            model = _model,
            messages = new[]
            {
                new { role = "system", content = system },
                new { role = "user",   content = user   }
            },
            temperature = 0.7,
            max_tokens  = 2048
        };

        var json = JsonSerializer.Serialize(body, JsonOut);
        var res  = await _http.PostAsync(
            "https://openrouter.ai/api/v1/chat/completions",
            new StringContent(json, Encoding.UTF8, "application/json")
        );

        var raw = await res.Content.ReadAsStringAsync();

        // If response is HTML, the API key is wrong or model is unavailable
        if (raw.TrimStart().StartsWith('<'))
            throw new Exception($"OpenRouter returned an HTML error page. Check your API key and model name. Status: {res.StatusCode}");

        if (!res.IsSuccessStatusCode)
            throw new Exception($"LLM API error {res.StatusCode}: {raw}");

        var doc = JsonDocument.Parse(raw);

        // Check for API-level error in JSON body
        if (doc.RootElement.TryGetProperty("error", out var errEl))
            throw new Exception($"OpenRouter error: {errEl.GetProperty("message").GetString()}");

        return doc.RootElement
                  .GetProperty("choices")[0]
                  .GetProperty("message")
                  .GetProperty("content")
                  .GetString()!;
    }

    // ── Strip markdown fences if model wraps JSON ────────────
    private static string ExtractJson(string raw)
    {
        var s = raw.IndexOf('{');
        var e = raw.LastIndexOf('}');
        return s >= 0 && e >= 0 ? raw[s..(e + 1)] : raw.Trim();
    }
}
namespace InterviewAPI.Models;

// ── Incoming Requests ────────────────────────────────────────
public record GenerateQuestionsRequest(
    string Role,
    string Level,
    int Count = 5
);

public record EvaluateAnswerRequest(
    string Role,
    string Question,
    string Answer
);

// ── Outgoing Responses ───────────────────────────────────────
public record InterviewQuestion(
    string Id,
    string Text,
    string Difficulty,
    string Topic
);

public record QuestionsResponse(
    string Role,
    string Level,
    List<InterviewQuestion> Questions
);

public record FeedbackResponse(
    int Score,
    string Grade,
    string Summary,
    List<string> Strengths,
    List<string> Improvements,
    string ModelAnswer
);

public record RoleItem(string Id, string Label, string Icon);

// ── Gemini API DTOs ──────────────────────────────────────────

using InterviewAPI.Models;
using InterviewAPI.Services;

var builder = WebApplication.CreateBuilder(args);

// ── Register Services ────────────────────────────────────────
builder.Services.AddHttpClient<ILLMService, GeminiService>();

builder.Services.AddCors(opt =>
    opt.AddPolicy("AllowFrontend", p =>
        p.WithOrigins(
            "http://localhost:5173",
            "https://interview-ai.vercel.app"
        )
        .AllowAnyHeader()
        .AllowAnyMethod()
    )
);

var app = builder.Build();

// ── Middleware ────────────────────────────────────────────────
app.UseCors("AllowFrontend");

// ── Health Check ──────────────────────────────────────────────
app.MapGet("/api/health", () => Results.Ok(new
{
    status    = "healthy",
    timestamp = DateTime.UtcNow,
    version   = "1.0.0"
}));

// ── Get All Roles ─────────────────────────────────────────────
app.MapGet("/api/roles", () =>
{
    var roles = new List<RoleItem>
    {
        new("frontend",  "Frontend Developer",   "🖥️"),
        new("backend",   "Backend Developer",    "⚙️"),
        new("fullstack", "Full Stack Developer", "🚀"),
        new("devops",    "DevOps Engineer",      "🔧"),
        new("mobile",    "Mobile Developer",     "📱"),
        new("ml",        "ML Engineer",          "🤖"),
        new("qa",        "QA Engineer",          "🧪"),
        new("pm",        "Product Manager",      "📋"),
    };
    return Results.Ok(roles);
});

// ── Generate Questions ────────────────────────────────────────
app.MapPost("/api/questions", async (
    GenerateQuestionsRequest req,
    ILLMService svc) =>
{
    try
    {
        var result = await svc.GenerateQuestionsAsync(req);
        return Results.Ok(result);
    }
    catch (Exception ex)
    {
        return Results.Problem(ex.Message);
    }
});

// ── Evaluate Answer ───────────────────────────────────────────
app.MapPost("/api/evaluate", async (
    EvaluateAnswerRequest req,
    ILLMService svc) =>
{
    try
    {
        var result = await svc.EvaluateAnswerAsync(req);
        return Results.Ok(result);
    }
    catch (Exception ex)
    {
        return Results.Problem(ex.Message);
    }
});

app.Run();
using System.Net;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;

namespace API.Middlewares
{
    public class ExceptionHandlingMiddeware : IMiddleware
    {
        private readonly ILogger<ExceptionHandlingMiddeware> _logger;
        private readonly IWebHostEnvironment _env;

        public ExceptionHandlingMiddeware(ILogger<ExceptionHandlingMiddeware> logger, IWebHostEnvironment env)
        {
            _logger = logger;
            _env = env;
        }
        public async Task InvokeAsync(HttpContext context, RequestDelegate next)
        {
            try
            {
                await next(context);
            }
            catch (Exception ex)
            {
                await HandleException(context, ex);

            }
        }

        private async Task HandleException(HttpContext context, Exception ex)
        {
            _logger.LogError(ex, ex.Message);
            context.Response.StatusCode = (int)HttpStatusCode.InternalServerError;

            var problem = new ProblemDetails
            {
                Title = ex.Message,
                Status = 500,
                Detail = _env.IsDevelopment() ? ex.StackTrace?.ToString() : null
            };

            var options = new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase };

            string json = JsonSerializer.Serialize(problem, options);
            context.Response.ContentType = "application/json";
            await context.Response.WriteAsync(json);

        }
    }
}
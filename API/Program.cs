using API.Data;
using API.Entities;
using API.Middlewares;
using API.RequestHelpers;
using API.Services;
using AutoMapper;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;


var builder = WebApplication.CreateBuilder(args);

string connectionString = builder.Configuration.GetConnectionString("DefaultConnection") ?? throw new InvalidOperationException("There is something goes wrong");

// Add services to the container.
builder.Services.Configure<CloudinarySettings>(builder.Configuration.GetSection("Cloudinary"));
builder.Services.AddControllers();


builder.Services.AddTransient<ExceptionHandlingMiddeware>();

builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
  options.UseSqlServer(connectionString);
});
builder.Services.AddIdentityApiEndpoints<User>(options =>
{
  options.User.RequireUniqueEmail = true;
}).AddRoles<IdentityRole>()
  .AddEntityFrameworkStores<ApplicationDbContext>();

builder.Services.AddCors();
builder.Services.AddAutoMapper(AppDomain.CurrentDomain.GetAssemblies());
builder.Services.AddScoped<PaymentServices>();
builder.Services.AddScoped<ImageService>();
builder.Services.AddScoped<DiscountService>();
var app = builder.Build();

//Create the Http request the pipeline
app.UseMiddleware<ExceptionHandlingMiddeware>();


app.UseDefaultFiles();
app.UseStaticFiles();
app.MapControllers();

app.UseCors(options =>
{
  options.AllowAnyHeader().AllowAnyMethod().AllowCredentials().WithOrigins("https://localhost:3000");
});

app.UseAuthentication();
app.UseAuthorization();
app.MapGroup("api").MapIdentityApi<User>(); // api/login
app.MapFallbackToController("Index", "FallBack");


await InitialDb.InitilizeDb(app);

app.Run();

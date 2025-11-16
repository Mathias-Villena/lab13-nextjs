# Test script for authentication API
$baseUrl = "http://localhost:3000"
$email = "test@example.com"
$password = "Test123!"
$name = "Test User"

Write-Host "=== Testing Registration ===" -ForegroundColor Green

# Register a new user
$registerBody = @{
    name     = $name
    email    = $email
    password = $password
} | ConvertTo-Json

$registerResponse = Invoke-WebRequest -Uri "$baseUrl/api/auth/register" `
    -Method POST `
    -ContentType "application/json" `
    -Body $registerBody `
    -ErrorAction SilentlyContinue

if ($registerResponse.StatusCode -eq 201) {
    Write-Host "✓ Registration successful" -ForegroundColor Green
    Write-Host "Response:" ($registerResponse.Content | ConvertFrom-Json | ConvertTo-Json -Depth 2)
}
elseif ($registerResponse.StatusCode -eq 409) {
    Write-Host "⚠ User already exists" -ForegroundColor Yellow
}
else {
    Write-Host "✗ Registration failed with status $($registerResponse.StatusCode)" -ForegroundColor Red
    Write-Host "Response:" $registerResponse.Content
}

Write-Host ""
Write-Host "=== Test Complete ===" -ForegroundColor Green
Write-Host "Now open http://localhost:3000/signin in your browser to test login with:"
Write-Host "  Email: $email"
Write-Host "  Password: $password"

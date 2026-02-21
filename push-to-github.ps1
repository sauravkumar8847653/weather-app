# Add portable git to PATH
$env:PATH = "C:\PortableGit\bin;$env:PATH"

# Navigate to weather app directory
Set-Location "c:\Users\saurav\Desktop\javascript\weather"

Write-Host "=== GitHub Deployment ===" -ForegroundColor Green
Write-Host ""
Write-Host "Pushing to: https://github.com/sauravkumar8847653/weather-app" -ForegroundColor Cyan
Write-Host ""

# Push to GitHub
Write-Host "Enter your GitHub credentials when prompted..." -ForegroundColor Yellow
& C:\PortableGit\bin\git.exe push -u origin main

Write-Host ""
Write-Host "Done!" -ForegroundColor Green

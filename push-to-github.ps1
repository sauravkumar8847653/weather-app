# Add portable git to PATH
$env:PATH = "C:\PortableGit\bin;$env:PATH"

# Navigate to weather app directory
Set-Location "c:\Users\saurav\Desktop\javascript\weather"

Write-Host "🚀 Starting GitHub deployment..." -ForegroundColor Green
Write-Host ""

# Initialize git
Write-Host "1️⃣  Initializing git repository..." -ForegroundColor Yellow
& C:\PortableGit\bin\git.exe init

# Configure git
Write-Host "2️⃣  Configuring git user..." -ForegroundColor Yellow
& C:\PortableGit\bin\git.exe config user.name "Saurav Kumar"
& C:\PortableGit\bin\git.exe config user.email "sauravkumar8847653@gmail.com"

# Stage files
Write-Host "3️⃣  Staging all files..." -ForegroundColor Yellow
& C:\PortableGit\bin\git.exe add .

# Check status
Write-Host "4️⃣  Current git status:" -ForegroundColor Yellow
& C:\PortableGit\bin\git.exe status

# Commit
Write-Host "5️⃣  Creating initial commit..." -ForegroundColor Yellow
& C:\PortableGit\bin\git.exe commit -m "Initial commit: Weather app with HTML, CSS, JavaScript"

# Rename branch
Write-Host "6️⃣  Renaming branch to main..." -ForegroundColor Yellow
& C:\PortableGit\bin\git.exe branch -M main

# Add remote
Write-Host "7️⃣  Adding GitHub remote..." -ForegroundColor Yellow
& C:\PortableGit\bin\git.exe remote add origin "https://github.com/sauravkumar8847653/weather-app.git" -ErrorAction SilentlyContinue

# Push to GitHub
Write-Host "8️⃣  Pushing to GitHub..." -ForegroundColor Yellow
Write-Host "Note: If prompted for credentials, use your GitHub username and personal access token (not password)" -ForegroundColor Cyan
& C:\PortableGit\bin\git.exe push -u origin main

Write-Host ""
Write-Host "✅ Deployment complete! Your weather app is now on GitHub." -ForegroundColor Green
Write-Host "📌 Repository: https://github.com/sauravkumar8847653/weather-app" -ForegroundColor Green

@echo off
REM Add portable git to PATH
set PATH=C:\PortableGit\bin;%PATH%

REM Navigate to weather app directory
cd /d c:\Users\saurav\Desktop\javascript\weather

REM Initialize git if not already done
if not exist .git (
    git init
    git config user.name "Saurav Kumar"
    git config user.email "sauravkumar8847653@gmail.com"
)

REM Stage all files
git add .

REM Check if there are changes to commit
git status

REM Commit if not already committed
git commit -m "Initial commit: Add weather app" || echo "Already committed or nothing to commit"

REM Rename branch to main
git branch -M main

REM Add remote if not already added
git remote add origin https://github.com/sauravkumar8847653/weather-app.git 2>nul || echo "Remote already added"

REM Push to GitHub
echo Pushing to GitHub...
git push -u origin main

echo.
echo Deployment complete! Your weather app is now on GitHub.
pause

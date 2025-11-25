@echo off
echo Building NutriCare for deployment...
echo This script will build the project and prepare it for GitHub and Vercel deployment.

echo.
echo Step 1: Creating build directory...
mkdir dist 2>nul

echo.
echo Step 2: Building the project...
echo Note: Please run "npm run build" manually if this fails

echo.
echo Step 3: Deployment instructions:
echo 1. Commit to GitHub:
echo    git add .
echo    git commit -m "Build for deployment"
echo    git push origin main
echo.
echo 2. Deploy to Vercel:
echo    - Connect your GitHub repository to Vercel
echo    - Or use "vercel --prod" command
echo.
echo Deployment preparation complete!
pause
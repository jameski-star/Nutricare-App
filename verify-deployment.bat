@echo off
echo NutriCare Deployment Verification Script
echo ======================================

echo.
echo Checking project structure...
if exist "package.json" (echo ✓ package.json found) else (echo ✗ package.json missing)
if exist "vite.config.js" (echo ✓ vite.config.js found) else (echo ✗ vite.config.js missing)
if exist "public" (echo ✓ public directory found) else (echo ✗ public directory missing)
if exist "src" (echo ✓ src directory found) else (echo ✗ src directory missing)

echo.
echo Checking deployment files...
if exist "vercel.json" (echo ✓ vercel.json found) else (echo ✗ vercel.json missing)
if exist ".gitignore" (echo ✓ .gitignore found) else (echo ✗ .gitignore missing)
if exist "README.md" (echo ✓ README.md found) else (echo ✗ README.md missing)
if exist ".github/workflows" (echo ✓ GitHub Actions workflow directory found) else (echo ✗ GitHub Actions workflow directory missing)

echo.
echo Checking essential assets...
if exist "public/favicon.ico" (echo ✓ favicon.ico found) else (echo ✗ favicon.ico missing)
if exist "public/logo192.png" (echo ✓ logo192.png found) else (echo ✗ logo192.png missing)
if exist "public/logo512.png" (echo ✓ logo512.png found) else (echo ✗ logo512.png missing)
if exist "public/manifest.json" (echo ✓ manifest.json found) else (echo ✗ manifest.json missing)

echo.
echo Checking SEO files...
if exist "public/robots.txt" (echo ✓ robots.txt found) else (echo ✗ robots.txt missing)
if exist "public/sitemap.xml" (echo ✓ sitemap.xml found) else (echo ✗ sitemap.xml missing)

echo.
echo Checking environment configuration...
if exist ".env.example" (echo ✓ .env.example found) else (echo ✗ .env.example missing)

echo.
echo Verification complete!
echo.
echo Next steps:
echo 1. Run "npm run build" to test the build process
echo 2. Commit to GitHub
echo 3. Deploy to Vercel
pause
@echo off
echo ==================================================
echo [SignSpeak] Cleaning up JSX files and pushing to Git...
echo ==================================================

:: 1. Remove obsolete duplicate JSX files
if exist "src\components\FAQSection.jsx" (
    echo Deleting src\components\FAQSection.jsx...
    del "src\components\FAQSection.jsx"
)
if exist "src\components\WhyChooseUs.jsx" (
    echo Deleting src\components\WhyChooseUs.jsx...
    del "src\components\WhyChooseUs.jsx"
)

:: 2. Stage all changes
echo Staging files...
git add .

:: 3. Commit
echo Committing changes...
git commit -m "Configure CORS for Vercel, convert FAQ/WhyChooseUs to TSX, fix links, and fix hydration"

:: 4. Push to origin main
echo Pushing to GitHub repository shafahadshah/SignSpeak...
git push origin main

echo ==================================================
echo Done! All changes have been pushed to GitHub.
echo ==================================================
pause

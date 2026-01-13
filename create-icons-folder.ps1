# Create icons folder and generate placeholder icons
# This script creates the icons directory structure

Write-Host "Creating icons folder..." -ForegroundColor Yellow

# Create icons directory
New-Item -ItemType Directory -Force -Path "icons" | Out-Null

Write-Host "✅ Icons folder created!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Open generate-icons.html in your browser" -ForegroundColor White
Write-Host "2. Click 'Generate All Icons' button" -ForegroundColor White
Write-Host "3. Icons will be downloaded automatically" -ForegroundColor White
Write-Host "4. Move downloaded icons to the icons/ folder" -ForegroundColor White
Write-Host ""
Write-Host "Or use an online tool like:" -ForegroundColor Cyan
Write-Host "- https://realfavicongenerator.net/" -ForegroundColor White
Write-Host "- https://www.pwabuilder.com/imageGenerator" -ForegroundColor White

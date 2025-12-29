# PostgreSQL Installation Script for Windows
# Run as Administrator

param(
    [string]$PostgreSQLVersion = "16",
    [string]$InstallPath = "C:\Program Files\PostgreSQL"
)

Write-Host "🔧 PostgreSQL Installation Script" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan

# Check if running as Administrator
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")

if (-not $isAdmin) {
    Write-Host "❌ Please run this script as Administrator!" -ForegroundColor Red
    Write-Host "Right-click on PowerShell and select 'Run as Administrator'" -ForegroundColor Yellow
    exit 1
}

Write-Host "`n📥 Downloading PostgreSQL $PostgreSQLVersion..." -ForegroundColor Yellow

# Download URL for PostgreSQL
$downloadUrl = "https://get.enterprisedb.com/postgresql/postgresql-$PostgreSQLVersion.4-1-windows-x64.exe"
$installerPath = "$env:TEMP\postgresql-installer.exe"

try {
    # Download the installer
    Write-Host "Downloading from: $downloadUrl" -ForegroundColor Gray
    
    $ProgressPreference = 'SilentlyContinue'
    Invoke-WebRequest -Uri $downloadUrl -OutFile $installerPath -UseBasicParsing
    
    if (-not (Test-Path $installerPath)) {
        throw "Download failed"
    }
    
    Write-Host "✅ Download completed!" -ForegroundColor Green
    
    Write-Host "`n⚙️ Running PostgreSQL installer..." -ForegroundColor Yellow
    Write-Host "This will open the PostgreSQL setup wizard." -ForegroundColor Cyan
    Write-Host "Follow these steps:" -ForegroundColor Cyan
    Write-Host "  1. Click Next through the setup wizard" -ForegroundColor Gray
    Write-Host "  2. Set password for 'postgres' user (e.g., 'postgres')" -ForegroundColor Gray
    Write-Host "  3. Keep port as 5432" -ForegroundColor Gray
    Write-Host "  4. Complete installation" -ForegroundColor Gray
    
    # Run installer
    & $installerPath
    
    Write-Host "`n✅ PostgreSQL installation complete!" -ForegroundColor Green
    Write-Host "The system will restart shortly..." -ForegroundColor Yellow
    
} catch {
    Write-Host "`n❌ Download failed: $_" -ForegroundColor Red
    Write-Host "`n📖 Manual Installation:" -ForegroundColor Yellow
    Write-Host "1. Visit: https://www.postgresql.org/download/windows/" -ForegroundColor Gray
    Write-Host "2. Click 'Interactive installer by EDB'" -ForegroundColor Gray
    Write-Host "3. Download PostgreSQL $PostgreSQLVersion (or latest)" -ForegroundColor Gray
    Write-Host "4. Run the installer and follow the setup wizard" -ForegroundColor Gray
    exit 1
}

# PostgreSQL Installation & Setup for Windows

## Option 1: Download PostgreSQL Installer (Recommended)

1. **Download PostgreSQL for Windows**
   - Visit: https://www.postgresql.org/download/windows/
   - Click on "Interactive installer by EDB"
   - Download the latest version (PostgreSQL 16 or higher)

2. **Run the Installer**
   - Double-click the downloaded .exe file
   - Follow the setup wizard
   - **Important:** Remember the password you set for the 'postgres' user
   - Keep default settings (Port: 5432)
   - Complete the installation

3. **Verify Installation**
   - PostgreSQL should start automatically
   - Check Services: Press `Win + R`, type `services.msc`
   - Look for "postgresql-x64-16" (or similar) - should be "Running"

4. **Run the Setup Script**
   ```bash
   cd c:\Users\GIGABYTE\Desktop\WebDev\e-commerce
   node setup-db.js
   ```

## Option 2: Using PostgreSQL Already Installed

If PostgreSQL is already installed but the service isn't running:

1. **Find PostgreSQL Installation**
   - Default location: `C:\Program Files\PostgreSQL\16\bin\`
   - Or: `C:\Program Files (x86)\PostgreSQL\14\bin\`

2. **Start PostgreSQL Manually**
   ```bash
   # In PowerShell as Administrator
   & "C:\Program Files\PostgreSQL\16\bin\pg_ctl.exe" -D "C:\Program Files\PostgreSQL\16\data" start
   ```

3. **Then run the setup script:**
   ```bash
   cd c:\Users\GIGABYTE\Desktop\WebDev\e-commerce
   node setup-db.js
   ```

## Quick Check

To verify PostgreSQL is running, open PowerShell and run:
```bash
netstat -ano | findstr :5432
```

If you see a result, PostgreSQL is listening on port 5432 ✅

---

Once PostgreSQL is running, the setup script will automatically:
1. Create user 'user123'
2. Create database 'db123'
3. Set up all permissions

Then you can start the application!

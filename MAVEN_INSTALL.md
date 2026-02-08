# Maven Installation Guide for Windows

## Method 1: Using Chocolatey (Recommended - Fastest)

1. **Run PowerShell as Administrator**
   - Press `Win + X`
   - Click "Windows PowerShell (Admin)" or "Terminal (Admin)"

2. **Run the installation script**
   ```powershell
   cd "F:\Java Developement\Cake Website"
   .\install-maven.ps1
   ```

3. **Or install directly**
   ```powershell
   choco install maven -y
   ```

4. **Close and reopen your terminal**, then verify:
   ```powershell
   mvn -version
   ```

---

## Method 2: Manual Installation (If Chocolatey fails)

### Step 1: Download Maven

1. Go to: https://maven.apache.org/download.cgi
2. Download: **apache-maven-3.9.12-bin.zip** (Binary zip archive)

### Step 2: Extract Maven

1. Extract the downloaded ZIP file to: `C:\Program Files\Apache\maven`
   - Final path should be: `C:\Program Files\Apache\maven\apache-maven-3.9.12`

### Step 3: Set Environment Variables

1. **Open System Properties**
   - Press `Win + R`
   - Type: `sysdm.cpl`
   - Press Enter

2. **Open Environment Variables**
   - Click "Advanced" tab
   - Click "Environment Variables" button

3. **Add MAVEN_HOME**
   - Under "System variables", click "New"
   - Variable name: `MAVEN_HOME`
   - Variable value: `C:\Program Files\Apache\maven\apache-maven-3.9.12`
   - Click "OK"

4. **Update PATH**
   - Under "System variables", find and select "Path"
   - Click "Edit"
   - Click "New"
   - Add: `%MAVEN_HOME%\bin`
   - Click "OK" on all windows

### Step 4: Verify Installation

1. **Close all PowerShell/Command Prompt windows**

2. **Open a new PowerShell window**

3. **Run verification command**
   ```powershell
   mvn -version
   ```

   You should see output like:
   ```
   Apache Maven 3.9.12
   Maven home: C:\Program Files\Apache\maven\apache-maven-3.9.12
   Java version: 24, vendor: Oracle Corporation
   ```

---

## Method 3: Using Scoop (Alternative Package Manager)

1. **Install Scoop** (if not already installed)
   ```powershell
   Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
   irm get.scoop.sh | iex
   ```

2. **Install Maven**
   ```powershell
   scoop install maven
   ```

3. **Verify**
   ```powershell
   mvn -version
   ```

---

## Troubleshooting

### Issue: "mvn is not recognized"

**Solution 1: Refresh Environment Variables**
```powershell
# Close and reopen PowerShell
# OR run this to refresh without reopening:
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
```

**Solution 2: Verify PATH**
```powershell
echo $env:PATH | Select-String -Pattern "maven"
```

If Maven path is not shown, re-add it to PATH (see Manual Installation steps).

### Issue: "JAVA_HOME not set"

Maven requires JAVA_HOME environment variable:

1. Find your Java installation path:
   ```powershell
   where java
   # Example output: C:\Program Files\Java\jdk-24\bin\java.exe
   ```

2. Set JAVA_HOME (use the parent directory of bin):
   - Variable name: `JAVA_HOME`
   - Variable value: `C:\Program Files\Java\jdk-24`

3. Close and reopen terminal

### Issue: Permission Denied

Run PowerShell as Administrator:
- Press `Win + X`
- Select "Windows PowerShell (Admin)" or "Terminal (Admin)"

---

## After Installation

Once Maven is installed, navigate to your project and run:

```powershell
cd "F:\Java Developement\Cake Website\backend"
mvn clean install
```

This will:
- Download all project dependencies
- Compile the Java code
- Build the application
- Run tests

---

## Quick Reference

**Check Maven version:**
```powershell
mvn -version
```

**Build project:**
```powershell
cd backend
mvn clean install
```

**Run Spring Boot application:**
```powershell
cd backend
mvn spring-boot:run
```

**Clean build directory:**
```powershell
mvn clean
```

---

## Need Help?

If you continue to have issues:
1. Verify Java is installed: `java -version`
2. Check environment variables: `echo $env:MAVEN_HOME`
3. Verify PATH includes Maven: `echo $env:PATH`
4. Restart your computer (to ensure all environment variables are loaded)

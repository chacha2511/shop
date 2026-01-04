@echo off
REM ShopyCart E-Commerce Store - Quick Start Script

echo.
echo ========================================
echo  ShopyCart E-Commerce Store
echo  Quick Start Script
echo ========================================
echo.

cd /d "c:\Users\Abhishek\OneDrive\Desktop\EC"

echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo Error: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Installing dependencies...
call npm install

echo.
echo ✅ Starting ShopyCart Server...
echo.
echo ========================================
echo  Server Information:
echo  URL: http://localhost:3000
echo ========================================
echo.
echo 📦 API: http://localhost:3000/api/products
echo 👨‍💼 Admin: http://localhost:3000/admin.html
echo 🛍️  Store: Open index.html in browser
echo.
echo ========================================
echo  Admin Credentials:
echo  Email: admin@gmail.com
echo  Password: admin
echo ========================================
echo.

call npm start
pause

@echo off
chcp 65001 >nul
title Landing Page Portofolio
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 goto nonode
if not exist "node_modules\astro" call npm install
echo.
echo Biarkan jendela ini terbuka selama melihat situs. Tutup untuk berhenti.
call npm run dev -- --open /Portofolio/
pause
exit /b
:nonode
echo Node.js belum terpasang. Unduh di https://nodejs.org lalu jalankan lagi.
pause

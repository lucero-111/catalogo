@echo off
cd /d "%~dp0"
echo Subiendo cambios a internet...
git add .
git commit -m "Actualizacion de productos"
git push
echo.
echo Listo! Los cambios ya estan publicados.
pause
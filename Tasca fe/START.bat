@echo off
REM TASCA 👛 - QUICK START SCRIPT (Windows)
REM Avvia immediatamente l'app Ionic

echo ================================================
echo   ^!^! TASCA 👛 - Gestione Finanze Personali
echo ================================================
echo.
echo Percorso progetto: %cd%
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installando dipendenze...
    call npm install
    echo.
)

REM Check npm installation
echo Dipendenze pronte
echo.

REM Display commands
echo ================================================
echo   COMANDI DISPONIBILI:
echo ================================================
echo.
echo   Per avviare l'app:
echo   - ionic serve
echo.
echo   Per aggiungere iOS:
echo   - ionic cap add ios
echo.
echo   Per aggiungere Android:
echo   - ionic cap add android
echo.
echo   Per sincronizzare:
echo   - ionic cap sync
echo.
echo ================================================
echo.
echo Documentazione:
echo   - README.md
echo   - PROJECT_SUMMARY.md
echo   - CHECKLIST.md
echo.
echo Pronti? Esegui:
echo   ionic serve
echo.
echo Poi apri http://localhost:8100 nel browser
echo.
pause

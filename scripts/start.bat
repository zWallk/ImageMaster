@echo off
echo Starting ImageMaster...

set ROOT=%~dp0..

cd %ROOT%\backend
if not exist venv (
  echo Creating Python venv...
  python -m venv venv
  call venv\Scripts\activate.bat
  pip install -r requirements.txt
) else (
  call venv\Scripts\activate.bat
)

echo Starting FastAPI backend...
start "ImageMaster Backend" cmd /k uvicorn main:app --host 0.0.0.0 --port 8000 --reload

timeout /t 3 /nobreak >nul

cd %ROOT%\frontend
if not exist node_modules npm install

echo Starting Next.js frontend...
start "ImageMaster Frontend" cmd /k npm run dev

timeout /t 5 /nobreak >nul
start http://localhost:3000

echo.
echo ImageMaster is running!
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:8000

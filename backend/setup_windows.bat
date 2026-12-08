@echo off
REM Run once from the backend folder. Makes the tables and adds default content.
if not exist .env (
  copy .env.example .env >nul
  echo .env created. Open it, put your PostgreSQL password in DB_PASSWORD, save, then run this file again.
  notepad .env
  exit /b
)
if not exist venv (python -m venv venv)
call venv\Scripts\activate
pip install -r requirements.txt
python manage.py setup_site
echo.
echo Next: python manage.py createsuperuser   then   python manage.py runserver

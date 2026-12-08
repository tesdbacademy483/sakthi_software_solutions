# Sakthi Software Solutions website

React frontend and Django backend in two separate folders.

```
sakthi-software-solutions/
  frontend/   React (Vite). Public website, hidden admin login, admin panel.
  backend/    Django REST API. One app per topic:
              accounts   admin login (JWT) and permissions
              course     categories, courses, syllabus modules, videos
              training   training programs
              services   fixed default services (read only)
              branches   branches with map pin (latitude, longitude)
              enquiries  messages from the Contact form
              faq        interview questions and answers (Training section)
              blog       blog posts (Training section)
              dashboard  numbers for the admin dashboard, seed_defaults command
```

## Who can do what

- Visitors can read the website and send the Contact form.
- Only staff users can add or change courses, syllabus, videos, training and branches.
- Services are fixed defaults. The API is read only and the admin panel has no Services page.
- There is no admin login link on the public site. The admin opens it by typing `/admin-login`.
  Anyone who opens `/admin` without signing in is sent back to the home page.
  The API also refuses changes from anyone who is not a staff user, so hiding the page is not the only protection.

## Run it on your computer

Backend (Python 3.10 or newer):

```bash
cd backend
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
# backend/.env is already included. Open it and set only DB_PASSWORD (database name is sss_db).
python manage.py setup_site       # makes the tables and loads courses, services, Q and A, blogs, both branches
python manage.py createsuperuser  # this account signs in at /admin-login
python manage.py runserver
```

If you see "no such table" errors, the tables were not created. Stop the server, then run
`python manage.py setup_site` again (or `setup_windows.bat` on Windows). If it still fails, delete
`db.sqlite3` and run `setup_site` once more.

Frontend (Node 18 or newer):

```bash
cd frontend
cp .env.example .env              # VITE_API_URL=http://localhost:8000/api
npm install
npm run dev
```

Open http://localhost:5173. Sign in at http://localhost:5173/admin-login.

## Put it online

1. Backend: set `DEBUG=False`, a long random `SECRET_KEY`, your domain in `ALLOWED_HOSTS`,
   and your website address in `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS`.
   Use PostgreSQL (`DB_ENGINE=postgres`). Run `python manage.py collectstatic`, then serve with
   `gunicorn config.wsgi` behind Nginx with HTTPS. Serve `media/` (uploaded videos) from Nginx or object storage.
2. Frontend: set `VITE_API_URL=https://api.yourdomain.com/api`, run `npm run build`, and upload the `dist/` folder.
   Configure the host so every path falls back to `index.html` (needed for `/admin-login` and `/courses/...`).
3. Replace the placeholders: add the real branch addresses, phones and email in the admin panel under Branches.

## Admin panel pages

Dashboard, Categories, Courses, Syllabus, Videos, Training, Branches, Enquiries.

## Updating from an older copy (course-wise questions and blogs)

Questions and blogs now belong to a course. After you replace your folder with this one, run once:

```
cd backend
python manage.py setup_site
```

This adds the new course column to the database and loads the sample questions for Python, Java, SQL and more.
Then open Admin, Questions and answers (or Blogs), and pick the course for each item.

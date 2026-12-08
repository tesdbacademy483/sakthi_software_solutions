#!/usr/bin/env bash
# Run once from the backend folder. Makes the tables and adds default content.
set -e
[ -d venv ] || python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py setup_site
echo "Next: python manage.py createsuperuser   then   python manage.py runserver"

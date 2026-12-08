from django.core.management import call_command
from django.core.management.base import BaseCommand

APPS = ["accounts", "course", "training", "services", "branches", "enquiries", "faq", "blog", "dashboard"]


class Command(BaseCommand):
    help = "One command setup: create migrations, create tables, and add the default content."

    def handle(self, *args, **options):
        from django.conf import settings
        from django.core.management.base import CommandError

        db = settings.DATABASES["default"]
        self.stdout.write(f"Database: {db['ENGINE'].split('.')[-1]} / {db['NAME']}")
        if db["ENGINE"].endswith("postgresql") and db.get("PASSWORD") in ("", "YOUR_POSTGRES_PASSWORD"):
            raise CommandError(
                "Open backend\\.env and put your PostgreSQL password in DB_PASSWORD, then run this again."
            )
        self.stdout.write("Creating migrations...")
        call_command("makemigrations", *APPS)
        self.stdout.write("Creating database tables...")
        call_command("migrate")
        self.stdout.write("Adding default services, courses, questions and blogs...")
        call_command("seed_defaults")
        self.stdout.write(self.style.SUCCESS(
            "Done. Now run: python manage.py createsuperuser  (once), then: python manage.py runserver"
        ))

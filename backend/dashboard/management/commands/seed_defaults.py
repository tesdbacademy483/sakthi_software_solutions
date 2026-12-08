"""Load the starting content of the Sakthi Software Solutions website.

Run once after migrating:  python manage.py seed_defaults
It is safe to run again. Existing rows are updated, not duplicated.
"""
from decimal import Decimal

from django.core.management.base import BaseCommand

from blog.models import Post
from branches.models import Branch
from course.models import Category, Course
from faq.models import FAQ
from services.models import Service
from training.models import TrainingProgram

CATALOG = {
    "Database": [
        ("SQL", "SQL", "Create, retrieve, update and delete data in Oracle databases."),
        ("PL", "PL/SQL", "Oracle procedural SQL for advanced database programming."),
        ("DBA", "Oracle DBA", "Administer, tune and secure Oracle databases."),
        ("RAC", "RAC", "Build high-availability Oracle clusters with Real Application Clusters."),
        ("MS", "MSSQL Server DBA", "Enterprise database management on SQL Server."),
        ("PG", "PostgreSQL DBA", "PostgreSQL administration, backup, replication and tuning."),
        ("PGL", "PL/PgSQL", "PostgreSQL scripting, performance tuning and security."),
        ("My", "MySQL DBA", "Manage, secure and optimise MySQL environments."),
        ("Mo", "MongoDB", "NoSQL with MongoDB and database scaling techniques."),
    ],
    "Development": [
        ("Py", "Python", "Web, data science, automation and scripting projects."),
        ("Jv", "Java", "Core Java and enterprise web applications."),
        ("PHP", "PHP", "Dynamic, interactive web applications with PHP."),
        ("SB", "Spring Boot", "Build REST services and full-stack apps on Spring Boot."),
        ("QA", "Software Testing", "Manual and automated testing for quality assurance."),
        ("DA", "Data Analyst", "Data analysis and visualisation techniques."),
        ("VM", "VMware", "Virtualisation and cloud computing with VMware."),
        ("UX", "UI/UX Design", "Design clear interfaces and better user experience."),
    ],
    "Cloud": [
        ("Dk", "Docker", "Containers, microservices and streamlined deployments."),
        ("K8", "Kubernetes", "Deploy and orchestrate containers at scale."),
        ("AWS", "Amazon Web Services", "Cloud-native apps and AWS certification with live labs."),
        ("DO", "DevOps Expert", "CI/CD pipelines, automation and release engineering."),
        ("DE", "Data Engineering", "Data pipelines, big data tools and data reliability."),
    ],
}

TRAINING = [
    ("Database training", "Oracle, PostgreSQL, SQL Server, MySQL and MongoDB.",
     "SQL, PL/SQL, DBA, RAC, PostgreSQL DBA, MySQL DBA, MongoDB", "#0369A1"),
    ("Development training", "Programming, testing, data and design.",
     "Python, Java, PHP, Spring Boot, Software Testing, Data Analyst, UI/UX", "#0EA5E9"),
    ("Cloud computing training", "Containers, cloud platforms and DevOps.",
     "Docker, Kubernetes, AWS, DevOps Expert, Data Engineering", "#3B5BDB"),
    ("Daily job offers", "Fresh openings and hiring companies every day.",
     "Live job updates, Top companies, Success stories", "#E63950"),
]

SERVICES = [
    ("100% IT training", "Assured placement support for IT and non-IT candidates.", "briefcase"),
    ("Consulting services", "For freshers and experienced professionals.", "users"),
    ("Free career guidance", "One-to-one advice on the right course and role.", "compass"),
    ("Database support", "Support for MNC teams and beginners.", "database"),
    ("Final year projects", "Guided project work for engineering students.", "code"),
    ("Corporate training", "Custom batches for your company team.", "building"),
]

PHONE = "8147233804"
EMAIL = "sakthi@sssedu.in"

BRANCHES = [
    ("Chennai", "[CHENNAI BRANCH ADDRESS]", Decimal("13.082700"), Decimal("80.270700")),
    ("Thanjavur", "[THANJAVUR BRANCH ADDRESS]", Decimal("10.787000"), Decimal("79.137800")),
]

FAQS = [
    # (course name, question, answer)
    ("SQL", "What is the difference between DELETE, TRUNCATE and DROP?",
     "DELETE removes rows one by one and can be rolled back. TRUNCATE removes all rows quickly and keeps the table. DROP removes the whole table."),
    ("SQL", "What is the difference between WHERE and HAVING?",
     "WHERE filters rows before grouping. HAVING filters groups after GROUP BY."),
    ("SQL", "What is the difference between INNER JOIN and LEFT JOIN?",
     "INNER JOIN returns only matching rows from both tables. LEFT JOIN returns every row from the left table and the matches from the right."),
    ("PL/SQL", "What is the difference between a procedure and a function?",
     "A function must return a value and can be used inside a query. A procedure may return values through OUT parameters and is called as a statement."),
    ("Oracle DBA", "What is the difference between a full and an incremental backup?",
     "A full backup copies everything. An incremental backup copies only what changed since the last backup, so it is faster and smaller."),
    ("PostgreSQL DBA", "What does VACUUM do in PostgreSQL?",
     "It removes dead rows left by updates and deletes, so the space can be reused and queries stay fast."),
    ("PostgreSQL DBA", "What is WAL in PostgreSQL?",
     "Write-Ahead Log. Every change is written to the log first, which allows crash recovery and replication."),
    ("Python", "What is the difference between a list and a tuple?",
     "A list can be changed after it is created. A tuple cannot, which makes it safer for fixed data and slightly faster."),
    ("Python", "What are decorators in Python?",
     "A decorator is a function that wraps another function to add behaviour, such as logging or access checks, without changing its code."),
    ("Python", "What is the difference between is and == in Python?",
     "== compares values. is checks whether two names point to the same object in memory."),
    ("Java", "What is the difference between JDK, JRE and JVM?",
     "The JVM runs Java bytecode. The JRE is the JVM plus libraries. The JDK is the JRE plus development tools such as the compiler."),
    ("Java", "What is the difference between an abstract class and an interface?",
     "An abstract class can hold state and partial code. An interface describes a contract, and a class can implement many interfaces."),
    ("Amazon Web Services", "What is the difference between EC2 and S3?",
     "EC2 gives you virtual servers to run applications. S3 stores files and objects."),
    ("Docker", "What is the difference between an image and a container?",
     "An image is a read-only template. A container is a running instance of an image."),
    ("Docker", "What is a Dockerfile?",
     "A text file with the steps to build an image: base image, files to copy, commands to run and the start command."),
    ("MongoDB", "What is the difference between SQL and MongoDB?",
     "SQL databases store rows in fixed tables. MongoDB stores flexible JSON-like documents in collections."),
]

POSTS = [
    # (course name or None, title, excerpt, content)
    ("SQL", "How to start a career as a database administrator",
     "A simple path from SQL basics to a DBA role.",
     "Start with SQL. Learn SELECT, joins, grouping and subqueries until they feel natural.\n\n"
     "Next learn one database deeply. Oracle and PostgreSQL are both good choices. Practise install, backup, restore and user management.\n\n"
     "Finally learn performance tuning and high availability. Real labs matter more than theory, so build and break your own test servers."),
    ("Python", "Python projects that help you get hired",
     "Three small projects that show real skill.",
     "Build a small web app with a database behind it. It shows you can connect the pieces.\n\n"
     "Write an automation script that saves someone time, such as renaming files or sending reports.\n\n"
     "Analyse a public data set and explain your findings in plain words."),
    ("Docker", "Why every developer should learn Docker",
     "Containers make your app run the same everywhere.",
     "Docker packages your app and everything it needs into one unit.\n\n"
     "That means no more it works on my machine. Teams deploy faster and fix fewer environment bugs."),
    (None, "5 interview mistakes freshers make",
     "Avoid these common slips before your first interview.",
     "Do not memorise answers without understanding them. Interviewers ask follow-up questions.\n\n"
     "Do not skip hands-on practice. Be ready to write a query on paper or screen.\n\n"
     "Be honest about what you do not know and show how you would find the answer."),
]


class Command(BaseCommand):
    help = "Load default categories, courses, training, services and branches."

    def handle(self, *args, **options):
        for cat_order, (cat_name, courses) in enumerate(CATALOG.items()):
            category, _ = Category.objects.update_or_create(name=cat_name, defaults={"order": cat_order})
            for order, (code, name, desc) in enumerate(courses):
                Course.objects.update_or_create(
                    category=category,
                    name=name,
                    defaults={"code": code, "short_description": desc, "order": order},
                )

        for order, (title, desc, items, color) in enumerate(TRAINING):
            TrainingProgram.objects.update_or_create(
                title=title,
                defaults={"description": desc, "items": items, "accent_color": color, "order": order},
            )

        for order, (title, desc, icon) in enumerate(SERVICES):
            Service.objects.update_or_create(
                title=title, defaults={"description": desc, "icon": icon, "order": order}
            )

        for order, (name, address, lat, lng) in enumerate(BRANCHES):
            Branch.objects.update_or_create(
                name=name,
                defaults={
                    "address": address, "latitude": lat, "longitude": lng, "order": order,
                    "phone": PHONE, "email": EMAIL,
                },
            )

        by_name = {c.name: c for c in Course.objects.all()}

        for order, (course_name, question, answer) in enumerate(FAQS):
            FAQ.objects.update_or_create(
                question=question,
                defaults={"course": by_name.get(course_name), "topic": course_name, "answer": answer, "order": order},
            )

        for course_name, title, excerpt, content in POSTS:
            Post.objects.update_or_create(
                title=title,
                defaults={"course": by_name.get(course_name), "excerpt": excerpt, "content": content,
                          "author": "Sakthi Software Solutions"},
            )

        self.stdout.write(self.style.SUCCESS("Default content loaded."))

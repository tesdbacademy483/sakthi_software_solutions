from django.db import models


class Service(models.Model):
    """Default services shown on the website.

    These are loaded once by `python manage.py seed_defaults`.
    The admin panel does not add, edit or delete them.
    """

    title = models.CharField(max_length=120)
    description = models.CharField(max_length=240)
    icon = models.CharField(max_length=30, default="briefcase")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title

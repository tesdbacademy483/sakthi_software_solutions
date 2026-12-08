from django.db import models


class TrainingProgram(models.Model):
    """A training group shown on the website, for example Database training."""

    title = models.CharField(max_length=120)
    description = models.CharField(max_length=240, blank=True)
    items = models.TextField(blank=True, help_text="Comma separated, for example SQL, PL/SQL, DBA")
    accent_color = models.CharField(max_length=7, default="#1D6FE8", help_text="Hex color like #1D6FE8")
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title

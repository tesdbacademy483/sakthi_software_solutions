from django.db import models


class Enquiry(models.Model):
    """A message sent from the Contact form on the website."""

    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    course_interest = models.CharField(max_length=120, blank=True)
    message = models.TextField(blank=True)
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name_plural = "enquiries"

    def __str__(self):
        return f"{self.name} ({self.phone})"

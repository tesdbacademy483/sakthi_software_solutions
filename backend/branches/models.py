from django.db import models


class Branch(models.Model):
    """A branch shown on the Locations map. The admin sets the pin with latitude and longitude."""

    name = models.CharField(max_length=80)
    address = models.TextField()
    phone = models.CharField(max_length=40, blank=True)
    email = models.EmailField(blank=True)
    latitude = models.DecimalField(max_digits=9, decimal_places=6)
    longitude = models.DecimalField(max_digits=9, decimal_places=6)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name_plural = "branches"

    def __str__(self):
        return self.name

from django.core.exceptions import ValidationError
from django.db import models
from django.utils.text import slugify


class Category(models.Model):
    """Database, Development, Cloud and so on."""

    name = models.CharField(max_length=80, unique=True)
    slug = models.SlugField(max_length=90, unique=True, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "name"]
        verbose_name_plural = "categories"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Course(models.Model):
    category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name="courses")
    name = models.CharField(max_length=120)
    slug = models.SlugField(max_length=140, unique=True, blank=True)
    code = models.CharField(max_length=6, blank=True, help_text="Short badge text, for example SQL")
    short_description = models.CharField(max_length=220)
    overview = models.TextField(blank=True)
    duration = models.CharField(max_length=60, blank=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["category__order", "order", "name"]

    def save(self, *args, **kwargs):
        if not self.slug:
            base = slugify(self.name) or "course"
            slug, n = base, 2
            while Course.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f"{base}-{n}"
                n += 1
            self.slug = slug
        if not self.code:
            self.code = self.name[:3].upper()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class SyllabusModule(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name="modules")
    title = models.CharField(max_length=160)
    topics = models.TextField(blank=True, help_text="One topic per line")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["course", "order", "id"]

    def __str__(self):
        return f"{self.course.name}: {self.title}"


class Video(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name="videos")
    title = models.CharField(max_length=160)
    video_url = models.URLField(blank=True, help_text="YouTube or any hosted video link")
    video_file = models.FileField(upload_to="videos/", blank=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["course", "order", "id"]

    def clean(self):
        if not self.video_url and not self.video_file:
            raise ValidationError("Add a video link or upload a video file.")

    def __str__(self):
        return f"{self.course.name}: {self.title}"

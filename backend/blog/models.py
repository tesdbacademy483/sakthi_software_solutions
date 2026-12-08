from django.db import models
from django.utils.text import slugify

from course.models import Course


class Post(models.Model):
    """A blog article shown in the Training section."""

    course = models.ForeignKey(
        Course, null=True, blank=True, on_delete=models.SET_NULL, related_name="posts",
        help_text="Pick the course this article belongs to. Leave empty for general articles.",
    )
    title = models.CharField(max_length=160)
    slug = models.SlugField(max_length=180, unique=True, blank=True)
    excerpt = models.CharField(max_length=260, blank=True)
    content = models.TextField(help_text="Separate paragraphs with a blank line.")
    author = models.CharField(max_length=80, default="Sakthi Software Solutions")
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def save(self, *args, **kwargs):
        if not self.slug:
            base = slugify(self.title)[:170] or "post"
            slug, n = base, 2
            while Post.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f"{base}-{n}"
                n += 1
            self.slug = slug
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title

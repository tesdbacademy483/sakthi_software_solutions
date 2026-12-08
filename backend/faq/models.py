from django.db import models

from course.models import Course


class FAQ(models.Model):
    """Interview question and answer shown in the Training section."""

    course = models.ForeignKey(
        Course, null=True, blank=True, on_delete=models.SET_NULL, related_name="faqs",
        help_text="Pick the course this question belongs to. Leave empty for general questions.",
    )
    question = models.CharField(max_length=240)
    answer = models.TextField()
    topic = models.CharField(max_length=60, blank=True, help_text="For example SQL, DBA, AWS")
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "question and answer"
        verbose_name_plural = "questions and answers"

    def __str__(self):
        return self.question

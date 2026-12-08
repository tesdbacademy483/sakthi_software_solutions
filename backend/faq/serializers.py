from rest_framework import serializers

from .models import FAQ


class FAQSerializer(serializers.ModelSerializer):
    course_name = serializers.CharField(source="course.name", read_only=True, default="")
    course_slug = serializers.CharField(source="course.slug", read_only=True, default="")
    course_code = serializers.CharField(source="course.code", read_only=True, default="")

    class Meta:
        model = FAQ
        fields = [
            "id", "course", "course_name", "course_slug", "course_code",
            "question", "answer", "topic", "is_active", "order",
        ]

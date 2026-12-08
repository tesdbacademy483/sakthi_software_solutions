from rest_framework import serializers

from .models import Post


class PostSerializer(serializers.ModelSerializer):
    course_name = serializers.CharField(source="course.name", read_only=True, default="")
    course_slug = serializers.CharField(source="course.slug", read_only=True, default="")
    course_code = serializers.CharField(source="course.code", read_only=True, default="")

    class Meta:
        model = Post
        fields = [
            "id", "course", "course_name", "course_slug", "course_code",
            "title", "slug", "excerpt", "content", "author", "is_published", "created_at",
        ]
        read_only_fields = ["slug", "created_at"]

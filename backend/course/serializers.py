import re

from rest_framework import serializers

from .models import Category, Course, SyllabusModule, Video

YOUTUBE_RE = re.compile(r"(?:youtube\.com/watch\?v=|youtu\.be/|youtube\.com/embed/)([\w-]{11})")


class SyllabusModuleSerializer(serializers.ModelSerializer):
    topics_list = serializers.SerializerMethodField()

    class Meta:
        model = SyllabusModule
        fields = ["id", "course", "title", "topics", "topics_list", "order"]

    def get_topics_list(self, obj):
        return [line.strip() for line in obj.topics.splitlines() if line.strip()]


class VideoSerializer(serializers.ModelSerializer):
    embed_url = serializers.SerializerMethodField()
    thumbnail = serializers.SerializerMethodField()
    course_name = serializers.CharField(source="course.name", read_only=True)
    course_slug = serializers.CharField(source="course.slug", read_only=True)
    course_code = serializers.CharField(source="course.code", read_only=True)

    class Meta:
        model = Video
        fields = [
            "id", "course", "course_name", "course_slug", "course_code", "title", "video_url", "video_file",
            "embed_url", "thumbnail", "order",
        ]

    def get_thumbnail(self, obj):
        match = YOUTUBE_RE.search(obj.video_url or "")
        return f"https://img.youtube.com/vi/{match.group(1)}/hqdefault.jpg" if match else ""

    def get_embed_url(self, obj):
        match = YOUTUBE_RE.search(obj.video_url or "")
        return f"https://www.youtube.com/embed/{match.group(1)}" if match else ""

    def validate(self, attrs):
        url = attrs.get("video_url", getattr(self.instance, "video_url", ""))
        file = attrs.get("video_file", getattr(self.instance, "video_file", None))
        if not url and not file:
            raise serializers.ValidationError("Add a video link or upload a video file.")
        return attrs


class CourseListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    category_slug = serializers.CharField(source="category.slug", read_only=True)

    class Meta:
        model = Course
        fields = [
            "id", "category", "category_name", "category_slug", "name", "slug", "code",
            "short_description", "overview", "duration", "is_active", "order",
        ]
        read_only_fields = ["slug"]


class CourseDetailSerializer(CourseListSerializer):
    modules = SyllabusModuleSerializer(many=True, read_only=True)
    videos = VideoSerializer(many=True, read_only=True)

    class Meta(CourseListSerializer.Meta):
        fields = CourseListSerializer.Meta.fields + ["modules", "videos"]


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug", "order"]
        read_only_fields = ["slug"]


class CategoryWithCoursesSerializer(CategorySerializer):
    courses = serializers.SerializerMethodField()

    class Meta(CategorySerializer.Meta):
        fields = CategorySerializer.Meta.fields + ["courses"]

    def get_courses(self, obj):
        courses = obj.courses.filter(is_active=True)
        return CourseListSerializer(courses, many=True, context=self.context).data

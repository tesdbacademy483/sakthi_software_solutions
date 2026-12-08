from django.shortcuts import get_object_or_404
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response

from .models import Category, Course, SyllabusModule, Video
from .serializers import (
    CategorySerializer,
    CategoryWithCoursesSerializer,
    CourseDetailSerializer,
    CourseListSerializer,
    SyllabusModuleSerializer,
    VideoSerializer,
)


def is_admin(request):
    return bool(request.user and request.user.is_authenticated and request.user.is_staff)


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    search_fields = ["name"]

    def get_serializer_class(self):
        # The public site gets categories with their courses in one call.
        if self.action in ("list", "retrieve") and self.request.query_params.get("with_courses"):
            return CategoryWithCoursesSerializer
        return CategorySerializer


class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.select_related("category")
    search_fields = ["name", "code", "short_description", "category__name"]

    def get_queryset(self):
        qs = super().get_queryset()
        if not is_admin(self.request):
            qs = qs.filter(is_active=True)
        category = self.request.query_params.get("category")
        if category:
            qs = qs.filter(category__slug=category)
        return qs

    def get_serializer_class(self):
        return CourseDetailSerializer if self.action == "retrieve" else CourseListSerializer

    @action(detail=False, methods=["get"], url_path=r"slug/(?P<slug>[-\w]+)")
    def by_slug(self, request, slug=None):
        course = get_object_or_404(self.get_queryset(), slug=slug)
        return Response(CourseDetailSerializer(course, context={"request": request}).data)


class SyllabusModuleViewSet(viewsets.ModelViewSet):
    queryset = SyllabusModule.objects.select_related("course")
    serializer_class = SyllabusModuleSerializer
    search_fields = ["title", "topics", "course__name"]

    def get_queryset(self):
        qs = super().get_queryset()
        course = self.request.query_params.get("course")
        return qs.filter(course_id=course) if course else qs


class VideoViewSet(viewsets.ModelViewSet):
    queryset = Video.objects.select_related("course")
    serializer_class = VideoSerializer
    search_fields = ["title", "video_url", "course__name"]
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def get_queryset(self):
        qs = super().get_queryset()
        course = self.request.query_params.get("course")
        return qs.filter(course_id=course) if course else qs

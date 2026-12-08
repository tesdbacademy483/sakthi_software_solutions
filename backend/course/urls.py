from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import CategoryViewSet, CourseViewSet, SyllabusModuleViewSet, VideoViewSet

router = DefaultRouter()
router.register("categories", CategoryViewSet, basename="category")
router.register("courses", CourseViewSet, basename="course")
router.register("modules", SyllabusModuleViewSet, basename="module")
router.register("videos", VideoViewSet, basename="video")

urlpatterns = [path("", include(router.urls))]

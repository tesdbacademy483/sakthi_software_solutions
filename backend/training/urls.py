from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import TrainingProgramViewSet

router = DefaultRouter()
router.register("programs", TrainingProgramViewSet, basename="training-program")

urlpatterns = [path("", include(router.urls))]

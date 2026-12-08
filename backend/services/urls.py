from django.urls import include, path
from rest_framework.routers import SimpleRouter

from .views import ServiceViewSet

router = SimpleRouter()
router.register("", ServiceViewSet, basename="service")

urlpatterns = [path("", include(router.urls))]

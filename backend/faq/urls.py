from django.urls import include, path
from rest_framework.routers import SimpleRouter

from .views import FAQViewSet

router = SimpleRouter()
router.register("", FAQViewSet, basename="faq")

urlpatterns = [path("", include(router.urls))]

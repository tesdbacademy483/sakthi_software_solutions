from django.urls import include, path
from rest_framework.routers import SimpleRouter

from .views import EnquiryViewSet

router = SimpleRouter()
router.register("", EnquiryViewSet, basename="enquiry")

urlpatterns = [path("", include(router.urls))]

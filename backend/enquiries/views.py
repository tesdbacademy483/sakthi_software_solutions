from rest_framework import mixins, viewsets
from rest_framework.permissions import AllowAny
from rest_framework.throttling import ScopedRateThrottle

from accounts.permissions import IsStaff

from .models import Enquiry
from .serializers import EnquirySerializer


class EnquiryViewSet(
    mixins.CreateModelMixin,
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    """Visitors can send an enquiry. Only the admin can read or manage them."""

    queryset = Enquiry.objects.all()
    serializer_class = EnquirySerializer
    throttle_scope = "enquiry"
    search_fields = ["name", "phone", "course_interest", "message"]

    def get_permissions(self):
        if self.action == "create":
            return [AllowAny()]
        return [IsStaff()]

    def get_throttles(self):
        if self.action == "create":
            return [ScopedRateThrottle()]
        return []

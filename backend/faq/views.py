from rest_framework import viewsets

from accounts.permissions import IsAdminOrReadOnly

from .models import FAQ
from .serializers import FAQSerializer


class FAQViewSet(viewsets.ModelViewSet):
    queryset = FAQ.objects.select_related("course")
    serializer_class = FAQSerializer
    permission_classes = [IsAdminOrReadOnly]
    search_fields = ["question", "answer", "topic", "course__name"]

    def get_queryset(self):
        qs = super().get_queryset()
        user = self.request.user
        if user and user.is_authenticated and user.is_staff:
            return qs
        return qs.filter(is_active=True)

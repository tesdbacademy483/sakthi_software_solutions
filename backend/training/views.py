from rest_framework import viewsets

from accounts.permissions import IsAdminOrReadOnly

from .models import TrainingProgram
from .serializers import TrainingProgramSerializer


class TrainingProgramViewSet(viewsets.ModelViewSet):
    queryset = TrainingProgram.objects.all()
    serializer_class = TrainingProgramSerializer
    permission_classes = [IsAdminOrReadOnly]
    search_fields = ["title", "description", "items"]

    def get_queryset(self):
        qs = super().get_queryset()
        user = self.request.user
        if user and user.is_authenticated and user.is_staff:
            return qs
        return qs.filter(is_active=True)

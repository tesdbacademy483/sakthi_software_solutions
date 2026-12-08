from rest_framework import serializers

from .models import TrainingProgram


class TrainingProgramSerializer(serializers.ModelSerializer):
    items_list = serializers.SerializerMethodField()

    class Meta:
        model = TrainingProgram
        fields = ["id", "title", "description", "items", "items_list", "accent_color", "is_active", "order"]

    def get_items_list(self, obj):
        return [item.strip() for item in obj.items.split(",") if item.strip()]

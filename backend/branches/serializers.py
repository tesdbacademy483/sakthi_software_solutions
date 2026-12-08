from rest_framework import serializers

from .models import Branch


class BranchSerializer(serializers.ModelSerializer):
    latitude = serializers.FloatField(min_value=-90, max_value=90)
    longitude = serializers.FloatField(min_value=-180, max_value=180)

    class Meta:
        model = Branch
        fields = ["id", "name", "address", "phone", "email", "latitude", "longitude", "is_active", "order"]

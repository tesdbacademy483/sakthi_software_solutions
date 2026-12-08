from rest_framework import serializers

from .models import Enquiry


class EnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = ["id", "name", "phone", "course_interest", "message", "is_read", "created_at"]
        read_only_fields = ["is_read", "created_at"]

    def validate_phone(self, value):
        digits = "".join(ch for ch in value if ch.isdigit())
        if len(digits) < 8:
            raise serializers.ValidationError("Enter a valid phone number.")
        return value

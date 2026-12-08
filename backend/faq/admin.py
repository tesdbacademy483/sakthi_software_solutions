from django.contrib import admin

from .models import FAQ


@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display = ("question", "topic", "is_active", "order")
    search_fields = ("question", "answer", "topic")

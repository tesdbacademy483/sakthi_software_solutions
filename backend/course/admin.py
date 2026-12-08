from django.contrib import admin

from .models import Category, Course, SyllabusModule, Video


class ModuleInline(admin.TabularInline):
    model = SyllabusModule
    extra = 1


class VideoInline(admin.TabularInline):
    model = Video
    extra = 1


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "order")


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "is_active", "order")
    list_filter = ("category", "is_active")
    search_fields = ("name",)
    inlines = [ModuleInline, VideoInline]

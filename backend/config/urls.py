from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    # Built-in Django admin lives on a non-obvious path.
    path("django-admin/", admin.site.urls),
    path("api/auth/", include("accounts.urls")),
    path("api/courses/", include("course.urls")),
    path("api/training/", include("training.urls")),
    path("api/services/", include("services.urls")),
    path("api/branches/", include("branches.urls")),
    path("api/enquiries/", include("enquiries.urls")),
    path("api/faq/", include("faq.urls")),
    path("api/blog/", include("blog.urls")),
    path("api/dashboard/", include("dashboard.urls")),
]

# Uploaded videos are served by Django in development only.
# In production serve MEDIA_ROOT with Nginx or object storage.
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

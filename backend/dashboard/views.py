from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permissions import IsStaff
from blog.models import Post
from branches.models import Branch
from course.models import Category, Course, SyllabusModule, Video
from enquiries.models import Enquiry
from faq.models import FAQ
from services.models import Service
from training.models import TrainingProgram


class StatsView(APIView):
    """Numbers for the admin dashboard tiles."""

    permission_classes = [IsStaff]

    def get(self, request):
        return Response(
            {
                "categories": Category.objects.count(),
                "courses": Course.objects.count(),
                "modules": SyllabusModule.objects.count(),
                "videos": Video.objects.count(),
                "training_programs": TrainingProgram.objects.count(),
                "services": Service.objects.count(),
                "branches": Branch.objects.count(),
                "faqs": FAQ.objects.count(),
                "posts": Post.objects.count(),
                "enquiries": Enquiry.objects.count(),
                "unread_enquiries": Enquiry.objects.filter(is_read=False).count(),
            }
        )

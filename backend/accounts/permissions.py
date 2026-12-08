from rest_framework.permissions import SAFE_METHODS, BasePermission


def _is_staff(request):
    user = request.user
    return bool(user and user.is_authenticated and user.is_staff)


class IsAdminOrReadOnly(BasePermission):
    """Anyone can read. Only staff (admin) users can change data."""

    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return _is_staff(request)


class IsStaff(BasePermission):
    """Only staff (admin) users, for reads and writes."""

    def has_permission(self, request, view):
        return _is_staff(request)

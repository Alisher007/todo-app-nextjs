from rest_framework import permissions, viewsets

from .models import Todo
from .serializers import TodoSerializer


class TodoViewSet(viewsets.ModelViewSet):
    serializer_class = TodoSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # return only current user’s todos
        return Todo.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # automatically set user = logged-in user
        serializer.save(user=self.request.user)

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import Requirement
from .serializers import RequirementSerializer


class RequirementListCreateView(
    generics.ListCreateAPIView
):

    serializer_class = RequirementSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Requirement.objects.all().order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class RequirementDetailView(
    generics.RetrieveUpdateDestroyAPIView
):

    queryset = Requirement.objects.all()

    serializer_class = RequirementSerializer

    permission_classes = [IsAuthenticated]


class ApproveRequirementView(
    generics.UpdateAPIView
):

    queryset = Requirement.objects.all()

    serializer_class = RequirementSerializer

    permission_classes = [IsAuthenticated]

    def update(self, request, *args, **kwargs):

        requirement = self.get_object()

        if requirement.listing.owner != request.user:
            return Response(
                {"error": "Only owner can approve"},
                status=status.HTTP_403_FORBIDDEN
            )

        requirement.status = "APPROVED"
        requirement.save()

        requirement.listing.is_available = False
        requirement.listing.save()

        return Response(
            {"message": "Booking approved"}
        )


class RejectRequirementView(
    generics.UpdateAPIView
):

    queryset = Requirement.objects.all()

    serializer_class = RequirementSerializer

    permission_classes = [IsAuthenticated]

    def update(self, request, *args, **kwargs):

        requirement = self.get_object()

        if requirement.listing.owner != request.user:
            return Response(
                {"error": "Only owner can reject"},
                status=status.HTTP_403_FORBIDDEN
            )

        requirement.status = "REJECTED"
        requirement.save()

        return Response(
            {"message": "Booking rejected"}
        )


class MyBookingsView(
    generics.ListAPIView
):

    serializer_class = RequirementSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Requirement.objects.filter(
            user=self.request.user
        ).order_by('-created_at')
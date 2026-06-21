from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework import serializers

from drf_spectacular.utils import extend_schema

from .models import Listing, ListingImage
from .serializers import ListingImageSerializer


class ListingImageUploadSerializer(serializers.Serializer):

    image = serializers.ImageField()


class ListingImageUploadView(APIView):

    permission_classes = [IsAuthenticated]

    parser_classes = [
        MultiPartParser,
        FormParser
    ]

    @extend_schema(
        request=ListingImageUploadSerializer,
        responses=ListingImageSerializer
    )

    def post(self, request, pk):

        try:
            listing = Listing.objects.get(pk=pk)

        except Listing.DoesNotExist:

            return Response(
                {"error": "Listing not found"},
                status=404
            )

        if listing.owner != request.user:

            return Response(
                {"error": "You do not own this listing"},
                status=403
            )

        serializer = ListingImageSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save(
                listing=listing
            )

            return Response(
                serializer.data,
                status=201
            )

        return Response(
            serializer.errors,
            status=400
        )
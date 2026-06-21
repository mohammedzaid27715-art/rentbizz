from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import (
    IsAuthenticated,
    IsAuthenticatedOrReadOnly
)

from .models import Listing, Review, Favorite
from .serializers import (
    ListingSerializer,
    ReviewSerializer,
    FavoriteSerializer
)

from apps.requirements.models import Requirement


class ListingListCreateView(generics.ListCreateAPIView):
    serializer_class = ListingSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        queryset = Listing.objects.all().order_by('-created_at')

        category = self.request.query_params.get('category')
        search = self.request.query_params.get('search')
        min_price = self.request.query_params.get('min_price')
        max_price = self.request.query_params.get('max_price')

        if category:
            queryset = queryset.filter(category=category)

        if search:
            queryset = queryset.filter(title__icontains=search)

        if min_price:
            queryset = queryset.filter(price_per_day__gte=min_price)

        if max_price:
            queryset = queryset.filter(price_per_day__lte=max_price)

        return queryset

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class ListingDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Listing.objects.all()
    serializer_class = ListingSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


class OwnerDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({
            "total_listings": Listing.objects.filter(owner=request.user).count(),
            "total_requests": Requirement.objects.filter(listing__owner=request.user).count(),
            "approved_bookings": Requirement.objects.filter(
                listing__owner=request.user,
                status='APPROVED'
            ).count(),
            "rejected_bookings": Requirement.objects.filter(
                listing__owner=request.user,
                status='REJECTED'
            ).count(),
            "pending_bookings": Requirement.objects.filter(
                listing__owner=request.user,
                status='PENDING'
            ).count()
        })


class ReviewCreateView(generics.CreateAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        listing = Listing.objects.get(id=self.kwargs['listing_id'])
        serializer.save(user=self.request.user, listing=listing)


class FavoriteCreateView(generics.CreateAPIView):
    serializer_class = FavoriteSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        listing = Listing.objects.get(id=self.kwargs['listing_id'])
        serializer.save(user=self.request.user, listing=listing)


class FavoriteListView(generics.ListAPIView):
    serializer_class = FavoriteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Favorite.objects.filter(user=self.request.user)
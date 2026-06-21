from rest_framework import serializers
from .models import (
    Listing,
    ListingImage,
    Review,
    Favorite
)


class ListingImageSerializer(serializers.ModelSerializer):

    class Meta:
        model = ListingImage
        fields = ['id', 'image', 'uploaded_at']


class ReviewSerializer(serializers.ModelSerializer):

    user = serializers.ReadOnlyField(
        source='user.username'
    )

    class Meta:
        model = Review
        fields = [
            'id',
            'user',
            'rating',
            'comment',
            'created_at'
        ]


class FavoriteSerializer(serializers.ModelSerializer):

    class Meta:
        model = Favorite
        fields = [
            'id',
            'listing',
            'created_at'
        ]


class ListingSerializer(serializers.ModelSerializer):

    owner = serializers.ReadOnlyField(
        source='owner.username'
    )

    images = ListingImageSerializer(
        many=True,
        read_only=True
    )

    reviews = ReviewSerializer(
        many=True,
        read_only=True
    )

    average_rating = serializers.SerializerMethodField()

    def get_average_rating(self, obj):

        reviews = obj.reviews.all()

        if not reviews.exists():
            return 0

        total = sum(
            review.rating
            for review in reviews
        )

        return round(
            total / reviews.count(),
            1
        )

    class Meta:
        model = Listing

        fields = [
            'id',
            'owner',
            'title',
            'description',
            'image',
            'category',
            'price_per_day',
            'latitude',
            'longitude',
            'address',
            'is_available',
            'created_at',
            'average_rating',
            'images',
            'reviews',
        ]
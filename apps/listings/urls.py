from django.urls import path

from .views import (
    ListingListCreateView,
    ListingDetailView,
    OwnerDashboardView,
    ReviewCreateView,
    FavoriteCreateView,
    FavoriteListView
)

urlpatterns = [

    path(
        '',
        ListingListCreateView.as_view(),
        name='listing-list-create'
    ),

    path(
        '<int:pk>/',
        ListingDetailView.as_view(),
        name='listing-detail'
    ),

    path(
        'dashboard/',
        OwnerDashboardView.as_view(),
        name='owner-dashboard'
    ),

    path(
        '<int:listing_id>/review/',
        ReviewCreateView.as_view(),
        name='create-review'
    ),

    path(
        '<int:listing_id>/favorite/',
        FavoriteCreateView.as_view(),
        name='create-favorite'
    ),

    path(
        'favorites/',
        FavoriteListView.as_view(),
        name='favorite-list'
    ),
]
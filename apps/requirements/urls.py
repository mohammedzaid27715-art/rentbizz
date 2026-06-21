from django.urls import path

from .views import (
    RequirementListCreateView,
    RequirementDetailView,
    ApproveRequirementView,
    RejectRequirementView,
    MyBookingsView
)

urlpatterns = [

    path(
        '',
        RequirementListCreateView.as_view(),
        name='requirement-list-create'
    ),

    path(
        '<int:pk>/',
        RequirementDetailView.as_view(),
        name='requirement-detail'
    ),

    path(
        '<int:pk>/approve/',
        ApproveRequirementView.as_view(),
        name='approve-requirement'
    ),

    path(
        '<int:pk>/reject/',
        RejectRequirementView.as_view(),
        name='reject-requirement'
    ),

    path(
        'my-bookings/',
        MyBookingsView.as_view(),
        name='my-bookings'
    ),
]
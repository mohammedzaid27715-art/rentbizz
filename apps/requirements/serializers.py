from rest_framework import serializers
from .models import Requirement


class RequirementSerializer(serializers.ModelSerializer):

    class Meta:
        model = Requirement
        fields = '__all__'
        read_only_fields = ['user', 'status']

    def validate(self, data):

        listing = data['listing']
        start_date = data['start_date']
        end_date = data['end_date']

        if start_date >= end_date:
            raise serializers.ValidationError(
                "End date must be after start date."
            )

        conflicting_booking = Requirement.objects.filter(
            listing=listing,
            status='APPROVED',
            start_date__lt=end_date,
            end_date__gt=start_date
        ).exists()

        if conflicting_booking:
            raise serializers.ValidationError(
                "This item is already booked for the selected dates."
            )

        return data
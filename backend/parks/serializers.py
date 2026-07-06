from rest_framework import serializers
from .models import Park,Zone

class ParkSerializer(serializers.ModelSerializer):
    class Meta:
        model=Park
        fields='__all__'


class ZoneSerializer(serializers.ModelSerializer):
    park_name=serializers.CharField(source="park.name" ,read_only=True)

    class Meta:
        model=Zone
        fields=[
            "id",
            "park",
            "park_name",
            "zone_name",
            "zone_type",
            "capacity",
        ]
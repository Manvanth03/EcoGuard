from rest_framework import serializers
from .models import Species,WildlifeLog

class SpeciesSerializer(serializers.ModelSerializer):
    class Meta:
        model=Species
        fields='__all__'

class WildlifeLogSerializer(serializers.ModelSerializer):
    class Meta:
        model=WildlifeLog
        fields='__all__'
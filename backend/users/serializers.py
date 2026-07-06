from rest_framework import serializers
from .models import User

class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=[
            'username','email','password','role','assigned_park'
        ]
        extra_kwargs={
            'password':{'write_only':True}
        }

    def create(self, validated_data):
        user=User.objects.create_user(**validated_data)
        return user
    
class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=[
            'id','username','email','role','assigned_park'
        ]
        
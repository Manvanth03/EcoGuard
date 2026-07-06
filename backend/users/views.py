from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from .serializers import RegisterSerializer,UserProfileSerializer


@api_view(['POST'])
def register_user(request):
    serializer= RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(
                {"message":"User registered successfully"},
                status=status.HTTP_201_CREATED
            )
    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
        )
    

@api_view(['POST'])
def login_user(request):
    username= request.data.get('username')
    password=request.data.get('password')
    selected_role=request.data.get('role')

    
    user=authenticate(username=username,password=password)

    if user is not None:
        if user.role!=selected_role:
            return Response(
                {'error':"Invalid role selected"},
                status=status.HTTP_400_BAD_REQUEST
                )
        refresh=RefreshToken.for_user(user)

        return Response({
                "refresh":str(refresh),
                "access":str(refresh.access_token),
                'role':user.role,
                "assigned_park":user.assigned_park.id if user.assigned_park else None
            })
        
    return Response(
            {"error":"Invalid Credentials"},
            status=status.HTTP_401_UNAUTHORIZED
        )
    
@api_view(['GET'])        
@permission_classes([IsAuthenticated])
def user_profile(request):
    serializer=UserProfileSerializer(request.user)
    return Response(serializer.data)
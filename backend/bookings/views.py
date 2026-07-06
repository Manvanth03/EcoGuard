from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Sum
from .models import Booking
from .serializers import BookingSerializer
from parks.models import Zone


@api_view(['GET','POST'])
@permission_classes([IsAuthenticated])
def booking_list_create(request):

    if request.method=='GET':
        user=request.user
        
        if user.role=="visitor":
            bookings=Booking.objects.filter(visitor=user)
        elif user.role=='manager':
            bookings=Booking.objects.filter(
                park=user.assigned_park
            )
        else:
            bookings=Booking.objects.none()

        serializer=BookingSerializer(bookings,many=True)
        return Response(serializer.data)

    elif request.method=='POST':
        zone_id=request.data.get('zone')
        ticket_count=int(request.data.get("ticket_count"))

        zone=Zone.objects.get(id=zone_id)

        total_booked=Booking.objects.filter(
            zone=zone,
            status='confirmed'
        ).aggregate(
            total=Sum('ticket_count')
        )['total'] or 0

        if total_booked+ticket_count>zone.capacity:
            return Response(
                {'error':"Zone Capacity exceeded"},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        serializer=BookingSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors)
    

@api_view(['GET',"PUT",'DELETE'])
@permission_classes([IsAuthenticated])
def booking_detail(request,pk):
    booking=Booking.objects.get(id=pk)

    if request.method=='GET':
        serializer=BookingSerializer(booking)
        return Response(serializer.data)

    elif request.method=='PUT':
        serializer=BookingSerializer(booking, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors)
    
    elif request.method=='DELETE':
        booking.delete()
        return Response({
            'message':'Bokking delete successfully'
        })
from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from parks.models import Park
from bookings.models import Booking
from wildlife.models import WildlifeLog
from incidents.models import Incident


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dasboard_stats(request):
    user=request.user

    if user.role=='visitor':
        total_bookings=Booking.objects.filter(
            visitor=user
        ).count()

        return Response({
            'total_bookings':total_bookings
        })

    elif user.role=='manager':
        total_bookings=Booking.objects.filter(
            park=user.assigned_park
        ).count()

        total_incidents=Incident.objects.filter(
            zone__park=user.assigned_park
        ).count()

        total_wildlife_logs=WildlifeLog.objects.filter(
            zone__park=user.assigned_park
        ).count()

        return Response({
            "park": user.assigned_park.name,
            "total_bookings": total_bookings,
            "total_incidents": total_incidents,
            "total_wildlife_logs": total_wildlife_logs
        })
    
    elif user.role=='ranger':
        total_incidents=Incident.objects.filter(
            ranger=user
        ).count()

        total_wildlife_logs=WildlifeLog.objects.filter(
            ranger=user
        ).count()

        return Response({
            "total_incidents": total_incidents,
            "total_wildlife_logs": total_wildlife_logs
        })
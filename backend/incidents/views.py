from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated 
from rest_framework.response import Response
from .models import Incident
from .serializers import IncidentSerializer

@api_view(['GET','POST'])
@permission_classes([IsAuthenticated])
def incident_list_create(request):

    if request.method=='GET':
        
        user=request.user

        if user.role=='ranger':
            incidents = Incident.objects.filter(
                zone__park=user.assigned_park
            )
        
        elif user.role=='manager':
            incidents = Incident.objects.filter(
                zone__park=user.assigned_park
            )

        else:
            incidents=Incident.objects.all()
            
        serializer=IncidentSerializer(incidents,many=True)
        return Response(serializer.data)

    elif request.method=='POST':
        serializer=IncidentSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors)
    

@api_view(['GET','PUT','DELETE'])
@permission_classes([IsAuthenticated])
def incident_detail(request,pk):
    incident=Incident.objects.get(id=pk)

    if request.method=='GET':
        serializer=IncidentSerializer(incident)
        return Response(serializer.data)

    elif request.method=='PUT':
        serializer=IncidentSerializer(
            incident,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors)

    elif request.method=='DELETE':
        incident.delete()
        return Response({
            'message':'Incident deleted successfully'
        })
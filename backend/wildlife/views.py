from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Species, WildlifeLog
from .serializers import SpeciesSerializer, WildlifeLogSerializer

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def species_list_create(request):

    if request.method == "GET":
        species = Species.objects.all()
        serializer = SpeciesSerializer(species, many=True)
        return Response(serializer.data)

    elif request.method == "POST":
        serializer = SpeciesSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors)
    
@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def species_detail(request, pk):
    species = Species.objects.get(id=pk)

    if request.method == "GET":
        serializer = SpeciesSerializer(species)
        return Response(serializer.data)

    elif request.method == "PUT":
        serializer = SpeciesSerializer(
            species,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors)

    elif request.method == "DELETE":
        species.delete()
        return Response({
            "message": "Species deleted successfully"
        })
    
@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def wildlife_log_list_create(request):

    if request.method == "GET":
        user = request.user

        if user.role == "ranger":
            logs = WildlifeLog.objects.filter(
                    zone__park=user.assigned_park
                )

        elif user.role == "manager":
            logs = WildlifeLog.objects.filter(
                    zone__park=user.assigned_park
                )

        else:
            logs = WildlifeLog.objects.all()
        
        serializer = WildlifeLogSerializer(logs, many=True)

        return Response(serializer.data)

    elif request.method == "POST":
        serializer = WildlifeLogSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors)
    
@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def wildlife_log_detail(request, pk):
    log = WildlifeLog.objects.get(id=pk)

    if request.method == "GET":
        serializer = WildlifeLogSerializer(log)
        return Response(serializer.data)

    elif request.method == "PUT":
        serializer = WildlifeLogSerializer(
            log,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors)

    elif request.method == "DELETE":
        log.delete()
        return Response({
            "message": "Wildlife log deleted successfully"
        })
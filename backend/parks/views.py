from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Park,Zone
from .serializers import ParkSerializer, ZoneSerializer


@api_view(['GET','POST'])
def park_list_create(request):

    if request.method=='GET':
        parks=Park.objects.all()
        serializer=ParkSerializer(parks,many=True)
        return Response(serializer.data)


    elif request.method=='POST':
        serializer=ParkSerializer(data=request.data)

        print(request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        
        return Response(serializer.errors)
    

@api_view(['GET','PUT','DELETE'])
def park_detail(request,pk):

    park=Park.objects.get(id=pk)

    if request.method=='GET':
        serializer=ParkSerializer(park)
        return Response(serializer.data)

    elif request.method=='PUT':
        serializer=ParkSerializer(
            park,
            data=request.data
        )
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        
        return Response(serializer.errors)
    
    elif request.method=='DELETE':
        park.delete()
        return Response({
            'message':'Park deleted successfully'
        })


@api_view(['GET','POST'])
def zone_list_create(request):

    if request.method=='GET':
        zones=Zone.objects.all()
        serializer=ZoneSerializer(zones,many=True)
        return Response(serializer.data)

    elif request.method=='POST':
        serializer=ZoneSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        
        return Response(serializer.errors)
    

@api_view(['GET','PUT','DELETE'])
def zone_detail(request,pk):
    zone=Zone.objects.get(id=pk)

    if request.method=='GET':
        serializer=ZoneSerializer(zone)
        return Response(serializer)

    elif request.method=='PUT':
        serializer=ZoneSerializer(zone,data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors)

    elif request.method=='DELETE':
        zone.delete()
        return Response({
            'message':'Zone deleted successfully'
        })
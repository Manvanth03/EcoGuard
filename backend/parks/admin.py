from django.contrib import admin
from .models import Zone,Park

class ParkModelAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'location')

class ZoneModelAdmin(admin.ModelAdmin):
    list_display = ('id', 'zone_name', 'park', 'capacity', 'zone_type')

admin.site.register(Park,ParkModelAdmin)
admin.site.register(Zone,ZoneModelAdmin)
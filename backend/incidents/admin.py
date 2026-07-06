from django.contrib import admin
from .models import Incident

class IncidentModelAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'ranger',
        'zone',
        'incident_type',
        'priority',
        'status',
        'created_at'
    )

admin.site.register(Incident,IncidentModelAdmin)

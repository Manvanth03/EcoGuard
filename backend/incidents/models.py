from django.db import models
from users.models import User
from parks.models import Zone

class Incident(models.Model):
    INCIDENT_TYPES=(
        ('injury','Injury'),
        ('poaching','Poaching'),
        ('emergency','Emergency'),
    )

    PRIORITY_CHOICES=(
        ('low','Low'),
        ('medium','Medium'),
        ('high','High')
    )

    STATUS_CHOICES=(
        ('open','Open'),
        ('in_progress','In Progerss'),
        ('resolved','Resolved')
    )

    ranger=models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )
    zone=models.ForeignKey(
        Zone,
        on_delete=models.CASCADE
    )
    incident_type=models.CharField(
        max_length=20,choices=INCIDENT_TYPES
    )
    description=models.TextField()
    priority=models.CharField(
        max_length=20,
        choices=PRIORITY_CHOICES
    )
    status=models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='open'
    )
    created_at=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return  f"{self.incident_type} - {self.zone.zone_name}"
from django.db import models

class Park(models.Model):
    name=models.CharField(max_length=200)
    location=models.CharField(max_length=255)
    description=models.TextField()
    facilities=models.TextField()

    def __str__(self):
        return self.name
    
class Zone(models.Model):
    ZONE_TYPES=(
        ('safari','Safari'),
        ('trekking','Trekking'),
        ('restricted','Restricted')
    )

    park=models.ForeignKey(
        Park,
        on_delete=models.CASCADE,
        related_name='zones'
    )

    zone_name=models.CharField(max_length=200)
    capacity=models.IntegerField()
    zone_type=models.CharField(max_length=20,choices=ZONE_TYPES)

    def __str__(self):
        return f"{self.zone_name} - {self.park.name}"
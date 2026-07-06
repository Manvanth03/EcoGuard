from django.db import models
from users.models import User
from parks.models import Zone

class Species(models.Model):
    CATEGORY_CHOICES=(
        ('mammal','Mammal'),
        ('bird','Bird'),
        ('reptile','Reptile')
    )

    species_name=models.CharField(max_length=200)
    category=models.CharField(max_length=20,choices=CATEGORY_CHOICES)
    endangered_status=models.BooleanField(default=False)

    def __str__(self):
        return self.species_name
    

class WildlifeLog(models.Model):
    ranger=models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )
    zone=models.ForeignKey(
        Zone,
        on_delete=models.CASCADE
    )
    species = models.ForeignKey(
        Species,
        on_delete=models.CASCADE
    )
    count=models.IntegerField()
    date=models.DateField()

    def __str__(self):
        return f"{self.species.species_name} in {self.zone.zone_name}"
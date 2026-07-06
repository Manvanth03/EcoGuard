from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLE_CHOICES=(
        ('visitor','Visitor'),
        ('manager','Manager'),
        ('ranger','Ranger'),
    )

    role=models.CharField(max_length=20,choices=ROLE_CHOICES)
    assigned_park=models.ForeignKey(
        'parks.Park',
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    def __str__(self):
        return self.username
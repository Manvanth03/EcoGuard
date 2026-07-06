from django.db import models
from users.models import User
from parks.models import Park,Zone

class Booking(models.Model):
    STATUS_CHOICES=(
        ('pending','Pending'),
        ('confirmed','Confirmed'),
        ('cancelled','Cancelled')
    )

    visitor=models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='bookings'
    )

    park=models.ForeignKey(
        Park,
        on_delete=models.CASCADE
    )

    zone=models.ForeignKey(
        Zone,
        on_delete=models.CASCADE
    )
    booking_date=models.DateField()
    ticket_count=models.IntegerField()
    status=models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    def __str__(self):
        return f"{self.visitor.username} - {self.park.name}"
    

class Payment(models.Model):
    PAYMENT_STATUS=(
        ('pending','Pending'),
        ('completed','Completed')
    )

    booking=models.OneToOneField(
        Booking,
        on_delete=models.CASCADE
    )
    amount=models.DecimalField(max_digits=10,decimal_places=2)
    payment_status=models.CharField(
        max_length=20,
        choices=PAYMENT_STATUS,
        default='pending'
    )
    payment_date=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Payment for Booking {self.booking.id} "
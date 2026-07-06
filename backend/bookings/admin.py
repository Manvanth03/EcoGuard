from django.contrib import admin
from .models import Booking, Payment


class BookingModelAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'visitor',
        'park',
        'zone',
        'booking_date',
        'ticket_count',
        'status'
    )


class PaymentModelAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'booking',
        'amount',
        'payment_status'
    )

admin.site.register(Booking,BookingModelAdmin)
admin.site.register(Payment,PaymentModelAdmin)
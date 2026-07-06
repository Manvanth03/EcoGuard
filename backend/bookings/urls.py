from django.urls import path
from . import views


urlpatterns=[
    path('',views.booking_list_create),
    path('<int:pk>/',views.booking_detail),
    
]
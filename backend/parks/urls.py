from django.urls import path
from . import views



urlpatterns=[
    path('',views.park_list_create),
    path('<int:pk>/',views.park_detail),

    path('zones/',views.zone_list_create),
    path('zones/<int:pk>/',views.zone_detail),
]
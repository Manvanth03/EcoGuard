from django.urls import path
from . import views

urlpatterns=[
    path('species/', views.species_list_create),
    path('species/<int:pk>', views.species_detail),
    path('logs/',views.wildlife_log_list_create),
    path('logs/<int:pk>/',views.wildlife_log_detail),
]
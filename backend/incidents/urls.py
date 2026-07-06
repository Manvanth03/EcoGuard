from django.urls import path
from . import views

urlpatterns=[
    path('',views.incident_list_create),
    path('<int:pk>/',views.incident_detail)
]
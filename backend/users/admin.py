from django.contrib import admin
from .models import User

class UserModelAdmin(admin.ModelAdmin):
    list_display=['id','username','email','role','assigned_park']

admin.site.register(User,UserModelAdmin)
from django.db import models

# Create your models here.
class Item(models.Model):
    placeName = models.CharField(max_length = 100)
    famousFor = models.TextField()

    def __str__(self):
        return self.name

class UserLocation(models.Model):
    latitude = models.FloatField()
    longitude = models.FloatField()
    created_at = models.DateTimeField(auto_now_add = True)

    def __str__(self):
        return f"Location({self.latitude}, {self.longitude})"
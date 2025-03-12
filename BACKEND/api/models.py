from django.db import models
from django.contrib.auth.models import User

class Attraction(models.Model):
    name = models.CharField(max_length = 255)
    description = models.TextField()
    likes = models.IntegerField(default = 0)

    def __str__(self):
        return self.name

class Review(models.Model):
    attraction = models.ForeignKey(Attraction)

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
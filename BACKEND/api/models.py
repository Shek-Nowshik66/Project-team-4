from django.db import models
from django.contrib.auth.models import User

class FavouritePlace(models.Model):
    name = models.CharField(max_length = 255)
    latitude = models.FloatField()
    longitude = models.FloatField()
    descritpion = models.TextField()
    category = models.CharField(max_length = 100)
    location = models.CharField(max_length = 255)

    def __str__(self):
        return self.name

class SavedPlace(models.Model):
    name = models.CharField(max_length = 255)
    latitude = models.FloatField()
    longitude = models.FloatField()
    descritpion = models.TextField()
    category = models.CharField(max_length = 100)
    location = models.CharField(max_length = 255)

    def __str__(self):
        return self.name

class Attraction(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField()
    likes = models.IntegerField(default=0)
    dislikes = models.IntegerField(default=0)

    def __str__(self):
        return self.name

class UserAttractionInteraction(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    attraction = models.ForeignKey(Attraction, on_delete=models.CASCADE)
    liked = models.BooleanField(default=False)
    disliked = models.BooleanField(default=False)

    class Meta:
        unique_together = ('user', 'attraction')
    
    def __str__(self):
        return f"{self.user.username} interaction with {self.attraction.name}"

class Review(models.Model):
    attraction = models.ForeignKey(Attraction, related_name='reviews', on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'Review by {self.user.username} on {self.attraction.name}'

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
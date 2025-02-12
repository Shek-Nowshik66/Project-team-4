from django.db import models

# Create your models here.
class Item(models.Model):
    placeName = models.CharField(max_length = 100)
    famousFor = models.TextField()

    def __str__(self):
        return self.name
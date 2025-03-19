from rest_framework import serializers
from .models import Item, Attraction, Review, UserAttractionInteraction
from .models import UserLocation, FavouritePlace, SavedPlace
from django.contrib.auth import get_user_model

class FavouritePlaceSerializer(serializers.ModelSerializer):
    class Meta:
        model = FavouritePlace
        fields = ['id', 'name', 'latitude', 'longitude', 'description', 'category', 'location']

class SavedPlaceSerializer(serializers.ModelSerializer):
    class Meta:
        model = SavedPlace
        fields = ['id', 'name', 'latitude', 'longitude', 'description', 'category', 'location']

class AttractionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Attraction
        fields = ['id', 'name', 'description', 'likes', 'dislikes']

class UserAttractionInteractionSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserAttractionInteraction
        fields = ['user', 'attraction', 'liked', 'disliked']

class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ['id', 'attraction', 'user', 'comment', 'created_at']

class ItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = Item
        fields = '__all__'

User = get_user_model()

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'password')
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        user = User(**validated_data)
        user.set_password(validated_data['password'])
        user.save()
        return user

class UserLocationSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserLocation
        fields = ['latitude', 'longitude']
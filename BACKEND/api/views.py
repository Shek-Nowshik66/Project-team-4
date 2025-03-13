import json
from rest_framework import status, viewsets
from rest_framework.decorators import api_view
from django.http import JsonResponse
from rest_framework.views import APIView
from rest_framework import generics
from rest_framework.authtoken.models import Token
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.contrib.auth import authenticate
from .serializers import UserSerializer, User, AttractionSerializer, ReviewSerializer
from .serializers import UserLocationSerializer, FavouritePlaceSerializer
from .models import Attraction, Review, UserAttractionInteraction, FavouritePlace
import os , cloudinary.api
import cloudinary.uploader
from .models import PlaceImage
from .serializers import PlaceImageSerializer

class FavouritePlaceListCreate(generics.ListCreateAPIView):
    queryset = FavouritePlace.objects.all()
    serializer_class = FavouritePlaceSerializer

class AttractionViewSet(viewsets.ModelViewSet):
    queryset = Attraction.objects.all()
    serializer_class = AttractionSerializer

    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        user = request.user
        interaction, created = UserAttractionInteraction.objects.get_or_create(
            user=user,
            attraction=instance
        )
        action = request.data.get('action')
        if action == 'like':
            if interaction.disliked:
                instance.dislikes -= 1
                interaction.disliked = False
            if not interaction.liked:
                instance.likes += 1
                interaction.liked = True
        elif action == 'dislike':
            if interaction.liked:
                instance.likes -= 1
                interaction.liked = False
            if not interaction.disliked:
                instance.dislikes += 1
                interaction.disliked = True
        instance.save()
        interaction.save()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer

    def perform_create(self, serializer):
        serializer.save(user = self.request.user)

class JSONDataView(APIView):
    def get(self, request):
        with open('api/tourism-places.json') as json_file:
            data = json.load(json_file)
        return JsonResponse(data, safe = False)

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

class LoginView(generics.GenericAPIView):
    permission_classes = [AllowAny]
    
    def post(self, request, *args, **kwargs):
        print(request.data)
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(username = username, password = password)
        if user is not None:
            token, created = Token.objects.get_or_create(user = user)
            return Response({'token' : token.key})
        return Response({'error' : 'Invalid Credentials'}, status = 400)

@api_view(["GET"])
def get_all_images(request):
    images = PlaceImage.objects.all()
    serializer = PlaceImageSerializer(images, many=True)
    return Response(serializer.data)

@api_view(['POST'])
def save_location(request):
    serializer = UserLocationSerializer(data = request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status = status.HTTP_201_CREATED)
    else:
        print(serializer.errors)
        return Response(serializer.errors, status = status.HTTP_400_BAD_REQUEST)

@api_view(["POST"])
def upload_all_images(request):
    folder_path = "D:/public"  # Change this to your actual public folder path

    if not os.path.exists(folder_path):
        return Response({"error": "Folder not found"}, status=400)

    uploaded_images = []

    # Function to recursively find and upload images
    def upload_images_from_folder(folder):
        for item in os.listdir(folder):
            item_path = os.path.join(folder, item)
            if os.path.isdir(item_path):
                # If it's a directory, recurse into it
                upload_images_from_folder(item_path)
            elif item.endswith((".png", ".jpg", ".jpeg", '.webp')):
                place_name = os.path.splitext(item)[0]  # Extract place name
                try:
                    # Upload to Cloudinary
                    response = cloudinary.uploader.upload(item_path)
                    
                    # Save in database
                    place_image, created = PlaceImage.objects.get_or_create(
                        place_name=place_name,
                        defaults={"image_url": response["secure_url"]}
                    )

                    uploaded_images.append(place_image)
                    print(uploaded_images)
                except Exception as e:
                    return Response({"error": str(e)}, status=500)

    # Start the upload process
    upload_images_from_folder(folder_path)

    return Response({"message": "Images uploaded successfully!", "uploaded_images": [img.place_name for img in uploaded_images]})
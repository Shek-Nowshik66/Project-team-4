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
    image_data = []

    for image in images:
        # Construct the Cloudinary URL if needed
        # Assuming image.image_url already contains the Cloudinary URL
        image_data.append({
            'place_name': image.place_name,
            'image_url': image.image_url  # This should already be the Cloudinary URL
        })

    return Response(image_data)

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
def upload_images(request):
    public_folder = 'D:/public/'  # Update with your public folder path
    uploaded_images = []
    errors = []

    for root, dirs, files in os.walk(public_folder):
        for file in files:
            if file.endswith(('.png', '.jpg', '.jpeg', '.webp')):  # Supported formats
                file_path = os.path.join(root, file)
                try:
                    # Upload the image to Cloudinary
                    response = cloudinary.uploader.upload(file_path)
                    uploaded_images.append(response['public_id'])
                except Exception as e:
                    errors.append(f"Error uploading {file}: {str(e)}")

    return JsonResponse({
        'uploaded_images': uploaded_images,
        'errors': errors,
        'total_uploaded': len(uploaded_images),
        'total_errors': len(errors)
    })
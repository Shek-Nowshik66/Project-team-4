from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import JSONDataView , save_location, ReviewViewSet
from .views import RegisterView , LoginView, AttractionViewSet, FavouritePlaceListCreate
from .views import upload_all_images, get_all_images

router = DefaultRouter()
router.register(r'attractions', AttractionViewSet)
router.register(r'reviews', ReviewViewSet)

urlpatterns = [
    path('locations/', JSONDataView.as_view(), name = 'JSON-data'),
    path('register/', RegisterView.as_view(), name = 'register'),
    path('login/', LoginView.as_view(), name = 'login'),
    path('favorite-places/', FavouritePlaceListCreate.as_view(), name='favorite-place-list-create'),
    path('save-location/', save_location, name = 'save_location'),
    path('', include(router.urls)),
    path("upload-all/", upload_all_images, name="upload_all_images"),
    path("images/", get_all_images, name="get_all_images"),
]

from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import JSONDataView , save_location, ReviewViewSet, SavedPlaceListCreate
from .views import RegisterView , LoginView, FavouritePlaceListCreate, AttractionListCreateView, AttractionDetailView
from .views import upload_images, get_all_images, get_like_count, set_like_count

router = DefaultRouter()
router.register(r'reviews', ReviewViewSet)

urlpatterns = [
    path('locations/', JSONDataView.as_view(), name = 'JSON-data'),
    path('register/', RegisterView.as_view(), name = 'register'),
    path('login/', LoginView.as_view(), name = 'login'),
    path('favorite-places/', FavouritePlaceListCreate.as_view(), name='favorite-place-list-create'),
    path('saved-places/', SavedPlaceListCreate.as_view(), name='Saved-place-list-create'),
    path('save-location/', save_location, name = 'save_location'),
    path('attractions/', AttractionListCreateView.as_view(), name='attraction-list-create'),
    path('attractions/<int:pk>/', AttractionDetailView.as_view(), name='attraction-detail'),
    path('attractions/<int:attraction_id>/like-count/', get_like_count, name='get_like_count'),
    path('attractions/<int:attraction_id>/set-like/', set_like_count, name='set_like_count'),
    path('', include(router.urls)),
    path("upload-all/", upload_images, name="upload_all_images"),
    path("images/", get_all_images, name="get_all_images"),
]

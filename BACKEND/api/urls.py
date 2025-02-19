from django.urls import path
from .views import JSONDataView
from .views import RegisterView , LoginView

urlpatterns = [
    path('locations/', JSONDataView.as_view(), name = 'JSON-data'),
    path('register/', RegisterView.as_view(), name = 'register'),
    path('login/', LoginView.as_view(), name = 'login'),
]

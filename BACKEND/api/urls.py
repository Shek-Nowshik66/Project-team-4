# api/urls.py

from django.urls import path
from .views import JSONDataView

urlpatterns = [
    path('locations/', JSONDataView.as_view(), name='JSON-data'),
]

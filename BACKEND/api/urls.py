# api/urls.py

from django.urls import path
from .views import CSVDataView

urlpatterns = [
    path('locations/', CSVDataView.as_view(), name='csv-data'),
]
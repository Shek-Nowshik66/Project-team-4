# api/views.py

import csv
import os
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

class CSVDataView(APIView):
    def get(self, request):
        csv_file_path = os.path.join(os.path.dirname(__file__), 'tourism_places.csv')  # Update with your CSV file name
        data = []

        try:
            with open(csv_file_path, mode='r') as file:
                reader = csv.DictReader(file)
                for row in reader:
                    data.append(row)
            return Response(data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
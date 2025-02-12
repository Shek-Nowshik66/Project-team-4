import json
from django.http import JsonResponse
from rest_framework.views import APIView

class JSONDataView(APIView):
    def get(self, request):
        with open('api/tourism-places.json') as json_file:
            data = json.load(json_file)
        return JsonResponse(data, safe = False)
from django.urls import path
from .views import BücherAPIView

urlpatterns = [
    path('books/',BücherAPIView.as_view() ),

]
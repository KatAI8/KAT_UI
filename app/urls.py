from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('product/<int:product_id>/', views.product_detail, name='product_detail'),
    path('favorites/', views.favorites, name='favorites'),
    path('cart/', views.cart, name='cart'),
]

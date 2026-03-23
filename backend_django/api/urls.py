from django.urls import path
from . import views

urlpatterns = [
    path('login/', views.login),

    path('add/', views.add_internship),
    path('view/', views.view_internships),

    path('apply/', views.apply_internship),
    path('applications/', views.view_applications),
    path('update-status/', views.update_status),
]
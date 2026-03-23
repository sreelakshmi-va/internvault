
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth import authenticate
from .models import Internship, Application


# 🔐 LOGIN
@api_view(['POST'])
def login(request):
    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(username=username, password=password)

    if user is not None:
        role = "admin" if user.is_superuser else "user"
        return Response({"status": "success", "role": role})

    return Response({"status": "fail"})


# ➕ ADD INTERNSHIP
@api_view(['POST'])
def add_internship(request):
    Internship.objects.create(
        title=request.data.get("title"),
        company=request.data.get("company"),
        location=request.data.get("location")
    )

    return Response({"message": "Internship added"})


# 📋 VIEW INTERNSHIPS
@api_view(['GET'])
def view_internships(request):
    data = Internship.objects.all().values()
    return Response(data)


# 📥 APPLY INTERNSHIP
@api_view(['POST'])
def apply_internship(request):
    Application.objects.create(
        student_name=request.data.get("student_name"),
        title=request.data.get("title"),
        company=request.data.get("company"),
        location=request.data.get("location"),
        status="Pending"
    )

    return Response({"message": "Applied successfully"})


# 📊 VIEW APPLICATIONS (ADMIN)
@api_view(['GET'])
def view_applications(request):
    data = Application.objects.all().values()
    return Response(data)


# 🔄 UPDATE STATUS
@api_view(['POST'])
def update_status(request):
    app = Application.objects.get(id=request.data.get("id"))
    app.status = request.data.get("status")
    app.save()

    return Response({"message": "Updated"})
from django.db import models

# 📋 Internship Model
class Internship(models.Model):
    title = models.CharField(max_length=100)
    company = models.CharField(max_length=100)
    location = models.CharField(max_length=100)

    def __str__(self):
        return self.title


# 📊 Application Model
class Application(models.Model):
    student_name = models.CharField(max_length=100)
    title = models.CharField(max_length=100)
    company = models.CharField(max_length=100)
    location = models.CharField(max_length=100)

    status = models.CharField(
        max_length=20,
        default="Pending"
    )

    def __str__(self):
        return self.student_name + " - " + self.title
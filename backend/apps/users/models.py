from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    """Default user model for the fleet platform."""

    class Meta:
        app_label = 'users'

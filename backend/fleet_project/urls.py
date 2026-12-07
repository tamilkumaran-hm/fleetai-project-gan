from django.contrib import admin
from django.urls import path, include
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView, SpectacularRedocView

urlpatterns = [
    # Admin
    path('admin/', admin.site.urls),

    # API v1
    path('api/v1/auth/',        include('apps.users.urls')),
    path('api/v1/vehicles/',    include('apps.vehicles.urls')),
    path('api/v1/drivers/',     include('apps.drivers.urls')),
    path('api/v1/routes/',      include('apps.routes.urls')),
    path('api/v1/maintenance/', include('apps.maintenance.urls')),
    path('api/v1/alerts/',      include('apps.alerts.urls')),
    path('api/v1/reports/',     include('apps.reports.urls')),

    # API Docs
    path('api/schema/',        SpectacularAPIView.as_view(),        name='schema'),
    path('api/docs/',          SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    path('api/redoc/',         SpectacularRedocView.as_view(url_name='schema'),   name='redoc'),
]

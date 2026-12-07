from django.contrib import admin
from django.urls import path
from games.api import api
from games.auth_views import steam_login, steam_return, steam_logout

urlpatterns = [
    path("admin/", admin.site.urls),
    # Rotas de Autenticação Steam
    path("api/auth/steam", steam_login, name="steam_login"),
    path("api/auth/steam/return", steam_return, name="steam_return"),
    path("api/auth/logout", steam_logout, name="steam_logout"),
    # API Django Ninja
    path("api/", api.urls),
]

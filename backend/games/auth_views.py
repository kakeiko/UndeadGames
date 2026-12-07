import os
import urllib.parse
import httpx
from asgiref.sync import sync_to_async
from django.shortcuts import redirect
from django.http import HttpResponse, JsonResponse
from .models import User, Medalha

INITIAL_BADGES = [
    {"icon": "🧟", "objetivo": "Primeiro comeback", "conquistada": True, "adjetivo": "Backlog"},
    {"icon": "🔥", "objetivo": "3 metas seguidas", "conquistada": True, "adjetivo": "Backlog"},
    {"icon": "⚔️", "objetivo": "Caçador de backlog", "conquistada": False, "adjetivo": "Backlog"},
    {"icon": "👑", "objetivo": "100 pontos", "conquistada": False, "adjetivo": "Backlog"},
    {"icon": "💀", "objetivo": "Lendário", "conquistada": False, "adjetivo": "Backlog"},
    {"icon": "🏆", "objetivo": "Caçador de Platina", "conquistada": False, "adjetivo": "Platina"},
    {"icon": "💎", "objetivo": "Mestre das Platinas", "conquistada": False, "adjetivo": "Platina"},
    {"icon": "⚜️", "objetivo": "Lenda Suprema", "conquistada": False, "adjetivo": "Platina"},
]

def steam_login(request):
    """Redireciona o usuário para o formulário de login seguro da Steam (OpenID 2.0)."""
    frontend_url = os.getenv("FRONTEND_URL", "http://localhost:3000")
    backend_url = request.build_absolute_uri("/api/auth/steam/return")

    params = {
        "openid.ns": "http://specs.openid.net/auth/2.0",
        "openid.mode": "checkid_setup",
        "openid.return_to": backend_url,
        "openid.realm": request.build_absolute_uri("/"),
        "openid.identity": "http://specs.openid.net/auth/2.0/identifier_select",
        "openid.claimed_id": "http://specs.openid.net/auth/2.0/identifier_select",
    }
    steam_url = f"https://steamcommunity.com/openid/login?{urllib.parse.urlencode(params)}"
    return redirect(steam_url)

@sync_to_async
def _get_or_create_user_with_badges(steam_id: str):
    user, created = User.objects.get_or_create(
        steam_id=steam_id,
        defaults={"id": f"usr_{steam_id}", "points": 0}
    )
    if created:
        for idx, b in enumerate(INITIAL_BADGES):
            Medalha.objects.create(
                id=f"med_{steam_id}_{idx}",
                icon=b["icon"],
                objetivo=b["objetivo"],
                conquistada=b["conquistada"],
                adjetivo=b["adjetivo"],
                dono_steam_id=user,
            )
    return user

async def steam_return(request):
    """Valida a autenticação na Steam, cadastra o usuário e redireciona para o frontend."""
    frontend_url = os.getenv("FRONTEND_URL", "http://localhost:3000")
    params = dict(request.GET.items())

    claimed_id = params.get("openid.claimed_id")
    if not claimed_id:
        return redirect(f"{frontend_url}/?error=no_claimed_id")

    # Parâmetros de validação na Steam
    validate_params = params.copy()
    validate_params["openid.mode"] = "check_authentication"

    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
    async with httpx.AsyncClient(headers=headers) as client:
        resp = await client.post("https://steamcommunity.com/openid/login", data=validate_params)
        body = resp.text

    if "is_valid:true" not in body:
        return redirect(f"{frontend_url}/?error=invalid_steam_login")

    # Extrai o SteamID64 do final do claimed_id
    steam_id = claimed_id.split("/")[-1]

    # Busca ou cria o usuário de forma segura e assíncrona
    await _get_or_create_user_with_badges(steam_id)

    # Redireciona para o frontend passando o steam_id na URL e salvando cookie
    response = redirect(f"{frontend_url}/?steam_id={steam_id}")
    response.set_cookie(
        "steamid",
        steam_id,
        max_age=60 * 60 * 24 * 30,  # 30 dias
        httponly=False,  # Permite que o SPA leia o estado de login
        samesite="Lax",
    )
    return response

def steam_logout(request):
    """Limpa os cookies de sessão da Steam."""
    frontend_url = os.getenv("FRONTEND_URL", "http://localhost:3000")
    response = redirect(f"{frontend_url}/")
    response.delete_cookie("steamid")
    return response


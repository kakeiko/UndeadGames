from typing import List, Optional, Any, Dict
from ninja import NinjaAPI, Schema
from django.shortcuts import get_object_or_404
from .models import User, Meta, Platinas, Medalha, GuiasPlatinas
from .steam_service import servico_steam
from .servico_progresso import servico_progresso

api = NinjaAPI(
    title="Steam Undead Game API",
    version="1.0.0",
    description="API de acompanhamento de conquistas Steam, metas e guias de platinas.",
)

# --- Schemas ---
class UserOut(Schema):
    id: str
    steam_id: str
    points: int
    persona_name: Optional[str] = None
    avatar: Optional[str] = None

class PlatinaOut(Schema):
    id: str
    jogo: str
    trofeu_inicial: int
    trofeu_final: int
    trofeu_atual: int
    points: int
    concluido: bool
    dono_steam_id: str

class MetaOut(Schema):
    id: str
    jogo: str
    objetivo: str
    points: int
    concluido: bool
    dono_steam_id: str

class MedalhaOut(Schema):
    id: str
    icon: str
    objetivo: str
    conquistada: bool
    adjetivo: str
    dono_steam_id: str

class GuiaCreate(Schema):
    jogo: str
    conquista_api_name: Optional[str] = None
    conquista_nome: Optional[str] = None
    titulo: str
    descricao: str
    texto: str
    link: str
    dono_steam_id: str

class GuiaOut(Schema):
    id: str
    jogo: str
    conquista_api_name: Optional[str] = None
    conquista_nome: Optional[str] = None
    titulo: str
    descricao: str
    texto: str
    link: str
    aprovado: bool
    dono_steam_id: str


# --- Endpoints Básicos & Usuário ---
@api.get("/health", tags=["Status"])
def health_check(request):
    return {"status": "ok", "backend": "Django + Django Ninja"}

@api.get("/users/{steam_id}", response=UserOut, tags=["Usuários"])
async def get_user_profile(request, steam_id: str):
    user, _ = await User.objects.aget_or_create(
        steam_id=steam_id,
        defaults={"id": f"usr_{steam_id}", "points": 0}
    )
    summary = await servico_steam.obter_resumo_jogador(id_steam=steam_id)
    return {
        "id": user.id,
        "steam_id": user.steam_id,
        "points": user.points,
        "persona_name": summary.get("personaname") if summary else None,
        "avatar": summary.get("avatarfull") if summary else None,
    }


# --- Endpoints Steam Diretos ---
# Faixas de tempo jogado, em minutos (mesmas regras da versão Next.js)
FAIXAS_HORA = {
    "menos8h": (0, 60 * 8),
    "mais8h": (60 * 8, float("inf")),
}


@api.get("/steam/games", tags=["Steam"])
async def get_steam_games(
    request,
    steam_id: str,
    appid: Optional[int] = None,
    faixa_hora: Optional[str] = None,
    platinado: Optional[bool] = None,
    limit: Optional[int] = None,
):
    """Todos os jogos da conta com progresso de conquistas. Filtros opcionais."""
    games = await servico_progresso.obter_jogos_com_progresso(id_steam=steam_id, limite=limit)
    faixa = FAIXAS_HORA.get(faixa_hora) if faixa_hora else None

    filtered = []
    for g in games:
        if appid is not None and g["appid"] != appid:
            continue
        if faixa and not (faixa[0] <= g["playtime_forever"] < faixa[1]):
            continue
        if platinado is not None and g["platinado"] != platinado:
            continue
        filtered.append(g)

    return filtered

@api.get("/steam/achievements/{appid}", tags=["Steam"])
async def get_game_achievements(request, steam_id: str, appid: int):
    return await servico_steam.obter_conquistas_do_jogo(id_steam=steam_id, id_jogo=appid)


# --- Endpoints de Platinas & Metas ---
@api.get("/platinas", response=List[PlatinaOut], tags=["Platinas"])
def list_platinas(request, steam_id: Optional[str] = None):
    qs = Platinas.objects.all()
    if steam_id:
        qs = qs.filter(dono_steam_id__steam_id=steam_id)
    return [
        {
            "id": p.id,
            "jogo": p.jogo,
            "trofeu_inicial": p.trofeu_inicial,
            "trofeu_final": p.trofeu_final,
            "trofeu_atual": p.trofeu_atual,
            "points": p.points,
            "concluido": p.concluido,
            "dono_steam_id": p.dono_steam_id.steam_id,
        }
        for p in qs
    ]

@api.get("/metas", response=List[MetaOut], tags=["Metas"])
def list_metas(request, steam_id: Optional[str] = None):
    qs = Meta.objects.all()
    if steam_id:
        qs = qs.filter(dono_steam_id__steam_id=steam_id)
    return [
        {
            "id": m.id,
            "jogo": m.jogo,
            "objetivo": m.objetivo,
            "points": m.points,
            "concluido": m.concluido,
            "dono_steam_id": m.dono_steam_id.steam_id,
        }
        for m in qs
    ]

@api.get("/medalhas", response=List[MedalhaOut], tags=["Medalhas"])
def list_medalhas(request, steam_id: Optional[str] = None):
    qs = Medalha.objects.all()
    if steam_id:
        qs = qs.filter(dono_steam_id__steam_id=steam_id)
    return [
        {
            "id": m.id,
            "icon": m.icon,
            "objetivo": m.objetivo,
            "conquistada": m.conquistada,
            "adjetivo": m.adjetivo,
            "dono_steam_id": m.dono_steam_id.steam_id,
        }
        for m in qs
    ]

@api.get("/guias", response=List[GuiaOut], tags=["Guias"])
def list_guias(request, jogo: Optional[str] = None):
    qs = GuiasPlatinas.objects.filter(aprovado=True)
    if jogo:
        qs = qs.filter(jogo__icontains=jogo)
    return [
        {
            "id": g.id,
            "jogo": g.jogo,
            "conquista_api_name": g.conquista_api_name,
            "conquista_nome": g.conquista_nome,
            "titulo": g.titulo,
            "descricao": g.descricao,
            "texto": g.texto,
            "link": g.link,
            "aprovado": g.aprovado,
            "dono_steam_id": g.dono_steam_id.steam_id,
        }
        for g in qs
    ]

@api.post("/guias", response=GuiaOut, tags=["Guias"])
def create_guia(request, data: GuiaCreate):
    user = get_object_or_404(User, steam_id=data.dono_steam_id)
    import uuid
    guia = GuiasPlatinas.objects.create(
        id=f"guia_{uuid.uuid4().hex[:12]}",
        jogo=data.jogo,
        conquista_api_name=data.conquista_api_name,
        conquista_nome=data.conquista_nome,
        titulo=data.titulo,
        descricao=data.descricao,
        texto=data.texto,
        link=data.link,
        aprovado=False,  # Fica pendente de moderação no Django Admin
        dono_steam_id=user,
    )
    return {
        "id": guia.id,
        "jogo": guia.jogo,
        "conquista_api_name": guia.conquista_api_name,
        "conquista_nome": guia.conquista_nome,
        "titulo": guia.titulo,
        "descricao": guia.descricao,
        "texto": guia.texto,
        "link": guia.link,
        "aprovado": guia.aprovado,
        "dono_steam_id": guia.dono_steam_id.steam_id,
    }

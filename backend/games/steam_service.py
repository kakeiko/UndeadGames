import os
import httpx
from typing import List, Dict, Any, Optional

URL_API_STEAM = "https://api.steampowered.com"


class ServicoSteam:
    """Classe responsável exclusivamente por interagir com os endpoints HTTP da API da Steam."""

    def __init__(self, chave_api: Optional[str] = None):
        self.chave_api = chave_api or os.getenv("STEAM_API_KEY", "")

    async def obter_resumo_jogador(self, id_steam: str) -> Optional[Dict[str, Any]]:
        """Retorna avatar, nome de perfil e status geral do jogador na Steam."""
        if not self.chave_api or not id_steam:
            return None

        url = f"{URL_API_STEAM}/ISteamUser/GetPlayerSummaries/v2/"
        parametros = {"key": self.chave_api, "steamids": id_steam}

        async with httpx.AsyncClient() as cliente_http:
            resposta = await cliente_http.get(url, params=parametros, timeout=10.0)
            if resposta.status_code == 200:
                jogadores = resposta.json().get("response", {}).get("players", [])
                return jogadores[0] if jogadores else None
        return None

    async def obter_jogos_do_jogador(self, id_steam: str) -> List[Dict[str, Any]]:
        """Retorna a lista de jogos adquiridos pelo jogador na Steam."""
        if not self.chave_api or not id_steam:
            return []

        url = f"{URL_API_STEAM}/IPlayerService/GetOwnedGames/v1/"
        parametros = {
            "key": self.chave_api,
            "steamid": id_steam,
            "include_appinfo": 1,
            "include_played_free_games": 1,
        }

        async with httpx.AsyncClient() as cliente_http:
            resposta = await cliente_http.get(url, params=parametros, timeout=15.0)
            if resposta.status_code == 200:
                return resposta.json().get("response", {}).get("games", [])
        return []

    async def obter_conquistas_do_jogo(self, id_steam: str, id_jogo: int) -> Dict[str, Any]:
        """Retorna a lista e o total de conquistas de um jogo específico para o jogador."""
        if not self.chave_api or not id_steam:
            return {"achieved": 0, "total": 0, "achievements": []}

        url = f"{URL_API_STEAM}/ISteamUserStats/GetPlayerAchievements/v1/"
        parametros = {"key": self.chave_api, "steamid": id_steam, "appid": id_jogo}

        try:
            async with httpx.AsyncClient() as cliente_http:
                resposta = await cliente_http.get(url, params=parametros, timeout=10.0)
                if resposta.status_code == 200:
                    dados = resposta.json()
                    lista_conquistas = dados.get("playerstats", {}).get("achievements", [])
                    total_conquistadas = sum(
                        1 for conquista in lista_conquistas if conquista.get("achieved") == 1
                    )
                    return {
                        "achieved": total_conquistadas,
                        "total": len(lista_conquistas),
                        "achievements": lista_conquistas,
                    }
        except Exception:
            pass

        return {"achieved": 0, "total": 0, "achievements": []}


# Instância padrão para uso na aplicação
servico_steam = ServicoSteam()

# Alias para compatibilidade transitória
steam_service = servico_steam
SteamService = ServicoSteam

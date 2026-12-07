import asyncio
from typing import List, Dict, Any, Optional
from .steam_service import servico_steam, ServicoSteam

# Quantas consultas de conquistas podem ir para a Steam ao mesmo tempo.
# Bibliotecas grandes têm centenas de jogos; sem esse limite a Steam começa a recusar.
LIMITE_CONSULTAS_SIMULTANEAS = 10


class ServicoProgresso:
    """Classe responsável pelas regras de negócio de progresso, troféus e platinas dos jogos."""

    def __init__(self, cliente_steam: Optional[ServicoSteam] = None):
        self.cliente_steam = cliente_steam or servico_steam

    async def _calcular_com_limite(
        self, semaforo: asyncio.Semaphore, id_steam: str, jogo: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Espera uma vaga no semáforo antes de consultar a Steam."""
        async with semaforo:
            return await self._calcular_progresso_jogo(id_steam, jogo)

    async def _calcular_progresso_jogo(self, id_steam: str, jogo: Dict[str, Any]) -> Dict[str, Any]:
        """Calcula o status de troféus e verifica se um jogo específico foi platinado."""
        id_jogo = jogo.get("appid")
        dados_conquistas = await self.cliente_steam.obter_conquistas_do_jogo(id_steam, id_jogo)
        
        total_existentes = dados_conquistas.get("total", 0)
        total_conquistados = dados_conquistas.get("achieved", 0)

        return {
            "appid": id_jogo,
            "name": jogo.get("name", ""),
            "playtime_forever": jogo.get("playtime_forever", 0),
            "img_icon_url": jogo.get("img_icon_url", ""),
            "trofeusConquistados": total_conquistados,
            "trofeusExistentes": total_existentes,
            "platinado": total_existentes > 0 and total_conquistados >= total_existentes,
        }

    async def obter_jogos_com_progresso(
        self, id_steam: str, limite: Optional[int] = None
    ) -> List[Dict[str, Any]]:
        """
        Busca TODOS os jogos da conta (inclusive grátis e nunca jogados) e calcula
        o progresso de conquistas de cada um. `limite` é opcional, para testes.
        """
        todos_jogos = await self.cliente_steam.obter_jogos_do_jogador(id_steam)
        if limite is not None:
            todos_jogos = todos_jogos[:limite]

        semaforo = asyncio.Semaphore(LIMITE_CONSULTAS_SIMULTANEAS)
        tarefas = [self._calcular_com_limite(semaforo, id_steam, jogo) for jogo in todos_jogos]
        return await asyncio.gather(*tarefas)


# Instância padrão para uso nas rotas da API
servico_progresso = ServicoProgresso()

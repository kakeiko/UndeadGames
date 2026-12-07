const API_BASE = "/api";

export interface UserProfile {
  id: string;
  steam_id: string;
  points: number;
  persona_name?: string;
  avatar?: string;
}

export interface PlatinaItem {
  id: string;
  jogo: string;
  trofeu_inicial: number;
  trofeu_final: number;
  trofeu_atual: number;
  points: number;
  concluido: boolean;
  dono_steam_id: string;
}

export interface MetaItem {
  id: string;
  jogo: string;
  objetivo: string;
  points: number;
  concluido: boolean;
  dono_steam_id: string;
}

export interface GuiaItem {
  id: string;
  jogo: string;
  conquista_api_name?: string;
  conquista_nome?: string;
  titulo: string;
  descricao: string;
  texto: string;
  link: string;
  aprovado: boolean;
  dono_steam_id: string;
}

export interface SteamGame {
  appid: number;
  name: string;
  playtime_forever: number;
  img_icon_url: string;
  trofeusConquistados: number;
  trofeusExistentes: number;
  platinado: boolean;
}

export const api = {
  async getUser(steamId: string): Promise<UserProfile> {
    const res = await fetch(`${API_BASE}/users/${steamId}`);
    if (!res.ok) throw new Error("Erro ao carregar usuário");
    return res.json();
  },

  async getPlatinas(steamId?: string): Promise<PlatinaItem[]> {
    const query = steamId ? `?steam_id=${steamId}` : "";
    const res = await fetch(`${API_BASE}/platinas${query}`);
    if (!res.ok) throw new Error("Erro ao carregar platinas");
    return res.json();
  },

  async getMetas(steamId?: string): Promise<MetaItem[]> {
    const query = steamId ? `?steam_id=${steamId}` : "";
    const res = await fetch(`${API_BASE}/metas${query}`);
    if (!res.ok) throw new Error("Erro ao carregar metas");
    return res.json();
  },

  async getGuias(jogo?: string): Promise<GuiaItem[]> {
    const query = jogo ? `?jogo=${encodeURIComponent(jogo)}` : "";
    const res = await fetch(`${API_BASE}/guias${query}`);
    if (!res.ok) throw new Error("Erro ao carregar guias");
    return res.json();
  },

  async getSteamGames(steamId: string): Promise<SteamGame[]> {
    const res = await fetch(`${API_BASE}/steam/games?steam_id=${steamId}`);
    if (!res.ok) throw new Error("Erro ao carregar jogos da Steam");
    return res.json();
  },
};


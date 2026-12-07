import { SteamGame } from "../services/api";

/**
 * Regras da biblioteca (as mesmas da versão Next.js).
 * Um jogo está no backlog quando tem menos de 10 horas jogadas.
 */
export const BACKLOG_MAX_MINUTOS = 60 * 10;

export type FiltroBiblioteca = "todos" | "backlog" | "nunca" | "iniciados" | "platinados";

export const estaNoBacklog = (jogo: SteamGame) => jogo.playtime_forever < BACKLOG_MAX_MINUTOS;

const REGRAS: Record<FiltroBiblioteca, (jogo: SteamGame) => boolean> = {
  todos: () => true,
  backlog: estaNoBacklog,
  nunca: (j) => j.playtime_forever === 0,
  // Começou a jogar, mas ainda não saiu do backlog
  iniciados: (j) => j.playtime_forever > 0 && estaNoBacklog(j),
  platinados: (j) => j.platinado,
};

export const ROTULOS_FILTRO: Record<FiltroBiblioteca, string> = {
  todos: "Todos",
  backlog: "Backlog",
  nunca: "Nunca jogados",
  iniciados: "Iniciados",
  platinados: "Platinados",
};

export function contarPorFiltro(jogos: SteamGame[]): Record<FiltroBiblioteca, number> {
  const contagem = { todos: 0, backlog: 0, nunca: 0, iniciados: 0, platinados: 0 };
  for (const jogo of jogos) {
    for (const filtro of Object.keys(REGRAS) as FiltroBiblioteca[]) {
      if (REGRAS[filtro](jogo)) contagem[filtro]++;
    }
  }
  return contagem;
}

/** Aplica filtro e busca por nome, e ordena em ordem alfabética. */
export function filtrarJogos(jogos: SteamGame[], filtro: FiltroBiblioteca, busca: string): SteamGame[] {
  const termo = busca.trim().toLocaleLowerCase("pt-BR");
  return jogos
    .filter((j) => REGRAS[filtro](j))
    .filter((j) => !termo || j.name.toLocaleLowerCase("pt-BR").includes(termo))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}

/** "Nunca jogado", "40 min jogados", "12 h jogadas". */
export function formatarTempo(minutos: number): string {
  if (minutos === 0) return "Nunca jogado";
  if (minutos < 60) return `${minutos} min jogados`;
  return `${Math.floor(minutos / 60)} h jogadas`;
}

export const percentual = (atual: number, total: number) =>
  total > 0 ? Math.min(100, Math.round((atual / total) * 100)) : 0;

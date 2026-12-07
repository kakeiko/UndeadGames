import React, { useMemo, useState } from "react";
import styles from "./LibrarySection.module.css";
import { SteamGame } from "../../services/api";
import {
  EmptyState,
  FilterTabs,
  GameCover,
  List,
  ListRow,
  ProgressBar,
  SearchField,
  SectionHeader,
  StatusText,
} from "../ui";
import {
  FiltroBiblioteca,
  ROTULOS_FILTRO,
  contarPorFiltro,
  filtrarJogos,
  formatarTempo,
  percentual,
} from "../../utils/biblioteca";

const ORDEM_FILTROS: FiltroBiblioteca[] = ["todos", "backlog", "nunca", "iniciados", "platinados"];

/** Todos os jogos da conta Steam, com busca e filtros. */
interface LibrarySectionProps {
  jogos: SteamGame[];
  /** O filtro fica no App para que outras partes (ex.: o cartão do jogador) possam escolhê-lo. */
  filtro: FiltroBiblioteca;
  onFiltroChange: (filtro: FiltroBiblioteca) => void;
}

export const LibrarySection: React.FC<LibrarySectionProps> = ({ jogos, filtro, onFiltroChange }) => {
  const [busca, setBusca] = useState("");

  const contagem = useMemo(() => contarPorFiltro(jogos), [jogos]);
  const visiveis = useMemo(() => filtrarJogos(jogos, filtro, busca), [jogos, filtro, busca]);

  const opcoes = ORDEM_FILTROS.map((f) => ({ value: f, label: ROTULOS_FILTRO[f], count: contagem[f] }));

  return (
    <section className={styles.section} aria-labelledby="sec-biblioteca">
      <SectionHeader
        id="sec-biblioteca"
        title="Biblioteca"
        aside={`${jogos.length} ${jogos.length === 1 ? "jogo na conta" : "jogos na conta"}`}
      />

      {jogos.length === 0 ? (
        <EmptyState title="Nenhum jogo apareceu">
          <p>
            Deixe os detalhes de jogo do seu perfil como públicos nas configurações de privacidade da Steam e
            recarregue esta página.
          </p>
        </EmptyState>
      ) : (
        <>
          <div className={styles.toolbar}>
            <FilterTabs label="Filtrar jogos" options={opcoes} value={filtro} onChange={onFiltroChange} />
            <SearchField label="Buscar jogo" value={busca} onChange={setBusca} />
          </div>

          {visiveis.length === 0 ? (
            <EmptyState title="Nenhum jogo encontrado">
              <p>Nenhum jogo combina com esse filtro e essa busca. Tente outro filtro ou limpe a busca.</p>
            </EmptyState>
          ) : (
            <List>
              {visiveis.map((jogo) => {
                const temConquistas = jogo.trofeusExistentes > 0;
                const contagemConquistas = `${jogo.trofeusConquistados} de ${jogo.trofeusExistentes} conquistas`;
                return (
                  <ListRow
                    key={jogo.appid}
                    media={<GameCover appid={jogo.appid} name={jogo.name} />}
                    title={jogo.name}
                    detail={formatarTempo(jogo.playtime_forever)}
                    highlight={jogo.platinado ? "platinum" : undefined}
                    middle={
                      temConquistas ? (
                        <ProgressBar
                          value={jogo.trofeusConquistados}
                          max={jogo.trofeusExistentes}
                          label={contagemConquistas}
                          tone={jogo.platinado ? "gold" : "blood"}
                        />
                      ) : (
                        <span className={styles.muted}>Sem conquistas na Steam</span>
                      )
                    }
                    end={
                      jogo.platinado ? (
                        <StatusText status="platinum">Platinado</StatusText>
                      ) : temConquistas ? (
                        <strong className={styles.percent}>
                          {percentual(jogo.trofeusConquistados, jogo.trofeusExistentes)}%
                        </strong>
                      ) : null
                    }
                  />
                );
              })}
            </List>
          )}
        </>
      )}
    </section>
  );
};

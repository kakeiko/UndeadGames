import React, { useState, useEffect } from "react";
import styles from "./App.module.css";
import { Navbar, Tab } from "./components/Navbar/Navbar";
import { OriginalLanding } from "./components/OriginalLanding/OriginalLanding";
import { StatsBar } from "./components/StatsBar/StatsBar";
import { PlatinumCard } from "./components/PlatinumCard/PlatinumCard";
import { GuideCard } from "./components/GuideCard/GuideCard";
import { LibrarySection } from "./components/LibrarySection/LibrarySection";
import { FiltroBiblioteca, estaNoBacklog } from "./utils/biblioteca";
import { Button, Container, EmptyState, List, ListRow, SectionHeader, StatusText } from "./components/ui";
import { api, UserProfile, PlatinaItem, MetaItem, GuiaItem, SteamGame } from "./services/api";

function getSteamIdFromSession(): string | null {
  // 1. Checa se o Steam ID veio na query param da URL (?steam_id=...)
  const urlParams = new URLSearchParams(window.location.search);
  const paramId = urlParams.get("steam_id");
  if (paramId) {
    localStorage.setItem("steam_id", paramId);
    window.history.replaceState({}, document.title, window.location.pathname);
    return paramId;
  }
  // 2. Checa o cookie retornado pelo backend
  const match = document.cookie.match(/(?:^|;\s*)steamid=([^;]+)/);
  if (match && match[1]) {
    localStorage.setItem("steam_id", match[1]);
    return match[1];
  }
  // 3. Checa o armazenamento local persistido
  return localStorage.getItem("steam_id");
}

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>("steam");
  const [filtroBiblioteca, setFiltroBiblioteca] = useState<FiltroBiblioteca>("todos");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [platinas, setPlatinas] = useState<PlatinaItem[]>([]);
  const [metas, setMetas] = useState<MetaItem[]>([]);
  const [guias, setGuias] = useState<GuiaItem[]>([]);
  const [steamGames, setSteamGames] = useState<SteamGame[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const steamId = getSteamIdFromSession();

        const guiasPromise = api.getGuias().catch(() => []);

        if (steamId) {
          const [loadedUser, loadedPlatinas, loadedMetas, loadedSteam, loadedGuias] =
            await Promise.allSettled([
              api.getUser(steamId),
              api.getPlatinas(steamId),
              api.getMetas(steamId),
              api.getSteamGames(steamId),
              guiasPromise,
            ]);

          if (loadedUser.status === "fulfilled") {
            setUser(loadedUser.value);
          } else {
            localStorage.removeItem("steam_id");
            setUser(null);
          }

          setPlatinas(loadedPlatinas.status === "fulfilled" ? loadedPlatinas.value : []);
          setMetas(loadedMetas.status === "fulfilled" ? loadedMetas.value : []);
          setSteamGames(loadedSteam.status === "fulfilled" ? loadedSteam.value : []);
          setGuias(loadedGuias.status === "fulfilled" ? loadedGuias.value : []);
        } else {
          setUser(null);
          setPlatinas([]);
          setMetas([]);
          setSteamGames([]);
          const guiasRes = await guiasPromise;
          setGuias(guiasRes);
        }
      } catch (err) {
        console.error("Erro ao carregar dados da API:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const totalPlatinas = platinas.filter((p) => p.concluido || p.trofeu_atual >= p.trofeu_final).length;
  const totalMetas = metas.filter((m) => m.concluido).length;
  const desafiosPendentes = platinas.length - totalPlatinas + metas.filter((m) => !m.concluido).length;

  const showLanding = !loading && !user && activeTab !== "guias";
  const irParaBiblioteca = () => setActiveTab("steam");

  return (
    <div className={styles.appWrapper}>
      <Navbar user={user} activeTab={activeTab} onTabChange={setActiveTab} />

      {showLanding ? (
        <OriginalLanding onBrowseGuides={() => setActiveTab("guias")} />
      ) : (
        <Container as="main" className={styles.main}>
          {loading ? (
            <p className={styles.loading} role="status">
              Lendo sua biblioteca na Steam…
            </p>
          ) : (
            <>
              {user && (
                <StatsBar
                  user={user}
                  totalPlatinas={totalPlatinas}
                  totalMetas={totalMetas}
                  jogosNoBacklog={steamGames.filter(estaNoBacklog).length}
                  jogosPendentes={desafiosPendentes}
                  onOpenBacklog={() => {
                    setFiltroBiblioteca("backlog");
                    setActiveTab("steam");
                  }}
                  onOpenMetas={() => setActiveTab("metas")}
                  onOpenPlatinas={() => setActiveTab("platinas")}
                />
              )}

              {activeTab === "steam" && user && (
                <LibrarySection
                  jogos={steamGames}
                  filtro={filtroBiblioteca}
                  onFiltroChange={setFiltroBiblioteca}
                />
              )}

              {activeTab === "metas" && (
                <section className={styles.section} aria-labelledby="sec-metas">
                  <SectionHeader
                    id="sec-metas"
                    title="Metas"
                    aside={`${totalMetas} de ${metas.length} cumpridas`}
                  />
                  {metas.length > 0 ? (
                    <List>
                      {metas.map((meta) => (
                        <ListRow
                          key={meta.id}
                          title={meta.objetivo}
                          detail={meta.jogo}
                          end={
                            <>
                              <strong>{meta.points} pts</strong>
                              <StatusText status={meta.concluido ? "done" : "neutral"}>
                                {meta.concluido ? "Cumprida" : "Em andamento"}
                              </StatusText>
                            </>
                          }
                        />
                      ))}
                    </List>
                  ) : (
                    <EmptyState
                      title="Você ainda não tem metas"
                      action={<Button onClick={irParaBiblioteca}>Abrir biblioteca</Button>}
                    >
                      <p>Uma boa primeira meta é pequena: duas horas em um jogo que você nunca abriu.</p>
                    </EmptyState>
                  )}
                </section>
              )}

              {activeTab === "platinas" && (
                <section className={styles.section} aria-labelledby="sec-platinas">
                  <SectionHeader
                    id="sec-platinas"
                    title="Platinas"
                    aside={`${totalPlatinas} de ${platinas.length} concluídas`}
                  />
                  {platinas.length > 0 ? (
                    <List>
                      {platinas.map((item) => (
                        <PlatinumCard key={item.id} item={item} />
                      ))}
                    </List>
                  ) : (
                    <EmptyState
                      title="Nenhuma platina em andamento"
                      action={<Button onClick={irParaBiblioteca}>Abrir biblioteca</Button>}
                    >
                      <p>Escolha um jogo da biblioteca que você quer completar 100%.</p>
                    </EmptyState>
                  )}
                </section>
              )}

              {activeTab === "guias" && (
                <section className={styles.section} aria-labelledby="sec-guias">
                  <SectionHeader
                    id="sec-guias"
                    title="Guias da comunidade"
                    aside={`${guias.length} ${guias.length === 1 ? "guia" : "guias"}`}
                  />
                  {guias.length > 0 ? (
                    <div className={styles.guides}>
                      {guias.map((guia) => (
                        <GuideCard key={guia.id} guia={guia} />
                      ))}
                    </div>
                  ) : (
                    <EmptyState title="Nenhum guia publicado ainda">
                      <p>Os guias enviados pelos jogadores aparecem aqui depois de aprovados.</p>
                    </EmptyState>
                  )}
                </section>
              )}
            </>
          )}
        </Container>
      )}
    </div>
  );
};

export default App;

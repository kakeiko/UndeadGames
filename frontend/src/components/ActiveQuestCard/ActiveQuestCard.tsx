import React from "react";
import { Swords, Trophy, ChevronRight, Sparkles } from "lucide-react";
import styles from "./ActiveQuestCard.module.css";
import { SteamGame, PlatinaItem } from "../../services/api";

interface ActiveQuestCardProps {
  activeGame?: SteamGame | null;
  activePlatina?: PlatinaItem | null;
  onViewLibrary: () => void;
  onViewGuides: () => void;
}

export const ActiveQuestCard: React.FC<ActiveQuestCardProps> = ({
  activeGame,
  activePlatina,
  onViewLibrary,
  onViewGuides,
}) => {
  if (!activeGame && !activePlatina) return null;

  // Extrair métricas unificadas
  const gameName = activeGame ? activeGame.name : activePlatina?.jogo || "Jogo em Andamento";
  const currentTrophies = activeGame ? activeGame.trofeusConquistados : activePlatina?.trofeu_atual || 0;
  const totalTrophies = activeGame ? activeGame.trofeusExistentes : activePlatina?.trofeu_final || 1;
  const percent = totalTrophies > 0 ? Math.min(100, Math.round((currentTrophies / totalTrophies) * 100)) : 0;
  const remaining = Math.max(0, totalTrophies - currentTrophies);
  const appid = activeGame?.appid;

  // Imagem de capa oficial da Steam em alta definição
  const headerImageUrl = appid
    ? `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${appid}/header.jpg`
    : undefined;

  return (
    <div className={styles.questCard}>
      {/* Imagem de Fundo Panorâmica */}
      {headerImageUrl && (
        <div
          className={styles.backdropImage}
          style={{ backgroundImage: `url(${headerImageUrl})` }}
        />
      )}
      <div className={styles.backdropOverlay} />

      <div className={styles.content}>
        <div className={styles.topBadge}>
          <span className={styles.runeIndicator}>⚔️</span>
          <span className={styles.badgeLabel}>Jornada de Honra em Andamento</span>
          <span className={styles.percentBadge}>{percent}% Concluído</span>
        </div>

        <div className={styles.gameInfo}>
          <h2 className={styles.gameTitle}>{gameName}</h2>
          <p className={styles.gameSub}>
            Faltam apenas <strong className={styles.accentText}>{remaining} {remaining === 1 ? "conquista" : "conquistas"}</strong> para forjar esta Platina e consagrar seu nome no Santuário.
          </p>
        </div>

        <div className={styles.progressContainer}>
          <div className={styles.progressHeader}>
            <span className={styles.trophyDetail}>
              <Trophy size={16} className={styles.trophyIcon} />
              <strong>{currentTrophies}</strong> de <strong>{totalTrophies}</strong> troféus gravados
            </span>
            <span className={styles.percentText}>{percent}%</span>
          </div>

          <div className={styles.progressBarTrack}>
            <div
              className={styles.progressBarFill}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <div className={styles.actions}>
          <button onClick={onViewLibrary} className={styles.primaryAction}>
            <Swords size={16} />
            <span>Continuar a Caçada</span>
          </button>
          <button onClick={onViewGuides} className={styles.guideAction}>
            <Sparkles size={16} />
            <span>Consultar Guias</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { Flame, Swords, BookOpen, Sparkles, Trophy } from "lucide-react";
import styles from "./HeroBonfire.module.css";
import { UserProfile } from "../../services/api";

interface HeroBonfireProps {
  user: UserProfile | null;
  onExploreGuides: () => void;
  onExploreSteam: () => void;
  onExploreMetas: () => void;
}

export const HeroBonfire: React.FC<HeroBonfireProps> = ({
  user,
  onExploreGuides,
  onExploreSteam,
  onExploreMetas,
}) => {
  return (
    <section className={styles.heroWrapper}>
      {/* Luz ambiente de fogueira */}
      <div className={styles.bonfireGlow} />

      <div className={styles.heroContent}>
        {user ? (
          /* Estado Autenticado */
          <>
            <div className={styles.badgeRow}>
              <div className={styles.statusBadge}>
                <Flame className={styles.fireIcon} size={15} />
                <span>Fogueira Acesa</span>
              </div>
              <div className={styles.rankBadge}>
                <Sparkles size={14} />
                <span>
                  {user.points >= 2000
                    ? "Lorde das Cinzas"
                    : user.points >= 500
                    ? "Caçador Emérito"
                    : "Morto-Vivo Desperto"}
                </span>
              </div>
            </div>

            <h1 className={styles.heroTitle}>
              Saudações, <span className={styles.highlightName}>{user.persona_name}</span>.
            </h1>
            <p className={styles.heroDesc}>
              Seu progresso na Steam está sincronizado. Escolha seu próximo alvo, forje novas
              platinas e eleve seu renome entre os campeões do Santuário.
            </p>

            <div className={styles.actionsRow}>
              <button onClick={onExploreSteam} className={styles.primaryBtn}>
                <Swords size={18} />
                <span>Biblioteca & Sincronização</span>
              </button>
              <button onClick={onExploreMetas} className={styles.secondaryBtn}>
                <Trophy size={18} />
                <span>Metas & Desafios</span>
              </button>
              <button onClick={onExploreGuides} className={styles.ghostBtn}>
                <BookOpen size={18} />
                <span>Guias da Comunidade</span>
              </button>
            </div>
          </>
        ) : (
          /* Estado Visitante (Deslogado) */
          <>
            <div className={styles.badgeRow}>
              <div className={styles.statusBadge}>
                <Flame className={styles.fireIcon} size={15} />
                <span>Santuário Steam de Conquistas</span>
              </div>
              <div className={styles.statsPill}>
                <span>⚔️ Comunidade Soulslike & Hardcore</span>
              </div>
            </div>

            <h1 className={styles.heroTitle}>
              Forje Suas Platinas.<br />
              <span className={styles.goldText}>Imortalize Suas Façanhas.</span>
            </h1>
            <p className={styles.heroDesc}>
              Acompanhe seu progresso de troféus em tempo real, defina metas de honra e domine os
              jogos mais impiedosos da Steam com estratégias da comunidade.
            </p>

            <div className={styles.actionsRow}>
              <a href="/api/auth/steam" className={styles.steamBtn}>
                <span className={styles.steamIcon}>🎮</span>
                <span>Acender a Fogueira com Steam</span>
              </a>
              <button onClick={onExploreGuides} className={styles.secondaryBtn}>
                <BookOpen size={18} />
                <span>Explorar Guias Públicos</span>
              </button>
            </div>

            <div className={styles.featureHighlights}>
              <div className={styles.featureItem}>
                <span className={styles.featureDot} />
                <span>Sincronização Automática com API Steam</span>
              </div>
              <div className={styles.featureItem}>
                <span className={styles.featureDot} />
                <span>Pontuação de Alma por Conquistas Raras</span>
              </div>
              <div className={styles.featureItem}>
                <span className={styles.featureDot} />
                <span>Rotas de Platina e Boss Guides</span>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

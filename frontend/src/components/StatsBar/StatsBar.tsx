import React from "react";
import styles from "./StatsBar.module.css";
import { UserProfile } from "../../services/api";
import { Avatar, Stat } from "../ui";

interface StatsBarProps {
  user: UserProfile;
  totalPlatinas: number;
  totalMetas: number;
  jogosNoBacklog: number;
  jogosPendentes: number;
  onOpenBacklog: () => void;
  onOpenMetas: () => void;
  onOpenPlatinas: () => void;
}

/** Cartão do jogador: quem é e como está a campanha contra o backlog. */
export const StatsBar: React.FC<StatsBarProps> = ({
  user,
  totalPlatinas,
  totalMetas,
  jogosNoBacklog,
  jogosPendentes,
  onOpenBacklog,
  onOpenMetas,
  onOpenPlatinas,
}) => (
  <section className={styles.card} aria-label="Seu progresso">
    <div className={styles.player}>
      <Avatar src={user.avatar} name={user.persona_name} size={64} />
      <div>
        <p className={styles.name}>{user.persona_name || "Jogador"}</p>
        <p className={styles.points}>
          <strong>{user.points}</strong> pontos
        </p>
      </div>
    </div>
    <div className={styles.stats}>
      <Stat value={jogosNoBacklog} label="No backlog" tone="blood" onClick={onOpenBacklog} />
      <Stat value={totalMetas} label="Metas cumpridas" tone="alive" onClick={onOpenMetas} />
      <Stat value={totalPlatinas} label="Platinas" tone="gold" onClick={onOpenPlatinas} />
      <Stat value={jogosPendentes} label="Desafios abertos" />
    </div>
  </section>
);

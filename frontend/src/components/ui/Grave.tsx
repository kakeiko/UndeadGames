import React from "react";
import styles from "./Grave.module.css";

interface GraveProps {
  /** Nome gravado (ex.: o jogo). */
  name: string;
  /** Linha menor abaixo do nome. */
  epitaph?: string;
  /** Altura em rem, para variar a fileira. */
  height?: number;
  /** Lápide de um jogo que voltou: cor de musgo. */
  alive?: boolean;
  /** Anima a lápide subindo ao aparecer. Use no máximo uma por tela. */
  rising?: boolean;
}

/**
 * Lápide — o elemento de identidade do Undead.
 * Use para representar um jogo (parado ou que voltou), e no futuro, medalhas.
 */
export const Grave: React.FC<GraveProps> = ({ name, epitaph, height = 12, alive, rising }) => {
  const cls = [styles.grave, alive && styles.alive, rising && styles.rising].filter(Boolean).join(" ");
  return (
    <div className={cls} style={{ height: `${height}rem` }}>
      <span className={styles.name}>{name}</span>
      {epitaph && <span className={styles.epitaph}>{epitaph}</span>}
    </div>
  );
};

/** Fileira de lápides sobre a linha do chão. */
export const Graveyard: React.FC<{ children: React.ReactNode; label: string }> = ({ children, label }) => (
  <figure className={styles.graveyard} aria-label={label}>
    <div className={styles.row}>{children}</div>
    <div className={styles.ground} />
  </figure>
);

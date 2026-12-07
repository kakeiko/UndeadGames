import React from "react";
import styles from "./Stat.module.css";

interface StatProps {
  value: number | string;
  label: string;
  /** Cor do número. `gold` só para platina. */
  tone?: "default" | "blood" | "gold" | "alive";
  /** Quando informado, o contador vira um botão que leva para onde o número vem. */
  onClick?: () => void;
}

/** Número em destaque com rótulo, estilo contador de HUD. Pode ser clicável. */
export const Stat: React.FC<StatProps> = ({ value, label, tone = "default", onClick }) => {
  const content = (
    <>
      <span className={`${styles.value} ${styles[tone]}`}>{value}</span>
      <span className={styles.label}>{label}</span>
    </>
  );

  if (onClick) {
    return (
      <button type="button" className={`${styles.stat} ${styles.clickable}`} onClick={onClick}>
        {content}
      </button>
    );
  }

  return <div className={styles.stat}>{content}</div>;
};

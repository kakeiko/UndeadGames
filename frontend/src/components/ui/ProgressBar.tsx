import React from "react";
import styles from "./ProgressBar.module.css";

export type ProgressTone = "blood" | "gold";

interface ProgressBarProps {
  value: number;
  max: number;
  /** Texto lido por leitores de tela, ex.: "12 de 45 conquistas". */
  label: string;
  /** `blood` para progresso comum, `gold` só para platina. */
  tone?: ProgressTone;
  /** Texto visível abaixo da barra. Se omitido, usa o `label`. Passe `false` para esconder. */
  caption?: string | false;
}

/** Barra de progresso segmentada, estilo XP. */
export const ProgressBar: React.FC<ProgressBarProps> = ({ value, max, label, tone = "blood", caption }) => {
  const percent = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  const text = caption === undefined ? label : caption;
  return (
    <div className={styles.wrapper}>
      <div
        className={styles.track}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-label={label}
      >
        <div className={`${styles.fill} ${styles[tone]}`} style={{ width: `${percent}%` }} />
      </div>
      {text && <span className={styles.caption}>{text}</span>}
    </div>
  );
};

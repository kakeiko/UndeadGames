import React from "react";
import styles from "./List.module.css";

/** Lista vertical com divisórias. Use com <ListRow>. */
export const List: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => <ul className={[styles.list, className].filter(Boolean).join(" ")}>{children}</ul>;

interface ListRowProps {
  /** Imagem à esquerda do título (ex.: <GameCover />). */
  media?: React.ReactNode;
  /** Coluna principal: título e, opcionalmente, um detalhe abaixo. */
  title: React.ReactNode;
  detail?: React.ReactNode;
  /** Coluna do meio, geralmente uma barra de progresso. Desce para a 2ª linha no celular. */
  middle?: React.ReactNode;
  /** Coluna da direita, alinhada à direita (pontos, status). */
  end?: React.ReactNode;
  /** Destaca a linha inteira. `platinum` = jogo platinado (marca dourada). */
  highlight?: "platinum";
}

/** Linha padrão de lista: título | meio | fim. */
export const ListRow: React.FC<ListRowProps> = ({ media, title, detail, middle, end, highlight }) => (
  <li className={styles.row} data-highlight={highlight}>
    <div className={styles.main}>
      {media && <div className={styles.media}>{media}</div>}
      <div className={styles.text}>
        <span className={styles.title}>{title}</span>
        {detail && <span className={styles.detail}>{detail}</span>}
      </div>
    </div>
    <div className={styles.middle}>{middle}</div>
    <div className={styles.end}>{end}</div>
  </li>
);

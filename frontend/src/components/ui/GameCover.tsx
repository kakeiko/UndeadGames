import React, { useState } from "react";
import styles from "./GameCover.module.css";

interface GameCoverProps {
  appid: number;
  name: string;
  /** Largura em px. A altura segue a proporção da capa da Steam (460×215). */
  width?: number;
}

/** Capa do jogo vinda da Steam. Se não existir, mostra a inicial no lugar. */
export const GameCover: React.FC<GameCoverProps> = ({ appid, name, width = 92 }) => {
  const [failed, setFailed] = useState(false);
  const size = { width, height: Math.round((width * 215) / 460) };

  if (failed) {
    return (
      <span className={styles.fallback} style={size} aria-hidden="true">
        {name.charAt(0).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      className={styles.cover}
      style={size}
      src={`https://cdn.cloudflare.steamstatic.com/steam/apps/${appid}/header.jpg`}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
};

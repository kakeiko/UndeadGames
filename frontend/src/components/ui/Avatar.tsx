import React from "react";
import styles from "./Avatar.module.css";

interface AvatarProps {
  src?: string;
  /** Nome usado para a inicial quando não há imagem. */
  name?: string;
  size?: number;
}

/** Foto do jogador, ou a inicial do nome. */
export const Avatar: React.FC<AvatarProps> = ({ src, name, size = 34 }) => {
  const dimension = { width: size, height: size };
  if (src) return <img src={src} alt="" className={styles.avatar} style={dimension} />;
  return (
    <span className={styles.placeholder} style={{ ...dimension, fontSize: size * 0.55 }} aria-hidden="true">
      {(name || "?").charAt(0).toUpperCase()}
    </span>
  );
};

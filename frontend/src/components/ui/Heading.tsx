import React from "react";
import styles from "./Heading.module.css";

type Level = 1 | 2 | 3;
type Size = "hero" | "xl" | "lg" | "md";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Nível semântico (h1, h2, h3). */
  level?: Level;
  /** Tamanho visual, independente do nível. */
  size?: Size;
}

const DEFAULT_SIZE: Record<Level, Size> = { 1: "hero", 2: "xl", 3: "lg" };

/** Título em Rajdhani, caixa alta. */
export const Heading: React.FC<HeadingProps> = ({ level = 2, size, className, ...rest }) => {
  const Tag = `h${level}` as const;
  const cls = [styles.heading, styles[size ?? DEFAULT_SIZE[level]], className].filter(Boolean).join(" ");
  return <Tag className={cls} {...rest} />;
};

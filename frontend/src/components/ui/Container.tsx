import React from "react";
import styles from "./Container.module.css";

interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  as?: "div" | "main" | "section" | "header" | "footer";
}

/** Centraliza o conteúdo na largura padrão da página com o recuo lateral padrão. */
export const Container: React.FC<ContainerProps> = ({ as: Tag = "div", className, ...rest }) => (
  <Tag className={[styles.container, className].filter(Boolean).join(" ")} {...rest} />
);

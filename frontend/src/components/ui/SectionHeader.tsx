import React from "react";
import styles from "./SectionHeader.module.css";
import { Heading } from "./Heading";

interface SectionHeaderProps {
  /** id do título, para ligar à <section aria-labelledby>. */
  id: string;
  title: string;
  /** Contagem ou resumo curto à direita, ex.: "3 de 5 cumpridas". */
  aside?: React.ReactNode;
}

/** Cabeçalho de seção: título à esquerda, resumo à direita. */
export const SectionHeader: React.FC<SectionHeaderProps> = ({ id, title, aside }) => (
  <div className={styles.header}>
    <Heading level={2} id={id}>
      {title}
    </Heading>
    {aside && <span className={styles.aside}>{aside}</span>}
  </div>
);

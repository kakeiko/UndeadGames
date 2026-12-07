import React from "react";
import styles from "./GuideCard.module.css";
import { GuiaItem } from "../../services/api";
import { Button, Heading } from "../ui";

export const GuideCard: React.FC<{ guia: GuiaItem }> = ({ guia }) => (
  <article className={styles.guide}>
    <p className={styles.game}>
      {guia.jogo}
      {guia.conquista_nome && <span className={styles.achievement}>{guia.conquista_nome}</span>}
    </p>
    <Heading level={3} size="lg">
      {guia.titulo}
    </Heading>
    <p className={styles.description}>{guia.descricao}</p>
    <div className={styles.footer}>
      <span className={styles.author}>Enviado por {guia.dono_steam_id}</span>
      {guia.link && (
        <Button variant="ghost" href={guia.link} target="_blank" rel="noopener noreferrer">
          Abrir guia
        </Button>
      )}
    </div>
  </article>
);

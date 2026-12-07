import React from "react";
import styles from "./OriginalLanding.module.css";
import { Button, Container, Grave, Graveyard, Heading } from "../ui";

interface LandingProps {
  onBrowseGuides: () => void;
}

const GRAVES = [
  { jogo: "Outer Wilds", epitafio: "nunca aberto", altura: 11 },
  { jogo: "Sekiro", epitafio: "3 de 34 conquistas", altura: 13 },
  { jogo: "Hollow Knight", epitafio: "2 h de 2 h. Voltou!", altura: 14, levanta: true },
  { jogo: "Disco Elysium", epitafio: "parado desde 2021", altura: 12 },
  { jogo: "Celeste", epitafio: "40 min jogados", altura: 10 },
  { jogo: "Persona 5 Royal", epitafio: "comprado na promoção", altura: 12.5 },
];

const STEPS = [
  {
    titulo: "Entre com a Steam",
    texto:
      "Lemos sua biblioteca, as horas jogadas e as conquistas de cada jogo. Nada é alterado na sua conta.",
  },
  {
    titulo: "Escolha um jogo parado",
    texto: "Crie uma meta pequena para ele: jogar duas horas, pegar uma conquista, chegar ao fim.",
  },
  {
    titulo: "Jogue e suba no ranking",
    texto: "O progresso vem da Steam sozinho. Cada meta cumprida vale pontos e libera medalhas.",
  },
];

export const OriginalLanding: React.FC<LandingProps> = ({ onBrowseGuides }) => (
  <main>
    <Container as="section" className={styles.hero}>
      <Heading level={1} className={styles.heading}>
        Seu backlog não morreu. Só está enterrado.
      </Heading>
      <div className={styles.intro}>
        <p className={styles.lede}>
          O Undead lê sua biblioteca da Steam e transforma cada jogo parado em uma meta pequena. Cumpriu? O
          jogo volta à vida e você ganha pontos.
        </p>
        <div className={styles.actions}>
          <Button href="/api/auth/steam" size="lg">
            Entrar com a Steam
          </Button>
          <Button variant="ghost" size="lg" onClick={onBrowseGuides}>
            Ver guias
          </Button>
        </div>
      </div>
    </Container>

    <Container>
      <Graveyard label="Ilustração: lápides de jogos parados, uma delas se levantando">
        {GRAVES.map((g) => (
          <Grave
            key={g.jogo}
            name={g.jogo}
            epitaph={g.epitafio}
            height={g.altura}
            alive={g.levanta}
            rising={g.levanta}
          />
        ))}
      </Graveyard>
    </Container>

    <Container as="section" className={styles.how} aria-labelledby="como-funciona">
      <Heading level={2} id="como-funciona" className={styles.howTitle}>
        Como funciona
      </Heading>
      <ol className={styles.steps}>
        {STEPS.map((s, i) => (
          <li key={s.titulo} className={styles.step}>
            <span className={styles.stepNumber} aria-hidden="true">
              {i + 1}
            </span>
            <Heading level={3} size="md">
              {s.titulo}
            </Heading>
            <p className={styles.stepText}>{s.texto}</p>
          </li>
        ))}
      </ol>
    </Container>

    <Container as="section" className={styles.closing}>
      <p className={styles.closingText}>
        Para funcionar, os detalhes de jogo do seu perfil na Steam precisam estar públicos.
      </p>
      <Button href="/api/auth/steam" size="lg">
        Entrar com a Steam
      </Button>
    </Container>
  </main>
);

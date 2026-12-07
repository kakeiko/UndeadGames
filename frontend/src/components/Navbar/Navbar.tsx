import React from "react";
import styles from "./Navbar.module.css";
import { UserProfile } from "../../services/api";
import { Avatar, Button, Container } from "../ui";

export type Tab = "platinas" | "metas" | "guias" | "steam";

interface NavbarProps {
  user: UserProfile | null;
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const TABS: { id: Tab; label: string }[] = [
  { id: "steam", label: "Biblioteca" },
  { id: "metas", label: "Metas" },
  { id: "platinas", label: "Platinas" },
  { id: "guias", label: "Guias" },
];

export const Navbar: React.FC<NavbarProps> = ({ user, activeTab, onTabChange }) => (
  <header className={styles.header}>
    <Container className={styles.bar}>
      <a href="/" className={styles.wordmark}>
        Undead
      </a>

      {user && (
        <nav className={styles.nav} aria-label="Seções">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={styles.navItem}
              aria-current={activeTab === tab.id ? "page" : undefined}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      )}

      <div className={styles.userSection}>
        {user ? (
          <>
            <Avatar src={user.avatar} name={user.persona_name} />
            <span className={styles.userInfo}>
              <span className={styles.userName}>{user.persona_name || "Jogador"}</span>
              <span className={styles.userPoints}>{user.points} pts</span>
            </span>
            <Button
              variant="link"
              href="/api/auth/logout"
              onClick={() => localStorage.removeItem("steam_id")}
            >
              Sair
            </Button>
          </>
        ) : (
          <Button href="/api/auth/steam">Entrar com a Steam</Button>
        )}
      </div>
    </Container>
  </header>
);

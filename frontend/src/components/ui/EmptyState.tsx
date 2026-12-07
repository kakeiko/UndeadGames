import React from "react";
import styles from "./EmptyState.module.css";
import { Heading } from "./Heading";

interface EmptyStateProps {
  title: string;
  /** O que fazer para sair desse estado. */
  children?: React.ReactNode;
  /** Ação principal, normalmente um <Button>. */
  action?: React.ReactNode;
}

/** Estado vazio: diz o que está faltando e como resolver. */
export const EmptyState: React.FC<EmptyStateProps> = ({ title, children, action }) => (
  <div className={styles.empty}>
    <Heading level={3} size="lg">
      {title}
    </Heading>
    {children && <div className={styles.body}>{children}</div>}
    {action && <div className={styles.action}>{action}</div>}
  </div>
);

import React from "react";
import styles from "./StatusText.module.css";

export type Status = "neutral" | "done" | "platinum";

/** Texto curto de estado. A cor tem significado: verde = cumprida, ouro = platina. */
export const StatusText: React.FC<{ status?: Status; children: React.ReactNode }> = ({
  status = "neutral",
  children,
}) => <span className={`${styles.status} ${styles[status]}`}>{children}</span>;

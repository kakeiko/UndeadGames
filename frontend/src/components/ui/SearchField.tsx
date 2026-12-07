import React from "react";
import styles from "./SearchField.module.css";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  /** Texto visível para leitores de tela e placeholder. */
  label: string;
  placeholder?: string;
}

/** Campo de busca com botão para limpar. */
export const SearchField: React.FC<SearchFieldProps> = ({ value, onChange, label, placeholder }) => (
  <div className={styles.field}>
    <input
      type="search"
      className={styles.input}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder ?? label}
      aria-label={label}
    />
    {value && (
      <button type="button" className={styles.clear} onClick={() => onChange("")} aria-label="Limpar busca">
        ×
      </button>
    )}
  </div>
);

import styles from "./FilterTabs.module.css";

export interface FilterOption<T extends string> {
  value: T;
  label: string;
  /** Quantidade mostrada ao lado do rótulo (opcional). */
  count?: number;
}

interface FilterTabsProps<T extends string> {
  options: FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Nome do grupo para leitores de tela, ex.: "Filtrar jogos". */
  label: string;
}

/** Grupo de filtros em que só um fica ativo por vez. */
export function FilterTabs<T extends string>({ options, value, onChange, label }: FilterTabsProps<T>) {
  return (
    <div className={styles.group} role="group" aria-label={label}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={styles.tab}
          aria-pressed={opt.value === value}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
          {opt.count !== undefined && <span className={styles.count}>{opt.count}</span>}
        </button>
      ))}
    </div>
  );
}

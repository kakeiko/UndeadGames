import React from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "ghost" | "link";
type Size = "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type AsButton = BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = BaseProps & React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = AsButton | AsLink;

/**
 * Botão padrão. Vira <a> quando recebe `href`, e <button> caso contrário.
 *
 * - `primary`: ação principal da tela (vermelho, canto chanfrado). Uma por tela.
 * - `ghost`: ação secundária com contorno.
 * - `link`: ação terciária, texto sublinhado.
 */
export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}) => {
  const cls = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ");

  if ("href" in rest && rest.href !== undefined) {
    return (
      <a className={cls} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  const { type = "button", ...buttonRest } = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} className={cls} {...buttonRest}>
      {children}
    </button>
  );
};

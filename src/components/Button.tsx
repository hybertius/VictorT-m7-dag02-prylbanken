// Steg 2 · En återanvändbar knapp.
// UPPGIFT: Rendera en <button type="button"> som visar children.
//   - className: `${styles.knapp} ${styles[variant]}`
//   - disabled ska styras av prop:en disabled
//   - variant har standardvärdet "primar" (redan satt nedan)
import type { ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonProps = {
  children: ReactNode;
  variant?: "primar" | "sekundar";
  disabled?: boolean;
};

export default function Button({ children, variant = "primar", disabled = false }: ButtonProps) {
  return (
    <button type="button" className={`${styles.knapp} ${styles[variant]}`} disabled={disabled}>
      {children}
    </button>
  );
}

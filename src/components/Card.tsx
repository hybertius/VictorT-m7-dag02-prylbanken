// Steg 3 · Komposition: Card ramar in det som ligger inuti.
// UPPGIFT: Rendera <section className={styles.card}>.
//   - Om rubrik finns: visa en <h2> med rubriken
//   - Visa sedan children
import type { ReactNode } from "react";
import styles from "./Card.module.css";

type CardProps = {
  rubrik?: string;
  children: ReactNode;
};

export default function Card({ rubrik, children }: CardProps) {
  return (
    <section className={styles.card}>
      {rubrik && <h2>{rubrik}</h2>}
      {children}
    </section>
  );
}

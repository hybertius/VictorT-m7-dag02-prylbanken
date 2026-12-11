// Steg 1 · En liten komponent med EN prop.
// UPPGIFT: Visa texten "Ledig" om ledig är true, annars "Utlånad".
//   - Använd en <span> med className från CSS-modulen: styles.badge, och styles.ledig eller styles.utlanad
//   - Tips: ternary  {ledig ? "Ledig" : "Utlånad"}
//   - Tips: flera klasser: className={`${styles.badge} ${ledig ? styles.ledig : styles.utlanad}`}
import styles from "./StatusBadge.module.css";

type StatusBadgeProps = {
  ledig: boolean;
};

export default function StatusBadge({ ledig }: StatusBadgeProps) {
  return (
    <span className={`${styles.badge} ${ledig ? styles.ledig : styles.utlanad}`}>
      {ledig ? "Ledig" : "Utlånad"}
    </span>
  );
}

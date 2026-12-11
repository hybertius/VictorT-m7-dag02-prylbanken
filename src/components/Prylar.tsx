// Steg 5 · En lista från data: map + key, och tidig return när listan är tom.
// UPPGIFT:
//   - Är prylar tom? Returnera <p>Inga prylar än.</p> direkt (early return)
//   - Annars: <section id="prylar" aria-labelledby="prylar-rubrik"> med <h2 id="prylar-rubrik">Prylar att låna</h2>
//     och en <div className="prylar"> som innehåller ett <PrylKort> per pryl. Glöm inte key={pryl.id}
import type { Pryl } from "../types.ts";
import PrylKort from "./PrylKort.tsx";

type PrylarProps = {
  prylar: Pryl[];
};

export default function Prylar({ prylar }: PrylarProps) {
  if (prylar.length === 0) {
    return <p>Inga prylar än.</p>;
  }

  return (
    <section id="prylar" aria-labelledby="prylar-rubrik">
      <h2 id="prylar-rubrik">Prylar att låna</h2>
      <div className="prylar">
        {prylar.map((pryl) => (
          <PrylKort key={pryl.id} pryl={pryl} />
        ))}
      </div>
    </section>
  );
}

// Steg 7 · App sätter ihop allt.
// UPPGIFT: Returnera <Layout> som innehåller
//   - <Prylar prylar={prylar} />
//   - <Card rubrik="Så funkar det"> med en <ol> och tre <li>:
//       "Hitta en pryl hos en granne." / "Tryck på Låna." / "Hämta, använd och lämna tillbaka."
// Tips: importera Layout, Prylar, Card och prylar (från ./data/prylar.ts).
import Card from "./components/Card.tsx";
import Layout from "./components/Layout.tsx";
import Prylar from "./components/Prylar.tsx";
import { prylar } from "./data/prylar.ts";

export default function App() {
  return (
    <Layout>
      <Prylar prylar={prylar} />
      <Card rubrik="Så funkar det">
        <ol>
          <li>Hitta en pryl hos en granne.</li>
          <li>Tryck på Låna.</li>
          <li>Hämta, använd och lämna tillbaka.</li>
        </ol>
      </Card>
    </Layout>
  );
}

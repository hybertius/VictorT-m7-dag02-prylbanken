// Steg 6 · Layout = sidans ram.
// UPPGIFT: Returnera ett fragment med <Header />, <main id="start"> som innehåller children, och <Footer />.
import type { ReactNode } from "react";
import Footer from "./Footer.tsx";
import Header from "./Header.tsx";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <>
      <Header />
      <main id="start">
        {children}
      </main>
      <Footer />
    </>
  );
}

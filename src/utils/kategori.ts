// Bonus · Record<Kategori, string>: ett objekt med EN nyckel för varje kategori.
// UPPGIFT: Fyll i en kort beskrivning för varje kategori. TypeScript klagar om du glömmer en.
import type { Kategori } from "../types.ts";

export const kategoriBeskrivning: Record<Kategori, string> = {
  Verktyg: "Verktyg för att bygga, laga och skruva.",
  Sport: "Utrustning för träning och motion.",
  Fest: "Saker som gör firandet tydligare.",
  Trädgård: "Redskap och hjälpmedel för trädgården.",
  Teknik: "Elektronik och prylar med ström i.",
};

export function beskrivKategori(kategori: Kategori): string {
  return kategoriBeskrivning[kategori];
}

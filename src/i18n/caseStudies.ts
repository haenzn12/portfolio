/**
 * Case Studies in einer Sprache laden.
 * ---------------------------------------------------------------------------
 * Die deutsche Datei ist maßgeblich: Sie bestimmt, welche Case Studies es
 * gibt, und liefert die Layout-Felder (Reihenfolge, Farbe, Startseite …).
 * Die englische Datei liefert nur die Texte. Fehlt sie, wird die deutsche
 * Fassung angezeigt.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Sprache } from './sprachen';

type Eintrag = CollectionEntry<'case-studies'>;

export interface CaseStudy {
  /** Teil der URL, z. B. "musterdepot" */
  slug: string;
  /** Eintrag, dessen Text angezeigt wird (für render()) */
  eintrag: Eintrag;
  /** true, wenn die gewünschte Sprachfassung fehlt und Deutsch gezeigt wird */
  ersatzfassung: boolean;
  daten: Eintrag['data'] & {
    reihenfolge: number;
    featured: boolean;
    inArbeit: boolean;
    kartenfarbe: 'rosa' | 'oliv' | 'salbei' | 'sand';
    bildschirm: 'hoch' | 'breit';
  };
}

const teile = (e: Eintrag) => {
  const [sprache, ...rest] = e.id.split('/');
  return { sprache, slug: rest.join('/') };
};

export async function ladeCaseStudies(sprache: Sprache): Promise<CaseStudy[]> {
  const alle = await getCollection('case-studies');
  const deutsch = alle.filter((e) => teile(e).sprache === 'de');

  return deutsch
    .map((de) => {
      const { slug } = teile(de);
      const uebersetzung = alle.find((e) => teile(e).sprache === sprache && teile(e).slug === slug);
      const eintrag = uebersetzung ?? de;
      return {
        slug,
        eintrag,
        ersatzfassung: !uebersetzung,
        daten: {
          ...eintrag.data,
          reihenfolge: de.data.reihenfolge ?? 999,
          featured: de.data.featured ?? false,
          inArbeit: de.data.inArbeit ?? false,
          kartenfarbe: de.data.kartenfarbe ?? 'rosa',
          bildschirm: de.data.bildschirm ?? 'hoch',
          cover: de.data.cover,
          coverAlt: eintrag.data.coverAlt ?? de.data.coverAlt,
        },
      };
    })
    .sort((a, b) => a.daten.reihenfolge - b.daten.reihenfolge);
}

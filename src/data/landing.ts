/**
 * Themen-Landingpages für die Fokus-Keywords. Jede Seite beantwortet eine konkrete Suche
 * ehrlich und verlinkt intern auf Pakete, Rechner, Check und Kontakt.
 */
export interface LandingPage {
  slug: string;
  keyword: string;
  title: string; // <title>
  description: string;
  eyebrow: string;
  heading: string; // H1
  intro: string;
  sections: { title: string; text: string; points?: string[] }[];
  faq: { question: string; answer: string }[];
  serviceName: string;
}

export const landingPages: LandingPage[] = [
  {
    slug: 'webdesign-thurgau',
    keyword: 'Webdesign Thurgau',
    title: 'Webdesign Thurgau: Websites für KMU aus der Region',
    description:
      'Webdesign aus dem Thurgau: schnelle, moderne Websites für KMU, Handwerker und Vereine. Persönlich, Fixpreis ab 750 CHF, Zahlung erst nach Abnahme.',
    eyebrow: 'Webdesign Thurgau',
    heading: 'Webdesign aus dem Thurgau, für deine Kunden in der Region.',
    intro:
      'Du suchst jemanden, der deine Website baut, erreichbar ist und deine Region kennt? Webron sitzt im Thurgau und baut schnelle, moderne Websites, die in der lokalen Suche gefunden werden.',
    sections: [
      {
        title: 'Warum ein Webdesigner aus der Region?',
        text: 'Weil kurze Wege die Arbeit einfacher machen. Wir treffen uns persönlich, kennen die Gemeinden und wissen, wonach deine Kunden in Steckborn, Frauenfeld, Weinfelden, Kreuzlingen oder Arbon suchen.',
        points: [
          'Persönliches Erstgespräch vor Ort, per Telefon oder Video',
          'Lokales SEO für deine Gemeinden und Regionen',
          'Ein fester Ansprechpartner statt Agentur-Pingpong',
        ],
      },
      {
        title: 'Was deine Website mitbringt',
        text: 'Jede Website wird individuell gestaltet, lädt schnell auf dem Handy und ist technisch so gebaut, dass Google sie gut versteht. Diese Seite hier ist das beste Beispiel.',
        points: [
          'Individuelles Design mit hochwertigen Animationen',
          'Kontaktformular mit Spam-Schutz ohne Google reCAPTCHA',
          'Grund-SEO: Titel, Beschreibungen, Sitemap, strukturierte Daten',
        ],
      },
      {
        title: 'Faire Konditionen',
        text: 'Du zahlst erst, wenn du die fertige Seite gesehen und abgenommen hast. Danach gehört sie dir, ohne Miete und ohne Abhängigkeit.',
      },
    ],
    faq: [
      {
        question: 'Wo im Thurgau bist du tätig?',
        answer:
          'Im ganzen Kanton, von Frauenfeld bis Kreuzlingen und Arbon, und darüber hinaus in der ganzen Schweiz. Gespräche gehen auch per Video.',
      },
      {
        question: 'Wie schnell ist meine Website online?',
        answer: 'Ein One-Pager oft in 1 bis 2 Wochen, grössere Seiten in 3 bis 6 Wochen, je nachdem, wie schnell Inhalte bereit sind.',
      },
    ],
    serviceName: 'Webdesign im Thurgau',
  },
  {
    slug: 'website-fuer-handwerker',
    keyword: 'Website für Handwerker',
    title: 'Website für Handwerker: mehr Anfragen, weniger Telefon',
    description:
      'Website für Handwerker in der Schweiz: Leistungen, Referenzen und Kontakt auf einen Blick. Lokal gefunden werden, Fixpreis ab 750 CHF, Zahlung nach Abnahme.',
    eyebrow: 'Website für Handwerker',
    heading: 'Eine Website für Handwerker, die Aufträge bringt.',
    intro:
      'Du hast volle Hände und keine Zeit für Technik. Wir bauen dir eine Website, die zeigt, was du kannst, in der Region gefunden wird und Anfragen sauber per Formular liefert.',
    sections: [
      {
        title: 'Was Kunden auf deiner Website suchen',
        text: 'Wer einen Schreiner, Maler oder Elektriker sucht, will schnell wissen: Macht der das? Ist der in meiner Nähe? Wie erreiche ich ihn? Genau darauf ist deine Website ausgerichtet.',
        points: [
          'Leistungen klar und verständlich beschrieben',
          'Einsatzgebiet und Kontakt sofort sichtbar',
          'Bilder deiner Arbeiten, schnell geladen auch auf dem Handy',
        ],
      },
      {
        title: 'Gefunden werden, wenn es brennt',
        text: 'Viele Aufträge beginnen mit einer Google-Suche wie «Sanitär Frauenfeld». Mit lokalem SEO und einem gepflegten Google Business Profil erhöhst du die Chance, dass du dort auftauchst.',
        points: ['Google Business Profil einrichten', 'Strukturierte Daten für Google', 'Schnelle Ladezeit als Ranking-Faktor'],
      },
      {
        title: 'Rechnet sich das?',
        text: 'Ein durchschnittlicher Auftrag bringt dir oft mehr als die Website kostet. Rechne es mit unserem Rechner selbst nach, ohne Versprechen, mit deinen Zahlen.',
      },
    ],
    faq: [
      {
        question: 'Muss ich die Texte selbst schreiben?',
        answer:
          'Nein. Du erzählst uns im Gespräch, was du machst, wir formulieren daraus klare Texte. Du prüfst und gibst frei.',
      },
      {
        question: 'Kann ich später selbst etwas ändern?',
        answer:
          'Kleine Änderungen machen wir für 25 CHF pauschal oder im Abo inklusive. So musst du dich nicht einarbeiten.',
      },
    ],
    serviceName: 'Websites für Handwerker',
  },
  {
    slug: 'seo-fuer-kmu',
    keyword: 'SEO für KMU',
    title: 'SEO für KMU: lokal bei Google gefunden werden',
    description:
      'SEO für KMU in der Schweiz: technisch saubere Websites, Google Business Profil und strukturierte Daten. Ehrlich, ohne Ranking-Garantien, mit klaren Preisen.',
    eyebrow: 'SEO für KMU',
    heading: 'SEO für KMU: gefunden werden, ohne Hokuspokus.',
    intro:
      'Suchmaschinenoptimierung muss nicht kompliziert oder teuer sein. Für die meisten KMU zählen drei Dinge: eine schnelle, saubere Website, ein gepflegtes Google Business Profil und klare Inhalte.',
    sections: [
      {
        title: 'Technisches SEO ist bei uns Standard',
        text: 'Jede Website von Webron ist schnell, mobilfreundlich und sauber strukturiert. Mit genau einer Hauptüberschrift, sprechenden Adressen, Sitemap und strukturierten Daten.',
        points: [
          'Schnelle Ladezeit und stabile Darstellung (Core Web Vitals)',
          'Saubere Überschriften, Titel und Beschreibungen',
          'Schema.org: LocalBusiness, Service, FAQ',
        ],
      },
      {
        title: 'Lokales SEO mit Google Business Profil',
        text: 'Für Suchen mit Ortsbezug zeigt Google oft zuerst die Karte. Ein vollständiges Profil mit Kategorien, Öffnungszeiten, Fotos und Bewertungen ist dort entscheidend.',
        points: ['Profil einrichten oder optimieren', 'Einheitliche Firmendaten (Name, Adresse, Telefon)', 'Tipps für mehr echte Bewertungen'],
      },
      {
        title: 'Ehrlich statt Versprechen',
        text: 'Niemand kann Platz 1 bei Google garantieren. Wir sorgen dafür, dass deine Seite die besten Voraussetzungen hat, und zeigen dir mit Care+ jeden Monat, wie sie sich entwickelt.',
      },
    ],
    faq: [
      {
        question: 'Wie lange dauert es, bis SEO wirkt?',
        answer:
          'Erste Effekte im Google Business Profil sieht man oft nach einigen Wochen, bei der normalen Suche dauert es meist einige Monate. Das hängt stark von der Konkurrenz ab.',
      },
      {
        question: 'Brauche ich Google Ads?',
        answer:
          'Nicht zwingend. Ads können sinnvoll sein, um schnell sichtbar zu sein. Sie laufen dann auf deinem eigenen Konto, das Budget bezahlst du direkt an Google.',
      },
    ],
    serviceName: 'SEO für KMU',
  },
];

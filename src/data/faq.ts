import { carePlans, changePrices, chf, packages } from './pricing';

/**
 * FAQ-Einträge. Die Antworten werden als HTML ausgegeben (nur einfache Tags verwenden)
 * und gleichzeitig als FAQPage-Schema (JSON-LD) für Google aufbereitet.
 */
export interface FaqItem {
  question: string;
  answer: string; // einfaches HTML
}

const [basic, standard, pro] = packages;
const [care, carePlus] = carePlans;

export const faq: FaqItem[] = [
  {
    question: 'Wem gehört die Website?',
    answer:
      'Dir. Nach der Zahlung bekommst du den kompletten Code und alle Rechte an den Inhalten, die du lieferst oder die wir für dich erstellen. Es gibt keine Miete und keine Abhängigkeit: Du kannst die Seite jederzeit selbst hosten oder von jemand anderem weiterbetreuen lassen.',
  },
  {
    question: 'Wer zahlt Domain, Google Ads und Tools?',
    answer:
      'Du, und zwar direkt auf deinen eigenen Konten. Domain, Google Business Profil, Werbebudget oder Tools laufen auf deinen Namen, wir bekommen nur Zugriff, um alles einzurichten. So bleibt alles in deiner Hand, auch wenn wir einmal nicht mehr zusammenarbeiten. Eine Domain kostet meist 10 bis 30 CHF pro Jahr.',
  },
  {
    question: 'Was kosten Änderungen?',
    answer: `Nach der Abgabe hast du ${changePrices.freeDays} Tage Zeit für ${changePrices.freeChanges} Gratis-Änderungen. Eine Änderung ist ein klar abgegrenzter Wunsch, zum Beispiel ein neuer Text oder ein anderes Bild, aber kein komplettes Redesign. Danach kostet eine kleine Änderung ${changePrices.small} CHF pauschal, eine mittlere ab ${changePrices.medium} CHF und grössere Arbeiten ${changePrices.hourly} CHF pro Stunde nach Offerte. Mit dem Abo ${care.name} (${care.monthly} CHF/Monat) ist eine kleine Änderung pro Monat schon dabei, mit ${carePlus.name} (${carePlus.monthly} CHF/Monat) sind es drei.`,
  },
  {
    question: 'Lohnt sich das für mein kleines Geschäft?',
    answer:
      'Das hängt davon ab, was dir ein neuer Kunde bringt. Rechne es mit unserem <a href="/#rechner">Rechner</a> selbst nach: Oft reichen wenige zusätzliche Aufträge, damit sich die Website bezahlt macht. Versprechen können wir dir keine bestimmte Anzahl Anfragen, aber wir sorgen dafür, dass du gefunden wirst, seriös wirkst und Interessenten dich einfach erreichen.',
  },
  {
    question: 'Wann muss ich bezahlen?',
    answer: `Erst nach der Abnahme. Du siehst die fertige Seite vorher auf einer passwortgeschützten Vorschau. Wenn du zufrieden bist, bekommst du die Rechnung, zahlbar innert ${changePrices.paymentDays} Tagen. Nach der Zahlung schalten wir die Seite live und übergeben dir den Code. Es gibt keine Vorauszahlung und keine Ratenzahlung.`,
  },
  {
    question: 'Was kostet eine Website bei Webron?',
    answer: `${basic.name} (One-Pager) ab ${chf(basic.price)} CHF, ${standard.name} (5–8 Seiten mit lokalem SEO) ab ${chf(standard.price)} CHF, ${pro.name} (10+ Seiten) ab ${chf(pro.price)} CHF. Alle Pakete enthalten Animationen, ein Kontaktformular und Grund-SEO. Die Preise sind in CHF, wir sind nicht MWST-pflichtig.`,
  },
  {
    question: 'Wie lange dauert es, bis meine Website online ist?',
    answer:
      'Ein One-Pager ist oft in 1 bis 2 Wochen fertig, grössere Seiten in 3 bis 6 Wochen. Am meisten Zeit spart es, wenn Texte und Bilder früh bereit sind. Wir helfen dir gern beim Formulieren.',
  },
  {
    question: 'Garantierst du mir Platz 1 bei Google?',
    answer:
      'Nein, und das kann seriös auch niemand. Wir bauen die Seite technisch sauber, schnell und mit lokalem SEO, damit Google sie gut versteht. Wo du am Ende stehst, hängt auch von deiner Konkurrenz, deinen Bewertungen und deinen Inhalten ab.',
  },
  {
    question: 'Brauche ich ein Abo?',
    answer: `Nein. Die Website gehört dir auch ohne Abo. ${care.name} und ${carePlus.name} sind freiwillig und lohnen sich, wenn du dich nicht selbst um Hosting, Updates und Backups kümmern möchtest.`,
  },
  {
    question: 'Arbeitest du auch ausserhalb des Thurgaus?',
    answer:
      'Ja. Wir sind im Thurgau zu Hause, arbeiten aber für Kunden in der ganzen Schweiz. Gespräche laufen persönlich, per Telefon oder per Video-Call.',
  },
];

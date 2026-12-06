// "Executive Briefing" – the narrated sales presentation on /briefing/.
// One source for three things: the narration sent to text-to-speech (`say`),
// the on-screen captions and transcript (`t`), and the cue that switches scenes.
//
// Each line: [caption, spoken form]. The spoken form is only given where it differs
// (numbers, units and abbreviations written the way they should be pronounced).
// A scene starts at its first line; `step` elements inside a scene appear line by line.
//
// Claim rules for this script (see README): effects are only stated with the EU-authorised
// wording for niacin and vitamin B6; everything else describes biology or the label.

const L = (t, say) => ({ t, say: say ?? t });

export const chapters = [
  {
    id: 'c1',
    title: '17 Uhr',
    scenes: [
      { id: 'clock', lines: [
        L('Es ist 17 Uhr.', 'Es ist siebzehn Uhr.'),
        L('Die wichtigste Entscheidung des Tages steht noch aus.'),
        L('Aber Ihre Energie ist schon aufgebraucht.'),
      ] },
      { id: 'will', lines: [
        L('Das ist kein Willensproblem.'),
        L('Und es liegt selten an zu wenig Disziplin.'),
      ] },
      { id: 'agenda', lines: [
        L('In den nächsten fünf Minuten sehen Sie, was dahintersteckt.'),
        L('Mit Quellen – und ohne Versprechen, die niemand halten kann.'),
      ] },
    ],
  },
  {
    id: 'c2',
    title: 'Das Muster',
    scenes: [
      { id: 'day', lines: [
        L('Schauen wir auf einen typischen Hochdrucktag.'),
        L('Sieben Uhr: der erste Kaffee. Die Kurve steigt.'),
        L('Zehn Uhr: der zweite. Noch ein Hoch.'),
        L('Nach dem Mittag der dritte – und der Ausschlag wird kleiner.'),
        L('Gegen 17 Uhr kippt die Kurve.', 'Gegen siebzehn Uhr kippt die Kurve.'),
        L('Der vierte Kaffee verschiebt den Einbruch. Er behebt ihn nicht.'),
      ] },
      { id: 'caffeine', lines: [
        L('Koffein überdeckt Müdigkeit. Energie liefert es nicht.'),
        L('Die Frage ist also: Wo entsteht Energie eigentlich?'),
      ] },
    ],
  },
  {
    id: 'c3',
    title: 'Der Mechanismus',
    scenes: [
      { id: 'cell', lines: [
        L('Energie entsteht in Ihren Zellen – genauer: in den Mitochondrien.'),
        L('Dafür braucht jede Zelle ein Coenzym namens NAD+.', 'Dafür braucht jede Zelle ein Coenzym namens N A D plus.'),
        L('Ohne NAD+ kann die Zelle Nährstoffe nicht in Energie umwandeln.', 'Ohne N A D plus kann die Zelle Nährstoffe nicht in Energie umwandeln.'),
      ] },
      { id: 'study', lines: [
        L('Und hier wird es interessant.'),
        L('Forscher haben NAD+ in menschlichen Hautproben gemessen – von Neugeborenen bis zu 77-Jährigen.', 'Forscher haben N A D plus in menschlichen Hautproben gemessen – von Neugeborenen bis zu Siebenundsiebzigjährigen.'),
        L('Das Ergebnis: Je älter die Spender, desto niedriger der NAD+-Gehalt.', 'Das Ergebnis: Je älter die Spender, desto niedriger der N A D plus Gehalt.'),
      ] },
      { id: 'precursors', lines: [
        L('Woraus bildet der Körper NAD+?', 'Woraus bildet der Körper N A D plus?'),
        L('Unter anderem aus zwei Bausteinen, die Sie über die Nahrung aufnehmen:'),
        L('Niacin – also Vitamin B3 – und die Aminosäure Tryptophan.', 'Niacin – also Vitamin B drei – und die Aminosäure Tryptophan.'),
      ] },
    ],
  },
  {
    id: 'c4',
    title: 'Was offiziell gilt',
    scenes: [
      { id: 'regulation', lines: [
        L('Bei Nahrungsergänzung wird viel behauptet.'),
        L('Deshalb halten wir uns an das, was in der EU offiziell zugelassen ist.'),
        L('Jede gesundheitsbezogene Aussage muss wissenschaftlich geprüft und in einer EU-Verordnung gelistet sein.'),
      ] },
      { id: 'claims', lines: [
        L('Für Niacin und Vitamin B6 stehen dort unter anderem diese Sätze:', 'Für Niacin und Vitamin B sechs stehen dort unter anderem diese Sätze:'),
        L('Sie tragen zu einem normalen Energiestoffwechsel bei.'),
        L('Sie tragen zur Verringerung von Müdigkeit und Ermüdung bei.'),
        L('Sie tragen zur normalen psychischen Funktion bei.'),
        L('Und zu einer normalen Funktion des Nervensystems.'),
      ] },
      { id: 'wording', lines: [
        L('Das sind keine Werbeversprechen. Das ist der Wortlaut der Verordnung.'),
      ] },
    ],
  },
  {
    id: 'c5',
    title: 'Das Protokoll',
    scenes: [
      { id: 'pillars', lines: [
        L('Trotzdem gilt: Ein Supplement allein löst das Problem nicht.'),
        L('Nachhaltige Leistung steht auf drei Säulen.'),
        L('Säule eins: Schlaf und Stressmanagement.'),
        L('Sechzig Minuten Abschaltroutine vor dem Schlafen, feste Zeiten und Erholungsblöcke im Kalender, die nicht verhandelbar sind.'),
        L('Säule zwei: Bewegung und Energie.'),
        L('Zwanzig bis dreißig Minuten intensives Training, drei- bis viermal pro Woche. Tageslicht am Morgen. Ausreichend trinken.'),
        L('Erst dann kommt Säule drei: gezielte Supplementierung.'),
      ] },
      { id: 'third', lines: [
        L('Ein Supplement ersetzt keinen Schlaf.'),
        L('Deshalb ist es Säule drei – nicht Säule eins.'),
      ] },
    ],
  },
  {
    id: 'c6',
    title: 'Die Formel',
    product: true,
    scenes: [
      { id: 'product', lines: [
        L('Für diese dritte Säule gibt es EnduNAD+.', 'Für diese dritte Säule gibt es Endu N A D plus.'),
        L('Zwei Kapseln täglich. Neun Inhaltsstoffe. Jede Menge steht auf dem Etikett.'),
      ] },
      { id: 'label', lines: [
        L('250 Milligramm Niacin pro Tagesdosis – das sind 1562 Prozent des Referenzwerts.', 'Zweihundertfünfzig Milligramm Niacin pro Tagesdosis – das sind eintausendfünfhundertzweiundsechzig Prozent des Referenzwerts.'),
        L('200 Milligramm L-Tryptophan.', 'Zweihundert Milligramm L-Tryptophan.'),
        L('2,8 Milligramm Vitamin B6 – 200 Prozent des Referenzwerts.', 'Zwei Komma acht Milligramm Vitamin B sechs – zweihundert Prozent des Referenzwerts.'),
        L('Dazu sechs weitere Inhaltsstoffe: Grüntee-Extrakt mit 60 Milligramm EGCG, Bockshornklee, Kamille, Traubenextrakt, Alpha-Liponsäure und Piperin.', 'Dazu sechs weitere Inhaltsstoffe: Grüntee-Extrakt mit sechzig Milligramm E G C G, Bockshornklee, Kamille, Traubenextrakt, Alpha-Liponsäure und Piperin.'),
        L('Zu einigen davon läuft aktuelle Forschung rund um den NAD+-Stoffwechsel. Die Quellen finden Sie unter diesem Video.', 'Zu einigen davon läuft aktuelle Forschung rund um den N A D plus Stoffwechsel. Die Quellen finden Sie unter diesem Video.'),
      ] },
      { id: 'open', lines: [
        L('Keine verdeckten Mischungen. Sie sehen jede Menge – Zeile für Zeile.'),
      ] },
    ],
  },
  {
    id: 'c7',
    title: 'Was wir nicht versprechen',
    scenes: [
      { id: 'not', lines: [
        L('Jetzt das, was Sie in den meisten Videos nicht hören.'),
        L('EnduNAD+ ist kein Medikament.', 'Endu N A D plus ist kein Medikament.'),
        L('Es ersetzt keine ärztliche Behandlung und keine gesunde Lebensweise.'),
        L('Und es ist keine Sofortlösung.'),
      ] },
      { id: 'honest', lines: [
        L('Wie schnell jemand einen Unterschied bemerkt, ist individuell.'),
        L('Ohne die ersten beiden Säulen bleibt jedes Supplement unter seinen Möglichkeiten.'),
        L('Wenn Sie in Behandlung sind oder Medikamente nehmen, sprechen Sie vorher mit Ihrem Arzt.'),
      ] },
    ],
  },
  {
    id: 'c8',
    title: 'So starten Sie',
    scenes: [
      { id: 'days', lines: [
        L('Wenn Sie es testen wollen, dann richtig.'),
        L('Eine Flasche enthält 60 Kapseln – das reicht für 30 Tage.', 'Eine Flasche enthält sechzig Kapseln – das reicht für dreißig Tage.'),
        L('Für ein belastbares Urteil brauchen Sie ein längeres Zeitfenster.'),
        L('Drei Flaschen decken 90 Tage ab. Sechs Flaschen 180 Tage.', 'Drei Flaschen decken neunzig Tage ab. Sechs Flaschen einhundertachtzig Tage.'),
      ] },
      { id: 'track', lines: [
        L('Notieren Sie einmal pro Woche drei Werte: Energie am Nachmittag, Konzentration und Schlafqualität.'),
        L('So entscheiden Sie nach Zahlen – nicht nach Gefühl.'),
        L('Den aktuellen Preis und die Garantiebedingungen sehen Sie auf der offiziellen Bestellseite.'),
      ] },
    ],
  },
  {
    id: 'c9',
    title: 'Der erste Schritt',
    scenes: [
      { id: 'close', lines: [
        L('Wer zwanzig Jahre auf hohem Niveau arbeiten will, braucht dafür selten mehr Willenskraft.'),
        L('Er braucht ein Protokoll.'),
      ] },
      { id: 'step', lines: [
        L('Schlaf. Bewegung. Und eine Formel, bei der Sie wissen, was drin ist.'),
        L('Den ersten Schritt finden Sie direkt unter diesem Video.'),
      ] },
    ],
  },
];

// Narration text for one chapter, exactly as sent to text-to-speech.
export const narration = (ch) => ch.scenes.flatMap((s) => s.lines.map((l) => l.say)).join(' ');

---
id: faq
title: "Häufige Fragen"
lang: de
status: draft
updated: 2026-12-20
# Source ids match story.md and methodology.md; extra sources for this page are listed below.
questions:
  - id: what-is-it
    q: "Was ist Helium-3?"
    a: >
      Eine leichte, seltene Form von Helium. Gewöhnliches Helium hat zwei
      Neutronen, Helium-3 hat eines. Auf der Erde ist es so selten, dass der
      Großteil als Nebenprodukt von Tritium entsteht, einem radioaktiven Gas, das
      langsam zu Helium-3 zerfällt.
    sources: [S9]

  - id: why-moon
    q: "Warum gibt es auf dem Mond Helium-3 und auf der Erde so wenig?"
    a: >
      Der Wind der Sonne trägt Helium-3 mit sich. Die Lufthülle und das
      Magnetfeld der Erde halten diesen Wind vom Boden fern, und Helium, das
      unsere Luft erreicht, entweicht langsam ins All. Der Mond hat keine Luft und
      kein globales Magnetfeld, also hat der Wind über Milliarden Jahre Helium-3
      in seinen Staub gedrückt.
    sources: [S1]

  - id: how-much
    q: "Wie viel gibt es?"
    a: >
      Unsere zentrale Schätzung liegt bei etwa {{t.central}} Tonnen in den
      obersten 3 Metern des Mondes unterhalb von 70° Breite, innerhalb einer
      Spanne von etwa {{t.low}} bis {{t.high}} Tonnen. Andere faire Wege, an
      dieselben Böden anzupassen, ergeben für den zentralen Wert
      {{t.rangeLo}} bis {{t.rangeHi}} Tonnen. Etwa {{highland}} % davon liegen
      in titanarmem Hochlandboden, wo die Schätzung auf Böden von
      {{fitSites}} Apollo-Stellen beruht. Oberhalb von 70° geben wir keine
      Schätzung an.
      Veröffentlichte Schätzungen für den ganzen Mond reichen von etwa 650.000 bis
      etwa 2,5 Millionen Tonnen, vor allem weil Studien unterschiedliche
      Bodentiefen annehmen. Es ist sehr dünn verteilt: Ein Kubikmeter
      Boden mit dem in Proben gemessenen Mittelwert von etwa 4 ppb enthält etwa
      0,007 Gramm (0,004 Gramm pro Tonne).
    sources: [M1, S1, S2, S5, S23]

  - id: how-sure
    q: "Wie sicher ist die Karte?"
    a: >
      Weniger sicher, als die Testergebnisse vermuten lassen, und das zeigen
      wir auch. Wir testen die Karte an Boden von {{fitN}} Landestellen, alle
      auf der Vorderseite, und zwar am Mittelwert der an jeder Stelle
      gemessenen Böden. Wird jede Stelle der Reihe nach aus der Anpassung
      herausgenommen, liegt die Karte dort um etwa {{looB1}} ppb daneben. Bei
      Chang'e-6, einer chinesischen Probe, die wir aus der Anpassung
      herausgehalten haben, liegt sie um {{e.ce6}} ppb daneben. Für Chang'e-5
      widersprechen sich zwei veröffentlichte Messungen (3,7 und 11,2 ppb),
      daher bewerten wir es noch nicht. Die Spanne enthielt alle
      {{cov.calN}} Landestellen und Chang'e-6, aber die Titankarten wurden an
      denselben Böden trainiert, und neun Stellen können nicht zeigen, wie
      oft eine Spanne zutrifft. Lesen Sie sie als wahrscheinlichen Bereich,
      nicht als Gewissheit. Oberhalb von 70° Breite zeigt die Karte nichts.
    sources: [M1, S23, S32, S46, S49]

  - id: where-best
    q: "Wo sind die besten Orte?"
    a: >
      Die dunklen, titanreichen Lavaebenen, vor allem das Meer der Ruhe (Mare
      Tranquillitatis) und der Ozean der Stürme (Oceanus Procellarum) auf der
      Vorderseite. Unser Modell setzt ihre Mitte bei etwa {{med.proc0}} bis
      {{med.tranq0}} ppb an; ein älteres veröffentlichtes Modell ergibt mehr
      als 20 ppb. Der einzige gemessene Boden im westlichen
      Procellarum, von Chang'e-5, ergab in einer Studie 3,7 ppb und in einer
      anderen 11,2 ppb. Unsere Karte folgt allein dem Titan: Der bisher einzige
      gemessene Boden der Rückseite (Chang'e-6) enthält Helium im Gleichschritt
      mit seinem Ilmenit, nicht mit dem zusätzlichen Sonnenwind, den die
      Rückseite erhält, und die Rückseite hat nur wenige solcher Ebenen. Die
      Pole sind eine offene Frage.
    sources: [M1, S5, S7, S32, S49, S46]

  - id: worth-mining
    q: "Lohnt sich der Abbau?"
    a: >
      Das weiß noch niemand. Helium-3 erzielt einen sehr hohen Preis, weil es
      knapp ist, und einige Käufer haben frühe Verträge unterzeichnet. Doch selbst
      in den reichsten Ebenen müssten Sie bei unserem mittleren Gehalt etwa
      {{dig.tranq}} Tonnen für ein Gramm abbauen. Eine Maschine, die bei Tageslicht 100 Tonnen
      pro Stunde abbaut, käme dort nur auf etwa 3 Kilogramm im Jahr.
      Ob sich das rechnen kann, ist nicht gezeigt.
    sources: [S22, E1, M1, S40]

  - id: price
    q: "Wie viel ist es wert?"
    a: >
      Es gibt keinen öffentlichen Marktpreis. Branchenschätzungen liegen bei etwa 1900 bis 2600 US-Dollar pro Liter Gas bei Normalbedingungen (Standardtemperatur und Standarddruck); 1 Kilogramm sind etwa 7400 bis 7500 Liter. Das US-Energieministerium, das Helium-3 verkauft, veröffentlicht keinen Preis pro Liter. Im Mai 2025 vereinbarte es, 3 Liter von Interlune zu etwa dem damaligen Marktpreis zu kaufen, nannte den Preis aber nicht. Interlune, ein Unternehmen, das es abbauen und verkaufen will, beziffert den Preis auf etwa 20 Millionen Dollar pro Kilogramm, das sind etwa 2700 Dollar pro Liter; dieser Wert ist die eigene Angabe von Interlune. Das sind Schätzungen und Angaben eines Unternehmens, keine Marktdaten.
    sources: [S16, S17]

  - id: power-earth
    q: "Könnte es die Erde mit Energie versorgen?"
    a: >
      Nicht in absehbarer Zeit, vielleicht nie. Dafür bräuchte es eine Art
      Fusionsreaktor, die es noch nicht gibt und die etwa dreimal heißer laufen
      müsste als die führenden Fusionsexperimente von heute. Eine Übersichtsarbeit
      kam zu dem Ergebnis, dass schon ein Zehntel des Weltstroms bedeuten würde,
      jedes Jahr etwa 500 Quadratkilometer des reichsten Bodens abzutragen.
    sources: [S1, E1]

  - id: clean
    q: "Ist Fusion mit Helium-3 sauber?"
    a: >
      Sauberer als manche Alternativen, aber nicht völlig sauber. Die
      Hauptreaktion erzeugt keine Neutronen, und Neutronen sind es, die
      Reaktorbauteile radioaktiv machen. Einige Nebenreaktionen zwischen
      Deuteriumatomen lassen sich aber nicht vermeiden, und diese erzeugen
      Neutronen.
    sources: [S1]

  - id: uses-today
    q: "Wofür wird es heute verwendet?"
    a: >
      Vor allem zum Kühlen und zum Nachweisen. Spezielle Kühlgeräte erreichen
      damit einen winzigen Bruchteil eines Grads über dem absoluten Nullpunkt, was
      viele Quantencomputer und Physikexperimente brauchen. Jedes Gerät enthält
      etwa 5 bis 40 Liter. Außerdem steckt es in Neutronendetektoren für
      Sicherheit und Forschung und in manchen medizinischen Lungenaufnahmen.
    sources: [S9, S14, S22b]

  - id: legal
    q: "Ist es legal, auf dem Mond Rohstoffe abzubauen?"
    a: >
      Das ist ungeklärt. Der Weltraumvertrag von 1967 besagt, dass kein Staat den
      Mond beanspruchen kann, regelt aber nicht eindeutig, ob Unternehmen
      Ressourcen entnehmen und verkaufen dürfen. Ein Vertrag von 1979 erklärt die
      Ressourcen des Mondes zum gemeinsamen Erbe der Menschheit, doch nur wenige
      Staaten sind ihm beigetreten. Ein US-Gesetz von 2015 erlaubt US-Bürgern, zu
      besitzen, was sie gewinnen, und 79 Staaten haben die Artemis Accords
      unterzeichnet, die eine ähnliche Sicht vertreten. Andere sehen das anders.
    sources: [S18, S19, S20, S23b]

  - id: who
    q: "Wer versucht, es zu gewinnen?"
    a: >
      Das Start-up Interlune hat Kaufverträge unterzeichnet, darunter 3 Liter für das US-Energieministerium bis April 2029. Die ersten Lieferungen könnten Helium-3 sein, das auf der Erde aus Helium abgetrennt wurde. Es will eine Kamera mit dem Lander Griffin-1 zum Mond schicken (frühestens Januar 2027) und 2028 einen kleinen Gewinnungstest. Magna Petra will Helium-3 mit einem Instrument der NASA auf einem Lander von ispace messen, jetzt Mission 4 oder später (etwa 2029). Chinesische Fachleute untersuchen es in Boden von Chang'e-5. Auf dem Mond hat noch niemand welches gewonnen.
    sources: [S21, S24b, S25b, S26b, S48]

  - id: harm
    q: "Würde der Abbau dem Mond schaden?"
    a: >
      Er würde große Flächen des Oberflächenbodens umwühlen, der zugleich ein
      Archiv der Geschichte der Sonne ist. Staub, den Maschinen und Lander
      aufwirbeln, könnte andere Missionen und historische Orte wie die
      Landestellen von Apollo beschädigen. Die NASA hat Empfehlungen veröffentlicht,
      Abstand zu diesen Orten zu halten, doch sie sind für niemanden bindend.
    sources: [S27b]

  - id: other-gases
    q: "Würde man noch etwas anderes aus dem Boden gewinnen?"
    a: >
      Ja, und davon weit mehr. Pro Kilogramm Helium-3 setzt das Erhitzen des
      Bodens auch etwa 6 Tonnen Wasserstoff, 3 Tonnen gewöhnliches Helium und 3
      Tonnen Wasser frei, dazu einige Kohlenstoff- und Stickstoffgase. Auf dem
      Mond könnten diese nützlicher sein als das Helium-3 selbst, zum Beispiel als
      Raketentreibstoff.
    sources: [S22]

  - id: data
    q: "Woher stammen Ihre Daten, und darf ich sie nutzen?"
    a: >
      Aus veröffentlichter Forschung: Laborergebnisse an Proben von Apollo und
      Luna sowie Karten, die NASA, JAXA und andere aus Mondorbitern erstellt haben.
      Jede Ebene verlinkt auf ihre Quellen und auf unsere Methodenseite. Unsere
      Karten und Daten können Sie herunterladen und unter einer Creative Commons
      Namensnennung-Lizenz weiterverwenden, sofern Sie uns und die ursprünglichen
      Missionen nennen.
    sources: [M1]
---

# Quellen

Die Kennungen M1, E1, S1, S2, S3, S5, S9, S10, S22, S23, S25 und S48 sind in story.md aufgeführt; S4, S6, S8, S12 bis S14, S24 und S26 bis S53 in methodology.md. Weitere Quellen für diese Seite:

- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). *Geophysical Research Letters* 26(3), 385 bis 388. https://doi.org/10.1029/1998GL900305 (höchste Werte in den Maria der Rückseite und in titanreichen Maria der Vorderseite).
- **S16** Pressemitteilung von Interlune (2025-05-07). US Department of Energy buys helium-3 from Interlune. https://www.interlune.space/press-release/u-s-department-of-energy-buys-helium-3-from-u-s-space-resources-company-interlune-in-historic-agreement ; Preis von 20 Millionen Dollar pro Kilogramm, eine Angabe von Interlune (CEO Rob Meyerson, berichtet vom CIM Magazine, 2025-09-25): https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/. 20 Millionen ÷ 7430 Liter pro kg sind etwa 2700 Dollar pro Liter.
- **S17** Schätzungen für Großmengen: 1900 bis 2600 Dollar pro Liter (PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/ ; 2000 bis 2500 Dollar pro Liter (Pulsar Helium, mit dem DOE Isotope Program der USA als Quelle, undatiert, gelesen 2026-12-19), https://pulsarhelium.com/he-hub/about-he/ ; etwa 2500 Dollar pro Liter (Edelgas Group, CIM Magazine, 2025-09-25), https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/ ; das DOE Isotope Program veröffentlicht keinen Preis pro Liter (gelesen 2026-12-20), https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 ; das DOE vereinbarte im Mai 2025, 3 Liter von Interlune "at approximately today's commercial market price" zu kaufen, Preis nicht genannt (Inside Outer Space, 2026-03-19), https://www.leonarddavid.com/?p=48064 . Liter Gas bei Normalbedingungen, etwa 7400 bis 7500 pro Kilogramm. Als "Schätzung" gekennzeichnet.
- **S18** Weltraumvertrag (Outer Space Treaty, 1967), Artikel II. United Nations Office for Outer Space Affairs. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outerspacetreaty.html
- **S19** US Commercial Space Launch Competitiveness Act, Public Law 114-90 (2015), Title IV, 51 U.S.C. 51303. https://www.congress.gov/bill/114th-congress/house-bill/2262
- **S20** NASA, Artemis Accords. https://www.nasa.gov/artemis-accords/ (79 Unterzeichner laut einer NASA-Mitteilung vom 2026-12-13).
- **S21** Verträge von Interlune: DOE Isotope Program, 3 Liter bis April 2029 (2025-05-07); Maybell Quantum, einige tausend Liter pro Jahr von 2029 bis 2035 (2025-05-07); Bluefors, bis zu 10.000 Liter pro Jahr von 2028 bis 2037 (2025-09-16). https://www.interlune.space/press-release/interlune-announces-maybell-quantum-as-first-commercial-customer-to-buy-helium-3
- **S22b** Congressional Research Service (2011). The helium-3 shortage: supply, demand, and options for Congress, R41419 (medizinische Lungenbildgebung, Neutronendetektoren). https://www.everycrsreport.com/files/20111006_R41419_7303f1d7c70786db47dd2aa18ba24f7a85e9c23d.html
- **S23b** Mondvertrag (Moon Agreement, 1979). United Nations Office for Outer Space Affairs. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/moon-agreement.html (etwa 17 Vertragsstaaten; die USA, China und Russland gehören nicht dazu).
- **S24b** Multispektralkamera von Interlune auf dem FLIP-Rover von Astrolab, Astrobotic Griffin-1 (2025-08-05): https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; von der NASA finanzierte Nutzlast von Interlune auf einem kommerziellen Lander 2028 (2026-05-04): https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1 ist frühestens für Januar 2027 geplant (NASA und Voyager, Ende 2026, über Wikipedia, gelesen 2026-12-19): https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S25b** Magna Petra und ispace: das Massenspektrometer MSOLO der NASA auf einem Mikrorover von ispace zur Messung von Helium-3 (2025-10-03), https://ispace-inc.com/wp-content/uploads/2025/10/20251003-MagnaPetra_ispace.pdf ; von Mission 3 auf Mission 4 oder später verschoben, geplant für 2029 (Ergebniskonferenz von ispace, 2026-08-12), https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S26b** Chinesische Akademie der Wissenschaften (2026-07-24), Pressebericht. Helium-3 in Bläschen im Boden von Chang'e-5 eingeschlossen; die Studie ist S13 in der Methodik. https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S27b** NASA (2011). NASA's recommendations to space-faring entities: how to protect and preserve the historic and scientific value of U.S. government lunar artifacts. https://www.nasa.gov/pdf/617743main_NASA-USG_LUNAR_HISTORIC_SITES_RevA-508.pdf

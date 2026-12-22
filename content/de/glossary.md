---
id: glossary
title: "Glossar"
lang: de
status: draft
updated: 2026-12-22
# Each term: `plain` is shown by default; `science` is the optional "for scientists" line.
# Source ids refer to the source lists in story.md, methodology.md and faq.md.
terms:
  - term: "Helium-3 (He-3, ³He)"
    plain: "Eine leichte, seltene Form von Helium mit einem Neutron statt zwei."
    science: "Stabiles Isotop mit 2 Protonen und 1 Neutron, molare Masse 3,016 g/mol; etwa 7430 Liter Gas unter Normbedingungen pro Kilogramm."

  - term: "Helium-4 (⁴He)"
    plain: "Das gewöhnliche Helium aus Partyballons und mit Abstand die häufigste Form."
    science: "Im Sonnenwind liegt ³He/⁴He je nach Messung bei etwa 3,75 bis 4,64 × 10⁻⁴, bezogen auf die Teilchenzahl; Genesis ergibt 4,64 × 10⁻⁴ (S3, S50)."

  - term: "Isotop"
    plain: "Eine von mehreren Varianten desselben Elements, die sich nur im Gewicht unterscheiden."
    science: "Nuklide mit gleicher Protonenzahl Z und unterschiedlicher Neutronenzahl N."

  - term: "Sonnenwind"
    plain: "Ein stetiger Strom geladener Teilchen, den die Sonne ins All bläst."
    science: "Überwiegend Protonen, He/H etwa 0,04 nach Teilchenzahl; ³He macht etwa 0,002 % der Atomkerne im Sonnenwind aus (S1, S22)."

  - term: "Implantation"
    plain: "Wie Teilchen des Sonnenwinds in der äußeren Haut winziger Staubkörner stecken bleiben."
    science: "Ionen des Sonnenwinds kommen in den äußeren 14 bis 32 nm der Körner zum Stehen; feine Körner mit mehr Oberfläche pro Gramm tragen daher den Großteil des Gases (S22)."

  - term: "Regolith"
    plain: "Die lose Schicht aus Staub und zerbrochenem Gestein, die den Mond bedeckt."
    science: "Etwa 4 bis 8 m dick auf den Maria (4,4 bis 8,1 m) und etwa 10 m im Hochland (S23); eine kraterbasierte Karte von 2026 ergibt etwa 4 m und 6 m (S39). Mittlere Korngröße etwa 60 µm (S1)."

  - term: "Mare (Plural: Maria)"
    plain: "Eine dunkle, flache Ebene auf dem Mond aus alter, erstarrter Lava."
    science: "Basaltische Lavaebenen, die etwa 16 % der Mondoberfläche bedecken, überwiegend auf der Vorderseite (S12)."

  - term: "Hochland"
    plain: "Die hellen, älteren, stark verkraterten Teile des Mondes."
    science: "Feldspatreiche (anorthositische) Kruste mit wenig TiO₂; Hochlandböden von Apollo 16 enthalten im Mittel etwa {{s.a16.m}} ppb ³He."

  - term: "Ilmenit"
    plain: "Ein dunkles Mineral aus Eisen, Titan und Sauerstoff, das Helium gut festhält."
    science: "FeTiO₃. Hält laut einer veröffentlichten Studie 10- bis 100-mal mehr implantiertes He zurück als Pyroxen, Olivin oder Plagioklas (S25); einen Labortest hinter dieser Zahl haben wir nicht gefunden. Die Reihenfolge der Rückhaltung ist im Boden von Chang'e-5 bestätigt (S32), und das Team, das den Boden von Chang'e-6 gemessen hat, berichtet, dass Ilmenit eine entscheidende Rolle dabei spielt, wie viel Helium dieser Boden enthält (S46)."

  - term: "Titandioxid (TiO₂)"
    plain: "Der Titananteil im Boden, auf unserer Karte als Hinweis darauf genutzt, wo Ilmenit liegt."
    science: "In Gewichtsprozent. Das Helium-3-Modell verwendet den Mittelwert zweier Karten des Kaguya Multiband Imager (Yang et al. 2023; Zhang et al. 2023), beide an zurückgebrachten Böden trainiert; die Titanebene auf der Karte ist LROC WAC (Sato et al. 2017). Ein Stellvertreter für Ilmenit, keine direkte Messung davon."

  - term: "Reife"
    plain: "Wie lange ein Stück Boden an der Oberfläche der Sonne ausgesetzt war."
    science: "Aus der Umlaufbahn als optischer Reifeindex gemessen (OMAT; niedriger heißt reifer). Als Kontext gezeigt; {{model}} verwendet ihn nicht."

  - term: "Umwälzung (Gardening)"
    plain: "Das langsame Durchmischen der obersten Mondschicht durch Einschläge kleiner Meteoriten."
    science: "Umwälzung durch Einschläge, die implantierte Gase in den oberen 2 bis 3 m auf annähernd gleichem Niveau hält (S1, S2)."

  - term: "Magnetschweif"
    plain: "Der lange Schweif des Erdmagnetfelds, der den Mond jeden Monat einige Tage lang vom Sonnenwind abschirmt."
    science: "Der Mond befindet sich in jedem 29,5-tägigen Umlauf rund um Vollmond etwa 4,5 Tage darin und trifft während eines Teils dieser Zeit noch auf die Plasmaschicht (Hapgood 2007, S44). Die erste Version von LHA-1 gab der Mitte der Vorderseite das 0,65-Fache der Fluenz der Rückseite; die Proben konnten das nicht bestätigen, und der Boden von Chang'e-6 spricht gegen die zusätzliche Fluenz auf der Rückseite (S46), daher hat {{model}} keinen Fluenzterm."

  - term: "Fluenz"
    plain: "Die Gesamtzahl der Teilchen, die im Lauf der Zeit auf eine Fläche getroffen sind."
    science: "Über die Zeit integrierter Fluss. Die erste Version von LHA-1 verwendete eine normierte Fluenz, die mit cos(Breite) abnimmt und auf der Vorderseite geringer ist; seit LHA-1.2 hat das Modell keinen Fluenzterm."

  - term: "ppb (parts per billion)"
    plain: "Eine Art, etwas sehr Seltenes zu zählen: 1 ppb heißt 1 Gramm in je 1000 Tonnen."
    science: "In diesem Atlas immer nach Masse (ng/g), nie nach Volumen oder Atomzahl."

  - term: "Inventar"
    plain: "Unsere Schätzung des gesamten Helium-3 im Boden eines bestimmten Gebiets."
    science: "Konzentration × Schüttdichte × Tiefe × Fläche. Der Atlas verwendet 1660 kg/m³ und 3 m, damit entspricht 1 ppb etwa 5 mg pro m² (S1, S33). {{model}}, oberste 3 m, Mond unterhalb von {{maxLat}}°: etwa {{t.low}} t (niedrig), {{t.central}} t (zentral), {{t.high}} t (hoch); {{t.rangeLo}} bis {{t.rangeHi}} t für den zentralen Wert über die vertretbaren Titanbeziehungen hinweg; etwa {{highland}} % der zentralen Menge in titanarmen Zellen (meist Hochland); keine Schätzung oberhalb von {{maxLat}}°."

  - term: "Schüttdichte"
    plain: "Wie viel ein bestimmtes Volumen losen Bodens wiegt, einschließlich der Luftlücken."
    science: "1660 kg/m³ ist der Mittelwert für Mondregolith in 0 bis 60 cm Tiefe (Carrier et al. 1991); die Dichte nimmt mit der Tiefe zu (S33)."

  - term: "LHA-1"
    plain: "Der Name unseres Helium-3-Modells, damit Sie immer wissen, welche Version eine Karte erstellt hat."
    science: "Version {{model}}: C = {{fx.c0}} + {{fx.c1}}·TiO₂, zwischen Stellen angepasst an {{fitSoils}} Gesamtböden von {{fitSites}} Apollo-Stellen, mit Titan von Kaguya; Leave-one-site-out-Fehler {{looB}} ppb an {{fitN}} Landestellen, bewertet an Mittelwerten der Gesamtböden. Die Anpassung innerhalb der Stellen ({{fx.r0}} + {{fx.r1}}·TiO₂) ist die erklärte Alternative (Methodik)."

  - term: "Spanne"
    plain: "Der niedrige und der hohe Wert, zwischen denen die wahre Zahl wahrscheinlich liegt."
    science: "Pro Zelle: der zentrale Wert plus und minus das 1,645-Fache von s, wobei s die Streuung der Stellenmittelwerte, die Unsicherheit der angepassten Geraden, die Unsicherheit des Titans und den Abstand zur alternativen Beziehung zusammenfasst; das untere Ende liegt bei mindestens {{floor}} ppb, dem niedrigsten gemessenen Stationsmittelwert. Als 90-%-Spanne gebaut; neun Teststellen können nicht bestätigen, dass sie in 90 % der Fälle zutrifft."

  - term: "Dauerhaft beschattete Region (PSR)"
    plain: "Eine Stelle in Polnähe, meist ein Kraterboden, die nie Sonnenlicht erreicht."
    science: "Insgesamt etwa 31.000 km² (McGovern et al. 2013, nach S1), mit gemessenen Temperaturen unter 40 K."

  - term: "Kältefalle"
    plain: "Ein Ort, so kalt, dass dort ankommende Gase gefrieren und bleiben können."
    science: "Ob das sehr flüchtige Helium in kaltem polarem Regolith besser zurückgehalten wird, ist nicht bekannt (S1); der Atlas gibt oberhalb von {{maxLat}}° Breite keine Schätzung für Helium-3 an."

  - term: "Fernerkundung"
    plain: "Den Mond aus der Umlaufbahn mit Kameras und anderen Instrumenten untersuchen, statt ihn zu berühren."
    science: "Hier vor allem multispektrale Reflexion (TiO₂, FeO, Reife) und Laseraltimetrie (Höhe, Hangneigung, Sonnenlicht)."

  - term: "Probenrückführung"
    plain: "Eine Mission, die echten Mondboden zur Erde bringt, damit Labore ihn messen können."
    science: "Apollo 11 bis 17, Luna 16, 20 und 24, Chang'e-5 (2020) und Chang'e-6 (2024, Rückseite). LHA-1 ist an Böden der 6 Apollo-Orte angepasst und an den 9 Orten von Apollo und Luna geprüft; Chang'e-5 und Chang'e-6 bleiben als Prüfung außen vor."

  - term: "Flüchtige Stoffe (Volatile)"
    plain: "Stoffe, die beim Erhitzen leicht zu Gas werden, etwa Wasserstoff, Helium und Wasser."
    science: "Zu den flüchtigen Stoffen aus dem Sonnenwind im Regolith gehören H, He, C und N; die meisten gasen zwischen 300 und 900 °C aus (S1)."

  - term: "Gewinnung"
    plain: "Das eingeschlossene Gas aus dem Boden holen, meist durch Erhitzen."
    science: "Etwa 50 % des ³He werden bis 500 °C freigesetzt, 80 bis 90 % bei 700 °C und etwa 95 % bis 800 °C (S22, S34). Freisetzung durch Zerkleinern oder Rühren wird untersucht, ist an echtem Mondboden aber nicht belegt."

  - term: "Aufbereitung"
    plain: "Den Boden sieben, damit man nur den feinen Staub erhitzt, in dem das meiste Helium steckt."
    science: "Wer nur Körner feiner als 50 µm behält, behält etwa 45 % der Masse und etwa 90 % des He (S22, S34)."

  - term: "Prospektionswert"
    plain: "Eine Bewertung von 0 bis 100, wie gut ein Ort für den Abbau aussieht, nach Regeln, die Sie ändern können."
    science: "Gewichteter Mittelwert linear skalierter Faktoren (Gehalt, Tiefe, Gelände, gemessene Probe in der Nähe, Erdkontakt, Sonnenlicht) nach Ausschlussgrenzen für bearbeitbaren Boden, Gestein und Tiefe; kein Wert, wo ³He nicht geschätzt wird, etwa oberhalb von {{maxLat}}° (Methodik, Abschnitt 9). Nicht validiert und keine Ressourcenschätzung."

  - term: "Entmischungskryostat"
    plain: "Ein Gerät, das mithilfe von Helium-3 Dinge auf einen winzigen Bruchteil eines Grads über dem absoluten Nullpunkt kühlt."
    science: "Erreicht mit einem ³He/⁴He-Gemisch Temperaturen im Millikelvinbereich. Jedes Gerät enthält etwa 5 bis 40 Liter ³He, die im Kreislauf geführt und nicht verbraucht werden (S14)."

  - term: "D-He3-Fusion"
    plain: "Eine Form der Kernfusion, die Deuterium (schweren Wasserstoff) mit Helium-3 verschmilzt und weniger radioaktiven Abfall erzeugt."
    science: "D + ³He → ⁴He + p + 18,35 MeV, etwa 163 MWh Wärme pro Gramm ³He. Läuft am besten nahe 60 keV, etwa drei- bis fünfmal so heiß wie D-T, und D-D-Nebenreaktionen erzeugen trotzdem einige Neutronen (S1, S62, E1)."

  - term: "Tritium"
    plain: "Eine radioaktive Form von Wasserstoff, die langsam zu Helium-3 zerfällt; die wichtigste Quelle für Helium-3 auf der Erde."
    science: "Halbwertszeit 12,3 Jahre. In den USA wird ³He aus gelagertem Tritium an der Savannah River Site gewonnen und vom DOE Isotope Program verkauft (S9)."
---

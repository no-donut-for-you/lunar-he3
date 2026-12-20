---
id: methodology
title: "So entsteht die Karte"
lang: de
status: draft
updated: 2026-12-20
model: "{{model}}"
---

# So entsteht die Karte

## Kurz gesagt

Niemand hat Helium-3 auf dem ganzen Mond gemessen. Laborwerte von 9 Landestellen der Apollo- und Luna-Missionen dienen dazu, die Karte abzustimmen, alle auf der Seite, die der Erde zugewandt ist. Auch Böden von Chang'e-5 und Chang'e-6 wurden gemessen, ihre Werte stecken aber noch nicht in unserer Anpassung. Überall sonst schätzen wir.

Unser Modell {{model}} liest Helium-3 aus einem einzigen Hinweis: Titan, aus der Umlaufbahn kartiert. Böden, die reich am Titanmineral Ilmenit sind, halten Helium am besten. Die vorige Version, {{prevModel}}, nahm einen zweiten Hinweis hinzu, nämlich wie viel Sonnenwind ein Ort abbekommt, und gab der Rückseite dadurch mehr Helium als der Vorderseite. Die Proben haben das nie gestützt, und der bisher einzige gemessene Boden der Rückseite (Chang'e-6) enthält Helium im Gleichschritt mit seinem Ilmenit. Diese Version bleibt deshalb nur noch als Alternative und innerhalb der Spanne erhalten.

Wie weit kann sie danebenliegen? An den {{fitN}} Landestellen, jede der Reihe nach aus der Anpassung herausgenommen, liegt die Karte um etwa {{looB1}} ppb daneben. Bei Chang'e-6, dem einzigen neuen Ort, den wir bewerten können, liegt sie um {{e.ce6}} ppb daneben (etwa das {{s.ce6.ratio}}-Fache des Messwerts). Für Chang'e-5 widersprechen sich zwei veröffentlichte Messungen (3,7 und 11,2 ppb), daher bewerten wir es nicht, bis eine dritte Messung die Frage klärt.

Was die Spanne bedeutet: Im selben fairen Test fielen {{cov.cal}} von {{cov.calN}} Landestellen in ihre Spanne (etwa {{cov.calPct}} %), und Chang'e-6 fiel heraus. Lesen Sie die Spanne als Wahrscheinlichkeit von etwa drei Vierteln, nicht als Gewissheit. Das untere Ende der Spanne fällt nie unter {{floor}} ppb, einen Wert, den wir annehmen. Oberhalb von 70° Breite zeigt die Karte nichts.

## Technische Beschreibung

### 1. Was kartiert wird

| Größe | Symbol | Einheit |
|---|---|---|
| ³He-Konzentration im durchmischten oberen Regolith | C | ppb nach Masse (ng/g) |
| Unteres und oberes Ende der Spanne | C_low, C_high | ppb nach Masse |
| Qualitätscode (welche Titanquelle) | Q | 0, 1 (leer oberhalb von 70°) |
| Alternative Version A, mit Fluenz des Sonnenwinds | C_A | ppb nach Masse |
| ³He pro Fläche bis 3 m Tiefe | I | g/m² (1 g/m² = 1 t/km²) |
| Inventar einer Region | M = Σ I · A_cell | Tonnen |

### 2. Modell {{model}}

LHA-1 ging vom Aufbau von Fa und Jin (2007) [S5] und Johnson et al. (1999) [S7] aus: ³He steigt linear mit TiO₂ und skaliert mit der Fluenz des Sonnenwinds, die ein Ort erhält. Die ursprünglichen Koeffizienten von Fa und Jin sind nicht frei verfügbar, daher passt LHA-1 eigene Koeffizienten an offene, veröffentlichte Werte der Landestellen an [S23], und zwar an das TiO₂, das die Karte selbst an jedem Probenort liest, sodass die folgenden Statistiken die Karte so beschreiben, wie sie veröffentlicht ist. Seit Version 1.2 ist die zentrale Karte die Anpassung ohne Fluenzterm (B); die Version mit Fluenz (A) bleibt als erklärte Alternative und als Teil der Spanne erhalten (Abschnitt 13).

**Schritt 1. Titan, T (Gew.-%).** Eine Mischung aus LROC WAC TiO₂ [S26], gemittelt auf 16 Pixel pro Grad, und TiO₂ aus dem Gammaspektrometer von Lunar Prospector (Prettyman et al. 2006) [S28]. Unter 2 Gew.-% liefert das WAC-Produkt nur einen Platzhalter (seine Hersteller geben an, dass Schwankungen unterhalb dieser Nachweisgrenze nicht der tatsächlichen Häufigkeit entsprechen), daher verwendet die Mischung ab 2,5 Gew.-% nur WAC, bis 1,5 Gew.-% nur Lunar Prospector und dazwischen eine lineare Mischung, deren Gewicht leicht geglättet ist, damit keine Naht sichtbar wird. Zwischen 68° und 70° Breite geht sie in Lunar Prospector über. Untergrenze 0,3 Gew.-%. Jede Zelle trägt einen Qualitätscode: 0 = überwiegend WAC, 1 = überwiegend Lunar Prospector (WAC nahe oder unter der Nachweisgrenze). Oberhalb von 70° Breite ist jede Helium-3-Ebene leer, auch der Qualitätscode.

**Schritt 2. Normierte Fluenz des Sonnenwinds, Fn (0 bis 1), nur für die Alternative A.** Es sei λ die Breite und p der Winkelabstand in Länge vom Meridian des subterrestrischen Punkts, also des Punkts, über dem die Erde im Zenit steht (0 bis π, im Bogenmaß). Nach Fa und Jin (2007), ausgeschrieben bei Shukla et al. (2020, Gl. 4) [S5, S24], ist der Anteil des nach Sonnenwinkel gewichteten Flusses einer Lunation, der nicht im Magnetschweif verloren geht, g(p)/2:

```
g(p) = 2 + sin(p - fπ) - sin(p + fπ)    if p <= π(0.5 - f)
g(p) = 1 + sin(p - fπ)                  if π(0.5 - f) < p <= π(0.5 + f)
g(p) = 2                                if p > π(0.5 + f)
Fn   = cos(λ) · (2 - s · (2 - g(p))) / 2
```

- f = 4,5 / 29,53 = 0,152: Der Mond verbringt in jeder Lunation rund um Vollmond etwa 4,5 Tage im Magnetschweif der Erde (Hapgood 2007) [S44]. Veröffentlichte Durchquerungszeiten reichen von etwa 4 bis 6 Tagen (die NASA nennt etwa sechs [S8]); 4,5 Tage ist der Wert von Hapgood, und Shukla et al. (2020) testen f von 0,14 bis 0,27 [S24].
- s = 0,77: der Anteil des Flusses, den der Schweif abblockt, während der Mond darin steht (unsere eigene Herleitung, kein Wert von Hapgood). Im Schweif trifft der Mond noch etwa 25 der rund 108 Stunden auf die Plasmaschicht (Hapgood 2007 nennt 10 bis 40 Stunden pro Monat) [S44].
- Die entfallenden Tage sind jene, an denen die Sonne hoch über der Mitte der Vorderseite steht, daher fallen sie in einer nach Sonnenwinkel gewichteten Summe stark ins Gewicht. Das Ergebnis ist Fn = 0,65 in der Mitte der Vorderseite und 1,00 am Äquator der Rückseite.

Die Proben können diese Abschirmung nicht eingrenzen. Eine Neuanpassung von A mit s von 0 (keine Abschirmung) bis 1 (volle Abschirmung) ergibt Leave-one-out-Fehler von 2,68 bis 3,67 ppb, am besten ganz ohne Abschirmung, und B, ganz ohne Fluenzterm, schneidet noch besser ab ({{looB}} ppb). Deshalb nutzt {{model}} B als zentrale Karte. A behält s = 0,77, weil die Physik des Magnetschweifs eine gewisse Abschirmung verlangt. Der Boden von Chang'e-6 ist ein zweiter Hinweis gegen die zusätzliche Fluenz auf der Rückseite: Zhang et al. (2026) finden dort etwa 2,5-mal weniger Helium als in Boden von Chang'e-5 aus demselben Labor, passend zum Ilmenit (etwa 2,8-mal weniger) und nicht zum zusätzlichen Sonnenwind, den das Modell der Rückseite gibt (Abschnitt 12) [S46, S49].

**Schritt 3. Konzentration (Zentralwert, Kalibrierung B).**

```
C = {{fx.B0}} + {{fx.B1}} · T
```

B hat keinen Term für Breite oder Fluenz. Es nimmt an, dass die Rückhaltung von Helium-3 zwischen 26° (Apollo 15, der höchste Probenort) und 70° nicht mit der Breite abnimmt. Keine Probe prüft das; die Alternative A fällt mit cos(Breite), und zwischen 60° und 70° liest B etwa das Doppelte von A (Abschnitt 8).

**Schritt 4. Zwei alternative Versionen für die Spanne.**

| Version | Formel | Grundlage |
|---|---|---|
| B, {{model}} (zentral) | {{fx.B0}} + {{fx.B1}}·T | Angepasst an {{fitN}} Werte von Landestellen mit dem TiO₂ der Karte [S23] |
| A, mit Fluenz (zentral in {{prevModel}}) | ({{fx.A0}} + {{fx.A1}}·T) · Fn / {{fx.fRef}} | Dieselben {{fitN}} Orte; {{fx.fRef}} ist das mittlere Fn der sechs Apollo-Landestellen. Als eigene Ebene veröffentlicht, he3_alt_a |
| C, Ding et al. 2023 | 1.379 + 1.072·T | Veröffentlichte Anpassung an Böden von Apollo 12, 14, 15, 16, 17, R² = 0,81 [S25] |

**Schritt 5. Spanne.** In jeder Zelle:

```
w      = {{w}} ppb + 1 ppb × L   (L = Anteil von Lunar Prospector an der TiO₂-Mischung, 0 bis 1)
C_low  = min(A, max({{floor}}, min(A, B, C) - w))
C_high = max(A, B, C) + w
```

{{w}} ppb ist der größere der beiden Leave-one-out-Fehler (Wurzel des mittleren Fehlerquadrats) an den {{fitN}} Orten (A {{looA}} ppb, B {{looB}} ppb, Abschnitt 5), damit die Spanne nicht schrumpft, nur weil die zentrale Version gewechselt hat. Das zusätzliche ppb, voll dort, wo nur Lunar Prospector verwendet wird, spiegelt das grobe Titan von Lunar Prospector wider (etwa 60 km). Das untere Ende schließt A immer ein.

**Die Untergrenze von {{floor}} ppb ist eine Annahme.** Ohne sie fiele das untere Ende in weiten Teilen des Hochlands auf 0 ppb, einen Wert, den kein Mondboden je gezeigt hat. {{floor}} ppb ist der niedrigste Wert eines Orts im Kalibrierdatensatz (Apollo 16, 1,4 ppb) mal das niedrigste Verhältnis einer einzelnen Gesamtbodenanalyse zum Mittel ihres Orts, das wir gefunden haben (Chang'e-5, 2,53 gegenüber 3,74 ppb, Li et al. 2023) [S23, S32]. Sie ist keine Messung. Das untere Ende liegt auf {{floorArea}} % der kartierten Fläche an der Untergrenze, und die Untergrenze macht {{floorShare}} % der niedrigen Gesamtmenge aus (Abschnitt 4). Mit dem Mittel beider Studien zu Chang'e-5 ergäben sich {{floorAlt}} ppb, und die niedrige Gesamtmenge fiele von {{t.low}} auf {{t.lowFloorAlt}} t. Chang'e-6, einer der Testorte, ist auch eines der verglichenen Verhältnisse.

**Schritt 6. Reife.** Fa und Jin (2007) und Johnson et al. (1999) berücksichtigen die Reife des Bodens. Uns stand kein veröffentlichter Koeffizient zur Verfügung, daher lässt {{model}} die Reife weg. Die Karte der optischen Reife (OMAT) wird nur als Kontext in einer eigenen Ebene gezeigt.

**Schritt 7. Markierungen.**
- Werte über 18 ppb sind als Extrapolation markiert. Der höchste Wert für Gesamtboden, den wir gefunden haben, ist 17,9 ppb (eine Analyse des Apollo-11-Bodens 10084) [S22]. Die Werte werden nicht abgeschnitten. Nur wenige kleine Stellen liegen über 18 ppb (etwa {{over.share}} % der kartierten Fläche). Die höchste liegt bei etwa {{over.max}} ppb, nahe {{over.lat}}, {{over.lon}}. WAC-Titanwerte über 15 Gew.-% polwärts von 60° werden als Artefakte verworfen, weil die Hersteller der Titankarte davor warnen, Anomalien in hohen Breiten zu trauen.
- Oberhalb von 70° Breite ist jede Helium-3-Ebene leer: in den Rastern, den GeoTIFFs, den Kartenkacheln und den Downloads. Dort gibt es keine Proben, die WAC-Titankarte endet bei 70°, und niemand weiß, ob sehr kalter polarer Boden zusätzliches Helium hält (Abschnitt 8). Die Gesamtmengen gelten für den Mond unterhalb von 70°.

### 3. Eingangsdaten

Das Analyseraster hat 0,25° (1440 × 720 Zellen), einfach zylindrisch, auf der IAU-Mondkugel mit 1737,4 km Radius, Länge positiv nach Osten von −180° bis 180°. Eine Zelle ist am Äquator etwa 7,6 km breit. Die Anzeigekarten verwenden dasselbe Modell mit 16 Pixeln pro Grad (etwa 1,9 km).

| Eingangsgröße | Datensatz | Ursprüngliche Auflösung und Abdeckung | Nachweis |
|---|---|---|---|
| TiO₂ in Gew.-% (allein ab 2,5 Gew.-%, gemischt von 1,5 bis 2,5 Gew.-%) | LROC WAC TiO₂ (Sato et al. 2017) [S26]. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/ | 400 m, 70° S bis 70° N. Werte über 15 Gew.-% kennzeichnen die Hersteller als unzuverlässig | NASA/GSFC/Arizona State University |
| TiO₂ in Gew.-% (allein bis 1,5 Gew.-%, gemischt von 1,5 bis 2,5 Gew.-%) | TiO₂ aus dem Gammaspektrometer von Lunar Prospector (Prettyman et al. 2006) [S28]. https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html | 2° (etwa 60 km), global | NASA/LANL Lunar Prospector GRS team |
| FeO und Reife (Kontextebenen) | Kaguya Multiband Imager FeO und optische Reife (Lemelin et al.) [S27]. https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/ | 0,25°, 50° S bis 50° N | JAXA/SELENE; bereitgestellt von USGS Astrogeology |
| Basiskarte | LROC WAC global mosaic, 64 Pixel pro Grad [S30] | etwa 474 m, global | NASA/GSFC/Arizona State University |
| Höhe, Hangneigung | LOLA gridded data record LDEM_64 [S29] | etwa 474 m, global | NASA/GSFC LOLA Science Team |
| Sonnenlicht, Dauerschatten | Karten der mittleren Beleuchtung und der dauerhaft beschatteten Regionen aus LOLA (Mazarico et al. 2011) [S31]. https://imbrium.mit.edu/EXTRAS/ILLUMINATION/ | Quelle 240 m, gemittelt auf etwa 950 m, polwärts von 65° | NASA/GSFC |
| Temperatur | Bolometrisches Maximum und Minimum von Diviner (Williams et al. 2017) [S45] | 0,5°, global | NASA/GSFC/UCLA |
| Kalibrierwerte | ³He-Werte der Landestellen (Abschnitt 5) | Punkt | siehe Abschnitt 5 |

**Detailprodukt für die Vorderseite (he3_fine).** Eine zweite Helium-3-Karte nutzt dasselbe Modell ({{model}}, dieselben Koeffizienten, nicht neu angepasst), aber das WAC-Titan in seiner eigenen Pixelgröße von etwa 400 m (1/76°) statt gemittelt auf 0,25°. Sie deckt 60° S bis 60° N und 90° W bis 90° O ab, die Maria der Vorderseite, auf die Mondfirmen schauen. Der Ausschnitt hat keine Mare-Maske, daher wird auch das Hochland darin berechnet. Der Atlas zeichnet sie, wenn Sie dort hineinzoomen. Berichte und Standortsuche nehmen ihre Zahlen weiter aus dem 0,25°-Raster. Zurück auf 0,25°-Zellen gemittelt, stimmt sie in 99,99 % der Zellen auf 0,25 ppb mit dem veröffentlichten Raster überein. Sie lässt sich auf der Datenseite einzeln herunterladen (he3_fine und die Ebenen ihrer Spanne), wegen ihrer Größe außerhalb des ZIP-Archivs. Ihre Grenzen:

- Die Unsicherheit ist nicht kleiner. Die Spanne ist weiter die von {{model}} ({{w}} ppb plus die Streuung der Versionen A, B und C, mit der Untergrenze von {{floor}} ppb), angepasst an {{fitN}} Orte. Ein 400-m-Pixel hat keinen 400-m-Fehler.
- Die Anpassung nutzte Titan, gemittelt über 0,25°-Zellen. Sie auf 400-m-Pixel anzuwenden setzt voraus, dass Helium-3 dem Titan auf beiden Skalen gleich folgt; das prüft bisher nichts.
- WAC-Titan unter 2 Gew.-% ist ein Platzhalter der Hersteller mit 1 Gew.-%. Wo WAC die Mischung bestimmt, zeigen solche Pixel 1 Gew.-%.
- Es gibt keinen Reifeterm. Frische Krater, die weniger Helium enthalten, werden also nicht abgewertet. Bei 400 m wiegt das schwerer als bei 7,6 km.
- Werte über 18 ppb sind Extrapolation, wie auf der Hauptkarte. Ein einzelnes helles Pixel ist eher ein Fehler der Titankarte als reicher Boden.
- Die Prüfungen an Chang'e-5 und Chang'e-6 gelten unverändert (an Chang'e-6 zeigt die Karte etwa das {{s.ce6.ratio}}-Fache des Messwerts).

### 4. Von der Konzentration zum Inventar

Bohrkerne von Apollo zeigen implantierte Gase in den oberen 2 bis 3 m auf annähernd gleichem Niveau, weil kleine Einschläge den Boden ständig umwälzen [S1, S2]. Auch alle veröffentlichten Abbauentwürfe arbeiten bis 3 m [S22, S34]. Für das Inventar verwendet der Atlas:

```
I [g/m²] = C [ppb] × 1e-9 × ρ × d
ρ = 1,660 kg/m³ (Carrier et al. 1991, via Crawford 2015) [S33, S1]
d = 3 m
```

Das ergibt etwa 5 mg/m² pro ppb (5 kg pro km² pro ppb). Beim Median des Mare Tranquillitatis ({{med.tranq}} ppb) sind das etwa {{kg.tranq}} kg pro km²; bei 20 ppb, den höchsten veröffentlichten Modellschätzungen [S1, S5], etwa 100 kg pro km².

**Ergebnisse ({{model}}, oberste 3 m).**

| Gebiet | Median ³He (ppb) | Gemessener Boden im Gebiet (ppb) |
|---|---|---|
| Mare Tranquillitatis | {{med.tranq}} | Apollo 11: 15,1 [S23] |
| Westlicher Oceanus Procellarum | {{med.proc}} | Chang'e-5: 3,7 und 11,2, zwei Studien [S32, S49] |
| Hochland der Rückseite | {{med.far}} | keiner |

Gesamtmenge bis 3 m für den Mond unterhalb von 70° Breite, summiert aus der niedrigen, zentralen und hohen Ebene: etwa {{t.low}} t (niedrig), {{t.central}} t (zentral) und {{t.high}} t (hoch). Die Alternative A ergibt etwa {{t.altA}} t. Zum Vergleich: Fa und Jin (2007) geben für den ganzen Mond etwa 650.000 t an [S5]. Oberhalb von 70° hat die Karte keine Schätzung und gibt dort daher auch keine Gesamtmenge an.

- Etwa {{highland}} % der zentralen Gesamtmenge liegen in titanarmen Zellen (Qualität 1, meist Hochland). Dort beruht der Wert vor allem auf dem Achsenabschnitt einer Anpassung an {{fitN}} Orte. Verschiebt man den Achsenabschnitt über seine Leave-one-out-Spanne, ergeben sich {{t.icptLow}} bis {{t.icptHigh}} t.
- Die niedrige Gesamtmenge hängt von der Untergrenze von {{floor}} ppb ab (Abschnitt 2, Schritt 5): Sie macht {{floorShare}} % davon aus. Ohne Untergrenze läge die niedrige Gesamtmenge bei etwa {{t.lowNoFloor}} t, mit der Alternative von {{floorAlt}} ppb bei etwa {{t.lowFloorAlt}} t.

Entscheidungen, die die Gesamtmenge verändern:
- Eine tiefenabhängige Dichte (Profil nach Carrier) ergibt 5440 kg pro m² Säule bis 3 m statt 4980, etwa 9 % mehr [S33].
- Der gesamte Regolith ist dicker als 3 m: etwa 4 bis 8 m auf den Maria (4,4 bis 8,1 m) und etwa 10 m im Hochland [S23], oder etwa 4 m und 6 m in einer kraterbasierten Karte von 2026 [S39]. Die volle Tiefe mitzuzählen würde die Gesamtmengen erhöhen, vor allem im Hochland.

Deshalb unterscheiden sich veröffentlichte globale Gesamtmengen etwa um das Vierfache (Abschnitt 7). Der Atlas gibt Gesamtmengen nur bis 3 m an und sagt das auch.

### 5. Kalibrierung und Validierung

**Daten.** Für jede Landestelle von Apollo und Luna verwenden wir den "repräsentativsten" ³He-Wert für Gesamtboden, den Slyuta et al. (2007) zusammengestellt haben [S23]. Slyuta et al. geben diese als Werte für stark gebundenes (implantiertes) ³He an; es ist ihre Auswahl aus früheren Laborstudien, keine neuen Messungen. Das Titan ist der Mittelwert, den die Karte in den 3 × 3 feinen Zellen (0,0625°, zusammen etwa 6 km breit) um jede Landestelle liest, und die Kartenwerte in dieser Tabelle und in Abschnitt 12 sind das Modell an diesem Punkt. Eine 0,25°-Zelle der herunterladbaren he3.tif deckt eine größere Fläche ab und kann um bis zu etwa 1 ppb abweichen (Apollo 11: {{a11.cell}} ppb in seiner Zelle, hier {{s.a11.c}}). Die Mediane der Gebiete in Abschnitt 4 (Mare Tranquillitatis {{med.tranq}} ppb) sind ein drittes, noch breiteres Maß.

**Karte im Vergleich mit den {{fitN}} Orten ({{model}}, wie veröffentlicht, angepasst an alle {{fitN}}).**

| Ort | Gemessenes ³He (ppb) | Karte zentral (ppb) | Spanne der Karte (ppb) | TiO₂ der Karte (Gew.-%) | Innerhalb der Spanne? |
|---|---|---|---|---|---|
| Apollo 11 | 15,1 | {{s.a11.c}} | {{s.a11.lo}} bis {{s.a11.hi}} | {{s.a11.ti}} | ja, ganz am oberen Rand |
| Apollo 12 | 7,1 | {{s.a12.c}} | {{s.a12.lo}} bis {{s.a12.hi}} | {{s.a12.ti}} | ja |
| Apollo 14 | 5,7 | {{s.a14.c}} | {{s.a14.lo}} bis {{s.a14.hi}} | {{s.a14.ti}} | ja |
| Apollo 15 | 4,4 | {{s.a15.c}} | {{s.a15.lo}} bis {{s.a15.hi}} | {{s.a15.ti}} | ja |
| Apollo 16 | 1,4 | {{s.a16.c}} | {{s.a16.lo}} bis {{s.a16.hi}} | {{s.a16.ti}} | ja |
| Apollo 17 | 8,0 | {{s.a17.c}} | {{s.a17.lo}} bis {{s.a17.hi}} | {{s.a17.ti}} | ja |
| Luna 16 | 7,9 | {{s.l16.c}} | {{s.l16.lo}} bis {{s.l16.hi}} | {{s.l16.ti}} | ja |
| Luna 20 | 3,1 | {{s.l20.c}} | {{s.l20.lo}} bis {{s.l20.hi}} | {{s.l20.ti}} | ja |
| Luna 24 | 3,4 | {{s.l24.c}} | {{s.l24.lo}} bis {{s.l24.hi}} | {{s.l24.ti}} | ja |

Innerhalb per Konstruktion: Die Spanne ist aus genau diesen Orten gebaut. Der faire Test ist der Leave-one-out-Test weiter unten.

Apollo 11: Slyutas 15,1 ppb liegen über dem Mittel von 11 Analysen des Gesamtbodens 10084 (11,8 ppb, Spanne 9,2 bis 17,9) [S22]. Gemessen an 11,8 läge die Karte näher.

**Anpassungsstatistik (9 Orte, TiO₂ der Karte).**

| Version | R² | RMSE | Leave-one-out-RMSE |
|---|---|---|---|
| B, {{model}} (zentral) | {{r2B}} | {{rmseB}} ppb | {{looB}} ppb |
| A, mit Fluenz (Alternative) | {{r2A}} | {{rmseA}} ppb | {{looA}} ppb |
| C, Ding 2023 (hier nicht angepasst) | 0,65 | 2,26 ppb | |

**Leave-one-out-Test der veröffentlichten Spanne.** Jede Landestelle wird aus einer Anpassung an die übrigen acht vorhergesagt, wobei Koeffizienten und Breite der Spanne ebenfalls neu angepasst werden; Chang'e-5 und Chang'e-6 werden nie angepasst. {{cov.cal}} von {{cov.calN}} Landestellen fallen in ihre Spanne. Von den unabhängigen Orten fällt Chang'e-6 heraus, und Chang'e-5 wird nicht bewertet (Abschnitt 12). Diese Abdeckung, etwa {{cov.calPct}} %, ist das, was die Spanne bedeutet: Sie ist kein 90-%-Intervall.

**Die Freigabeprüfung.** Die vor dem Lauf festgelegte Regel bewertete den mittleren Intervall-Score (Gneiting und Raftery 2007, Breite plus das 20-Fache jeder Verfehlung, niedriger ist besser) über 11 Tests, mit Chang'e-5 als Spanne seiner beiden Werte (3,7 bis 11,2 ppb). Das war die eigene Zählweise der Prüfung, hier so belassen, wie sie berechnet wurde: {{score}} gegenüber {{p.score}} für {{prevModel}} ({{score12}} gegenüber {{p.score12}}, wenn die beiden Werte von Chang'e-5 getrennt gezählt werden). {{model}} sollte {{prevModel}} nur ersetzen, wenn es nicht schlechter abschneidet und alle {{fitN}} Orte in seiner veröffentlichten Spanne behält.

**Was das konkret bedeutet.**
- Aus der Anpassung herausgenommen, liegt die Karte an den {{fitN}} Landestellen um etwa {{looB1}} ppb daneben. Bei Chang'e-6, dem einzigen neuen Ort, den wir bewerten können, liegt sie um {{e.ce6}} ppb daneben. Die Spanne wird um {{w}} ppb erweitert, den größeren Leave-one-out-Fehler der beiden angepassten Versionen.
- Die Karte liegt an den {{fitN}} Orten im Mittel um etwa {{rmseB}} ppb daneben. Bei Apollo 11 ist sie zu niedrig (der Messwert liegt innerhalb der gezeigten Spanne, ganz an ihrem oberen Rand) und bei Luna 24 zu hoch (etwa das {{s.l24.ratio}}-Fache des Messwerts).
- Am unabhängigen Ort Chang'e-6 zeigt die Karte etwa das {{s.ce6.ratio}}-Fache des Messwerts. Chang'e-5 wird nicht bewertet: Seine beiden veröffentlichten Messungen widersprechen sich (Abschnitt 12).
- Die Anpassung beruht auf {{fitN}} Punkten. Neun Punkte können ein Modell mit so vielen Entscheidungen nicht festlegen.
- An diesen Orten passt das Modell mit Fluenzterm (A) schlechter als Titan allein (B). Seit {{model}} ist B die zentrale Karte; A bleibt in der Spanne und als eigene Ebene erhalten, weil die Physik des Magnetschweifs weiterhin eine gewisse Abschirmung erwarten lässt.
- Alle 9 Orte liegen auf der Vorderseite, in niedrigen bis mittleren Breiten und meist auf Maria. Nichts kalibriert die Rückseite oder die Pole.
- Die Karte vergleicht einen Mittelwert über eine Zelle von 7,6 km mit wenigen Gramm von einer einzigen Stelle.
- Werte für Gesamtboden verdecken starke Effekte der Korngröße. Das meiste Helium steckt in Körnern feiner als 100 µm. In einem Boden von Apollo 17 fällt ³He von 8,8 ppb in der feinsten Fraktion auf 1,0 ppb in groben Körnern [S24].
- Proben könnten bei Entnahme und Lagerung Helium verloren haben, vielleicht bis zu 40 % [S1]. Dann wären alle Werte und die Kalibrierung zu niedrig.

**Nicht in der Anpassung.** Böden von Chang'e-5 (Oceanus Procellarum, 2020) und Chang'e-6 (Rückseite, 2024) sind nicht in der Anpassung und dienen als unabhängige Prüfung (Abschnitt 12) [S32, S46, S49]. In eine Entscheidung gingen sie doch ein: Die Untergrenze der Spanne (Abschnitt 2, Schritt 5) stammt aus einem Verhältnis von Einzelanalysen, deren niedrigste von Chang'e-5 stammt, und Chang'e-6 war eines der verglichenen Verhältnisse. Nähme man sie in die Anpassung auf, entstünde eine neue Modellversion.

### 6. Auflösung

- Analyseraster: 0,25° (etwa 7,6 km am Äquator).
- Anzeigekarten: 16 Pixel pro Grad (etwa 1,9 km), aus derselben Formel.
- Die tatsächliche Detailschärfe ist gröber als die Pixel: Wo das Titan von Lunar Prospector stammt (Qualität 1), liegt sie bei etwa 60 km, und ein an 9 Orten angepasstes Modell kann lokale Unterschiede nicht auflösen. Lesen Sie die Karte im Maßstab einer Lavaebene, nicht eines Kraters.

### 7. Unsicherheit

- Die gezeigte Spanne ist die Streuung der Versionen A, B und C in jeder Zelle, auf jeder Seite um {{w}} ppb erweitert, plus bis zu 1 ppb, wo das Titan von Lunar Prospector stammt, mit einer Untergrenze von {{floor}} ppb (Abschnitt 2, Schritt 5). Sie ist eine Modellstreuung, kein formales Konfidenzintervall.
- **Welche Wahrscheinlichkeit sie trägt.** Wurde jede Landestelle der Reihe nach aus der Anpassung herausgenommen, fielen {{cov.cal}} von {{cov.calN}} in die Spanne (etwa {{cov.calPct}} %), und Chang'e-6, der einzige neue Ort, den wir bewerten können, fiel heraus. Lesen Sie die Spanne daher als Wahrscheinlichkeit von etwa drei Vierteln, dass der Wert des Bodens darin liegt: nicht als 90 % und nicht als Gewissheit. Neun Orte und ein neuer Ort sind zu wenig, um es genauer zu sagen.
- Die Spanne wird um den Leave-one-out-Fehler der {{fitN}} Kalibrierorte erweitert; dass die veröffentlichte Spanne sie in der Anpassung selbst abdeckt, ist daher zu erwarten und kein Test. Bei Chang'e-6 liegt der Messwert unterhalb der Spanne. Chang'e-5 wird nicht bewertet (Abschnitt 12).
- Das untere Ende stützt sich auf die Untergrenze von {{floor}} ppb, eine Annahme (Abschnitt 2, Schritt 5).
- Nicht enthalten sind Fehler in den Titankarten, die Breitenannahme von B (Abschnitt 2, Schritt 3) und ein möglicher Verlust bei der Probenhandhabung (0 % bis +40 %). Als grobe Einschätzung, nicht als berechnetes Intervall, könnten Werte in den Maria um etwa die Hälfte und Werte im Hochland um den Faktor zwei oder mehr danebenliegen.
- Veröffentlichte globale Gesamtmengen reichen etwa über das Vierfache, vor allem wegen unterschiedlicher Annahmen zu Tiefe und Dichte: etwa 650.000 bis 660.000 t (Fa und Jin 2007 und 2010) [S5, S6], etwa 1 Million t (Wittenberg et al. 1986) [S4] und etwa 2,5 Millionen t (Slyuta et al. 2007, davon 87 % in mächtigem Hochlandboden, gerechnet mit 4,4 bis 10,1 m Regolith bei 1900 bis 2000 kg/m³) [S23]. Unsere zentralen {{t.central}} t (niedrig {{t.low}} t, hoch {{t.high}} t) zählen nur die obersten 3 m unterhalb von 70° Breite und sind nicht direkt mit Gesamtmengen für den ganzen Mond über die volle Tiefe vergleichbar.

### 8. Grenzen

1. **Die Pole sind unbekannt.** Einige Autoren argumentieren, dass sehr kalter polarer Boden doppelt so viel Helium oder mehr halten könnte (bis etwa 44 ppb in einer theoretischen Schätzung, schwach gebunden und ohne Beleg) [S23]; Crawford (2015) hält fest, dass dies "is not currently known", also derzeit nicht bekannt ist [S1]. Wir haben die Literatur von 2015 bis 2026 nach einem gemessenen Wert für Helium in kaltem oder beschattetem Boden durchsucht und keinen gefunden, den wir als Grenze nutzen könnten. Deshalb ist jede Helium-3-Ebene oberhalb von 70° leer. Eine polare Ebene braucht eine Messung von Helium in polarem oder kaltem Boden, von einem Lander, der Boden erhitzt, oder aus zurückgebrachten polaren Proben.
2. **Die Breite ist nicht geprüft.** Alle {{fitN}} Kalibrierorte liegen innerhalb von 27° um den Äquator. Version B nimmt an, dass sich die Rückhaltung von Helium-3 bis 70° nicht mit der Breite ändert; Version A nimmt an, dass sie mit dem Einfallswinkel des Sonnenwinds abnimmt. Zwischen 60° und 70° unterscheiden sich beide etwa um das Doppelte, und beide liegen innerhalb der Spanne.
3. **Die besten Stellen sind nicht beprobt.** Die höchsten Zentralwerte liegen an Orten ohne Proben.
4. **Titan steht für Ilmenit.** Glasiger, titanreicher Boden hält Helium schlecht: Das orange Glas von Apollo 17 hat 8,6 Gew.-% TiO₂, aber nur 1,1 ppb in seiner feinsten Fraktion [S24]. Untersuchungen an Chang'e-5 fanden Helium in Bläschen in den glasigen Rändern von Ilmenitkörnern [S13].
5. **Das Titan im Hochland ist grob.** Unter 2 Gew.-% stammt das Titan von Lunar Prospector mit etwa 60 km Auflösung, daher sind Werte im Hochland geglättete Mittelwerte.
6. **Kein Reifeterm.** Frisches Auswurfmaterial von Kratern enthält wahrscheinlich weniger Helium, als die Karte zeigt.
7. **Konzentration ist keine Reserve.** Die Karte zeigt, was im Boden sein könnte, nicht, was gewonnen oder verkauft werden könnte. Die Szenariowerkzeuge (Abschnitte 9 und 10) sind Szenarien unter Annahmen.
8. **Das Bild ist statisch.** Das Modell simuliert keinen Heliumverlust über die Zeit.

### 9. Prospektionswert

Der Prospektionswert ordnet Orte unter genannten Annahmen auf einer Skala von 0 bis 100. Er ist keine Ressourcenschätzung; eine klassifizierte mineralische Ressource erfordert Probennahme vor Ort. Alle Gewichte sind veränderbar, und der Link speichert sie, damit sich eine geteilte Karte reproduzieren lässt.

**Nicht validiert.** Der Wert ordnet Orte unter den Annahmen des Modells. Keine Messung hat diese Rangfolge geprüft, und bei Chang'e-6 zeigt die Karte etwa das {{s.ce6.ratio}}-Fache des gemessenen ³He (Abschnitt 12). Die Analysezellen von 0,25° (etwa 7,6 km) dienen nur der Erkundung.

**Ausschlussgrenzen.** Ein Ort erhält keinen Wert, wenn eines davon zutrifft (sofern die Ebene verfügbar ist): weniger als 20 % des Kreises sind bearbeitbar (Hangneigung höchstens 10°; wo dieser Anteil fehlt, mittlere Hangneigung über 15°), Gestein bedeckt mehr als 5 % der Oberfläche, Regolith dünner als 1 m (diese Grenze greift nie: Die modellierte Dicke beträgt überall mindestens 2,5 m). Außerdem gibt es keinen Wert, wo ³He nicht geschätzt wird (oberhalb von 70° Breite): Die übrigen Faktoren können den Gehalt nicht ersetzen.

**Faktoren.** Jeder Faktor wird mit einer begrenzten linearen Rampe zu einer Zahl von 0 bis 1, `s = clamp((x - x0) / (x1 - x0), 0, 1)`.

| Faktor | Eingang | Wert 0 bei | Wert 1 bei | Standardgewicht | Warum |
|---|---|---|---|---|---|
| Gehalt | zentrales ³He von {{model}} (ppb) | 3 ppb | 18 ppb | 35 | Der Ertrag steigt im Gleichschritt mit dem Gehalt; 18 ppb ist der höchste gemessene Gesamtboden, Werte darüber sind Extrapolation |
| Abbaubare Tiefe | min(Regolithdicke, 3 m), modellierte Regolith-Ebene (Rajšić et al. 2026) [S39] | 1 m | 3 m | 0 | Entwürfe graben bis 3 m [S22, S34]. Die modellierte Dicke beträgt überall mindestens 2,5 m, der Faktor läge also überall bei 0,75 bis 1 und unterscheidet keine Orte: Gewicht 0 |
| Gelände | der niedrigere aus Bearbeitbarkeitswert (Anteil des Kreises mit Hangneigung höchstens 10°, aus 237-m-Pixeln von LOLA: 30 % ergibt 0, 90 % ergibt 1) und Gesteinswert (Gesteinsbedeckung nach Diviner: 0,5 % oder weniger ergibt 1, 2 % oder mehr ergibt 0) [S29, S54] | | | 30 | Ein reicher, aber rauer Ort ist kein Prospekt; der niedrigere Wert verhindert, dass ein ebener, aber steiniger Ort gut abschneidet. Ein Zellmittel über 2 % Gestein bedeutet frischen Auswurf irgendwo in der Zelle |
| Gemessene Probe in der Nähe | Qualität des ³He-Eingangs (Kameratitan 1, Lunar Prospector 0,5) × Entfernung zum nächsten Ort mit gemessenem ³He (1 innerhalb von 100 km, fallend auf 0,3 bei 1500 km und darüber) | | | 10 | Orte fern von jedem gemessenen Boden oder mit grobem Titan werden abgewertet; der Faktor steigt nicht mit dem Gehalt |
| Erdkontakt | Länge vom subterrestrischen Punkt: innerhalb von 80° ergibt 1, 80° bis 100° ergibt 0,5, darüber hinaus 0 | | | 10 | Direkter Funkkontakt zur Erde erspart einen Relaissatelliten |
| Sonnenlicht | mittleres Sonnenlicht, nur oberhalb von 60° Breite verwendet | 40 % | 90 % | 5 | Nahe dem Äquator liegt das Sonnenlicht überall bei etwa 50 %, es unterscheidet Orte also nicht |

**Eingangsgrößen.** Seit dem 2026-12-20 nutzt Gelände zwei aus der Umlaufbahn gemessene Ebenen: den Anteil der 237-m-Pixel von LOLA mit höchstens 10° Neigung und die Gesteinsbedeckung nach Diviner (Gestein ab etwa 1 m) [S54]. Beide sind Mittel über Zellen von 0,25° (etwa 7,6 km), und eine Neigungsbasis von 474 m verbirgt Blöcke und kleine Krater, das Gelände ist also rauer. Wo der bearbeitbare Anteil fehlt, nutzt Gelände die Zellen der mittleren Hangneigung. Sonnenlicht zählt nur oberhalb von 60° Breite (so vorgesehen, siehe Tabelle).

Abseits der Pole bleiben von den Gewichten der Voreinstellung Ausgewogen daher Gehalt 35, Gelände 30, Gemessene Probe in der Nähe 10 und Erdkontakt 10, umgerechnet 41 %, 35 %, 12 % und 12 %.

**Zusammenführung.** `Score = 100 × Σ(wᵢ · sᵢ) / Σwᵢ`, über die Faktoren, deren Eingangsebene an diesem Ort existiert. Fehlt eine Ebene, fällt dieser Faktor weg, die Gewichte werden neu skaliert, und der Standortbericht nennt den fehlenden Faktor.

**Voreinstellungen.**

| Voreinstellung | Gehalt | Tiefe | Gelände | Gemessene Probe in der Nähe | Erdkontakt | Sonnenlicht |
|---|---|---|---|---|---|---|
| Ausgewogen (Standard) | 35 | 0 | 30 | 10 | 10 | 5 |
| Nur Gehalt | 100 | 0 | 0 | 0 | 0 | 0 |
| Sichere Landung | 25 | 0 | 50 | 10 | 10 | 0 |
| Abbau am Äquator | 40 | 0 | 35 | 0 | 15 | 0 |

Vorbild ist das multikriterielle Verfahren, mit dem Landeregionen für Artemis III eingestuft wurden (Peña-Asensio et al. 2025) [S37]. Wir haben kein veröffentlichtes Verfahren gefunden, das den ³He-Gehalt mit technischen Faktoren verbindet.

### 10. Abbauszenario

Der Rechner beantwortet die Frage "Was würde eine Maschine hier unter diesen Annahmen fördern?". Er ist ein Szenario, keine Reserve und niemals eine Prognose.

**Standardwerte.**

| Eingang | Standard | Quelle |
|---|---|---|
| Gehalt C | Zentralwert von LHA-1 am Ort | Abschnitt 2 |
| Grabtiefe d | 3 m | Wisconsin-Abbaugeräte Mark II und III [S34, S35] |
| Schüttdichte ρ | 1,66 t/m³ | [S33]; passt zum Graben des Mark II (1258 t/h ÷ (11 m × 3 m × 23 m/h)) [S34] |
| Abbaurate R | 100 t/h | Entwurfsziel des Baggers von Interlune, nicht nachgewiesen [S40] |
| Stunden pro Jahr H | 3942 h (nur bei Tageslicht, Sonnenwärme) | [S22, S35] |
| Sieben auf Feinkorn | an: behält 45 % der Masse und 90 % des ³He | [S22, S34] |
| Heiztemperatur | 700 °C | [S22, S34] |
| Freisetzungsanteil | aus der Kurve unten; 0,85 bei 700 °C | [S22, S43] |
| Auffangen und Isotopentrennung | 0,90 | Annahme, so gewählt, dass die Kette den Ertrag des Mark II nachbildet |
| Wärmerückgewinnung | 85 % | [S22, S34] |
| Wärmekapazität | 0,78 kJ/(kg·K) | abgeleitet aus dem Wisconsin-Erhitzer (82 MW für 157 kg/s, um 670 K erhitzt) [S22] |
| Strom | 0,28 kWh pro abgebauter Tonne | abgeleitet aus Mark III (350 kW für 1258 t/h) [S35] |
| Liter pro kg | 7430 L/kg | molare Masse 3,016 g/mol, 22,414 L/mol |

**Freisetzungskurve** (kumulativ freigesetztes ³He, gerade Linien zwischen den Punkten): 0 bei 20 °C, 0,50 bei 500 °C, 0,70 bei 600 °C (interpoliert, nicht gemessen), 0,85 bei 700 °C, 0,95 bei 800 °C, 0,96 bei 900 °C. Gemessene Punkte: etwa 50 % bis 500 °C und etwa 95 % bis 800 °C für den Apollo-11-Boden 10084 (Pepin et al. 1970) [S42] sowie 80 % bis 90 % bei 700 °C (Gibson 1971) [S43].

**Formeln.**

```
dug      = n × R × H                                 tonnes per year
area     = dug / (ρ × d × 10⁶)                       km² per year
heated   = dug × 0.45                                tonnes per year (sieving on)
η        = 0.90 × release(T) × 0.90                  overall recovery (0.69 at 700 °C)
He3      = dug × 1000 × C × 10⁻⁹ × η                 kg per year
liters   = He3 × 7,430
heat     = heated × 1000 × 0.78 × (T - 30) × (1 - 0.85) / 3.6×10⁶   MWh (thermal) per year
power    = heat / H                                  MW while running
electric = dug × 0.28 / 1000                         MWh per year
gas_i    = He3 × k_i
```

Nebenprodukte k (freigesetzte kg pro kg ³He, ein auf 700 °C erhitzter Apollo-11-Boden, nur als Anhaltspunkt) [S22]: Wasserstoff 6100; Helium-4 3100; Wasser 3300; Kohlenmonoxid 1900; Kohlendioxid 1700; Methan 1600; Stickstoff 500.

**Konsistenz.** Mit den Eingangswerten des Mark II (1258 t/h, 3942 h, 10 ppb) ergibt der Rechner etwa 34 kg pro Jahr, etwa 1 km² pro Jahr und etwa 48 GWh Wärme, nahe an den veröffentlichten 33 kg pro Jahr [S34, S35]. Das ist eine Kalibrierung, kein unabhängiger Test: Der Auffangfaktor wurde so gewählt, dass er dazu passt.

**Was eine Maschine mit 100 t/h liefert** (nur bei Tageslicht, Standardwerte): etwa 2,7 kg pro Jahr bei 10 ppb und 5,4 kg pro Jahr bei 20 ppb. Zum Vergleich: 10.000 Liter pro Jahr, der größte angekündigte Kauf, sind etwa 1,35 kg.

**Nicht enthalten.** Start- und Transportkosten, Verschleiß und Reparatur der Maschinen, Betrieb in der Nacht, Mondstaub sowie Energie und Kosten für den Transport des Produkts zur Erde. Mechanische Freisetzung (Zerkleinern oder Rühren statt Erhitzen) ist nicht modelliert: Sie funktionierte im Labor an mit Helium beladenem Simulat, wurde aber an echtem Mondboden nicht gezeigt [S22].

### 11. Reproduzierbarkeit

- Der Modellcode (Pipeline und Kalibrierskripte) ist noch nicht öffentlich. Er wird mit dem Entscheidungsprotokoll veröffentlicht, und jedes Release erhält einen DOI. Bis dahin trägt jedes veröffentlichte Raster die Modellkennung ({{model}}) und seine Eingangsdaten in seinem Manifest, und diese Seite nennt die Formeln, Koeffizienten und Ortswerte, mit denen sich die zentrale Karte aus den öffentlichen Eingangskarten nachrechnen lässt.
- Bevor {{model}} berechnet wurde, wurden seine Regeln und der Test, den es bestehen musste, aufgeschrieben und datiert; das Ergebnis wurde danach festgehalten, wie immer es ausfiel. Frühere Versionen bleiben unverändert herunterladbar (Abschnitt 13).
- Jede Änderung an Koeffizienten, Eingangsdaten oder Kalibriertabelle erhält eine neue Modellversion und einen datierten Vermerk, was sich geändert hat und warum.

### 12. Was diese Karte ändern würde

**Unabhängige Prüfungen.** Zwei Mondböden wurden aus der Anpassung herausgehalten und dienen als Test. Ihr ³He ergibt sich aus den veröffentlichten ⁴He-Mengen und ³He/⁴He-Verhältnissen.

| Ort | Gemessenes ³He (ppb) | Zentralwert der Karte (ppb) | Spanne der Karte (ppb) | In der Spanne? |
|---|---|---|---|---|
| Chang'e-5 (2020, Oceanus Procellarum), Li et al. 2023 | 3,74 (2,53 bis 4,56) | {{s.ce5.c}} | {{s.ce5.lo}} bis {{s.ce5.hi}} | nicht bewertet |
| Chang'e-5, Zhang et al. 2024 | 11,2 (etwa 10,1 bis 12,3) | {{s.ce5.c}} | {{s.ce5.lo}} bis {{s.ce5.hi}} | nicht bewertet |
| Chang'e-6 (2024, Rückseite), Zhang et al. 2026 | 4,42 (2,69 bis 5,99) | {{s.ce6.c}} | {{s.ce6.lo}} bis {{s.ce6.hi}} | nein |

Bei Chang'e-6 zeigt die Karte etwa das {{s.ce6.ratio}}-Fache des Messwerts, außerhalb der gezeigten Spanne [S46]. Bei Chang'e-5 widersprechen sich die beiden veröffentlichten Messungen etwa um das Dreifache: 3,7 ppb (Li et al. 2023) und 11,2 ppb (Zhang et al. 2024), beide am Gesamtboden auf dieselbe Weise gemessen, an verschiedenen Schaufelproben [S32, S49]. **Wie Chang'e-5 gezählt wird, überall auf dieser Website.** Ein Ort mit zwei veröffentlichten Werten. Wir zählen ihn einmal und bewerten ihn nicht, weder als innerhalb noch als außerhalb, bis eine dritte Messung klärt, welcher Wert gilt. Die {{s.ce5.c}} ppb der Karte liegen zwischen beiden. Die einzige Ausnahme ist die Freigabeprüfung von {{model}}, vorab festgelegt mit Chang'e-5 als Spanne (Abschnitt 5); ihr Score wird so angegeben, wie er berechnet wurde.

**Wie viel der Abweichung auf das Titan entfällt.** Wir haben die Karte an jedem Ort neu berechnet, mit dem im zurückgebrachten Boden gemessenen TiO₂ statt des Werts aus der Umlaufbahn, bei gleicher Fluenz und gleicher Regel für die Spanne [S51, S52]. Bei Chang'e-5 (Karte {{s.ce5.ti}} Gew.-%, Boden 5,0 Gew.-%) läge die Karte bei {{s.ce5.cf}} ppb: Das Titan erklärt etwa {{s.ce5.cfShare}} % der Abweichung gegenüber Li et al. 2023, der Rest ist wahrscheinlich eine schwächere Heliumrückhaltung in jungem, wenig entwickeltem Boden. Bei Chang'e-6 (Karte {{s.ce6.ti}} Gew.-%, Boden 2,7 Gew.-%, verdünnt durch Auswurfmaterial von außerhalb des Mare) läge sie bei {{s.ce6.cf}} ppb, nahe den gemessenen 4,42: Das Titan erklärt etwa {{s.ce6.cfShare}} % der Abweichung. Wie viel des Fehlers allgemein auf das Titan entfällt, ist nicht geklärt: Es hängt davon ab, welches Bodentitan man bei Apollo 17 verwendet, wo die Mare-Böden allein 8,4 Gew.-% zeigen.

**Sonnenwind auf der Rückseite.** Zhang et al. (2026) finden im Boden von Chang'e-6 etwa 2,5-mal weniger Helium als in Boden von Chang'e-5 aus demselben Labor, bei etwa 2,8-mal weniger Ilmenit, und folgern, dass Helium dem Ilmenit folgt. Unser Fluenzterm gibt dem Ort von Chang'e-6 etwa das 1,3-Fache des Sonnenwinds von Chang'e-5 und entfernt das vorhergesagte Verhältnis damit vom gemessenen. Ein einziges Ortspaar entscheidet das nicht, aber es spricht gegen die zusätzliche Fluenz auf der Rückseite in Version A (und für Version B, die keine hat) [S46, S49]. Zusammen mit dem kleineren Leave-one-out-Fehler von B ist das der Grund, warum {{model}} B als zentrale Karte nutzt. Eine Regel für den Rückweg steht im Voraus fest: Ergeben drei oder mehr neue, nie angepasste Böden für A einen Fehler, der mindestens 0,5 ppb unter dem von B liegt, wird A wieder zentral.

Die Bodenreife (Kaguya OMAT) als zweiter Hinweis half nicht: An Version A in {{prevModel}} getestet, erhöhte sie als linearer Term den Leave-one-out-Fehler von 3,34 auf 4,30 ppb. Hohe Werte auf jungen Lavaebenen sollten Sie mit diesem Wissen lesen.

**Was sie als Nächstes ändern könnte.**

- Instrumente auf Landern, die Boden erhitzen und das freigesetzte Gas messen. Das Massenspektrometer MSOLO der NASA, von Magna Petra auf einem Lander von ispace gebucht (jetzt Mission 4 oder später, geplant für 2029), und die von der NASA finanzierte Extraktionsnutzlast von Interlune, geplant auf einem kommerziellen Lander im Jahr 2028 [S47, S53]. Daten aus erhitztem Boden würden auch die Freisetzungskurve und den Auffangfaktor prüfen (Abschnitt 10).
- Laborwerte für Helium-3 aus zurückgebrachten Proben: weiterer Boden von Chang'e-5 und Chang'e-6 sowie künftige Probenrückführungsmissionen. Chang'e-7 und Chang'e-8 bringen keinen Boden zurück.

Was die Karte nicht prüfen wird: Griffin-1 (frühestens Januar 2027) landet nahe dem Südpol, im Gebiet oberhalb von 70°, für das die Karte keine Schätzung für Helium-3 angibt. Und Kameras, ob in der Umlaufbahn oder auf einem Rover wie dem von Interlune auf Griffin-1, lesen Titan und Bodenreife, also die Hinweise, die das Modell selbst nutzt. Ihre Schätzungen können eine Karte aus denselben Hinweisen nicht überprüfen [S47].

Jede neue Messung wird mit der veröffentlichten Karte verglichen, und jede Änderung am Modell ergibt eine neue Version (Abschnitt 11).

### 13. Was sich in {{model}} geändert hat

{{model}} ({{modelDate}}) ersetzt {{prevModel}} ({{prevDate}}). Die Regeln wurden vor dem Lauf aufgeschrieben und datiert, ebenso der Test, den das Modell bestehen musste (Abschnitt 5). Was sich geändert hat und warum:

- **Zentrale Version B, nur Titan.** B hatte den kleineren Leave-one-out-Fehler ({{looB}} gegenüber {{looA}} ppb), und der Boden von Chang'e-6 enthält Helium im Gleichschritt mit seinem Ilmenit, nicht mit dem zusätzlichen Sonnenwind, den A der Rückseite gibt (Abschnitt 12). A bleibt als alternative Ebene (he3_alt_a) und innerhalb der Spanne erhalten.
- **Regel für die Breite der Spanne.** Die Spanne wird um den größeren Leave-one-out-Fehler von A und B erweitert ({{w}} ppb), nicht um den der zentralen Version, damit der Wechsel zu B die Spanne nicht verengt.
- **Untergrenze.** Das untere Ende endet bei {{floor}} ppb statt bei 0, eine Annahme, die in Abschnitt 2, Schritt 5 erklärt ist. Die Alternative, {{floorAlt}} ppb, ergäbe eine niedrige Gesamtmenge von {{t.lowFloorAlt}} t statt {{t.low}} t.
- **Nichts oberhalb von 70°.** Jede Helium-3-Ebene ist oberhalb von 70° Breite jetzt auch in den Rastern und Downloads leer, nicht nur auf den Kartenkacheln, und die Gesamtmengen gelten für den Mond unterhalb von 70°. Wir haben keine Messung gefunden, die eine polare Schätzung stützen würde.
- **Feine Karte der Vorderseite.** Die 400-m-Karte der Vorderseite ist mit derselben Regel neu berechnet.
- **Nicht geändert.** Die Eingangsdaten, die {{fitN}} Kalibrierorte und die angepassten Koeffizienten sind dieselben wie in {{prevModel}}.

**Versionen.**

| | {{model}} ({{modelDate}}) | {{prevModel}} ({{prevDate}}) |
|---|---|---|
| Zentrale Version | B, nur Titan | A, Titan und Sonnenwind |
| Breite der Spanne | {{w}} ppb + bis zu 1 ppb | {{p.w}} ppb + bis zu 1 ppb |
| Unteres Ende | Untergrenze {{floor}} ppb | 0 ppb |
| Oberhalb von 70° Breite | in jeder Ebene leer | auf der Karte ausgeblendet, Werte in den Dateien |
| Leave-one-out-Fehler der zentralen Version | {{looB}} ppb | {{looA}} ppb |
| Test der Spanne, Leave-one-out | {{cov.cal}} von {{cov.calN}} Orten; Chang'e-6 außerhalb; Score der Freigabeprüfung {{score}} | {{p.cov.cal}} von {{p.cov.calN}} Orten; Chang'e-6 außerhalb; Score der Freigabeprüfung {{p.score}} |
| Zentralwert Chang'e-5 / Chang'e-6 | {{s.ce5.c}} / {{s.ce6.c}} ppb | {{p.s.ce5.c}} / {{p.s.ce6.c}} ppb |
| Median Mare Tranquillitatis | {{med.tranq}} ppb | {{p.med.tranq}} ppb |
| Gesamtmenge, oberste 3 m, unterhalb von 70° (niedrig, zentral, hoch) | {{t.low}}, {{t.central}}, {{t.high}} t | {{p.t70.low}}, {{p.t70.central}}, {{p.t70.high}} t |
| Gesamtmenge, oberste 3 m, ganzer Mond | keine Schätzung oberhalb von 70° | {{p.t.low}}, {{p.t.central}}, {{p.t.high}} t |
| Dateien | [downloads/lha-1.2](/downloads/lha-1.2/) | [downloads/lha-1.1](/downloads/lha-1.1/), unverändert erhalten |

Die Tafel der Vorhersagen bleibt mit den Werten von {{prevModel}} eingefroren, mit denen sie registriert wurde; die aktuelle Karte steht nur zum Vergleich daneben.

## Quellen

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 bis 167. https://doi.org/10.1177/0309133314567585 (Preprint https://arxiv.org/abs/1410.6865)
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. Zitiert nach S1.
- **S4** Wittenberg, L. J., Santarius, J. F. and Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 bis 178. https://doi.org/10.13182/FST86-A24972
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 bis 23. https://doi.org/10.1016/j.icarus.2007.03.014
- **S6** Fa, W. and Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 bis 4009. https://doi.org/10.1007/s11434-010-4198-9
- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 bis 388. https://doi.org/10.1029/1998GL900305
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth's plasmasheet. *Annales Geophysicae* 25, 2037 bis 2044. https://doi.org/10.5194/angeo-25-2037-2007
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. and Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 bis 325. https://doi.org/10.1016/j.icarus.2016.08.012
- **S8** NASA Science (2008). The Moon and the magnetotail ("takes about six days to cross", also etwa sechs Tage für die Durchquerung; das Modell nutzt die 4,5 Tage von Hapgood, Schritt 2). https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail
- **S12** NASA JPL, PIA00302, Nearside of Earth's Moon as seen by Clementine (Maria bedecken etwa 16 % der Oberfläche). https://www.jpl.nasa.gov/images/pia00302-nearside-of-earths-moon-as-seen-by-the-clementine-spacecraft
- **S13** Li et al. (2022). Taking advantage of glass: capturing and retaining the helium gas on the Moon. *Materials Futures* 1, 035101. https://doi.org/10.1088/2752-5724/ac74af. Heliumbläschen in Ilmenit von Chang'e-5. Pressebericht: Chinesische Akademie der Wissenschaften (2026-07-24), https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S14** Liefervertrag von Maybell Quantum mit Interlune. The Quantum Insider, 2025-05-08. https://thequantuminsider.com/2025/05/08/maybell-quantum-secures-helium-3-supply-from-interlune-for-scalable-cryogenics/. Entmischungskryostaten enthalten jeweils etwa 5 bis 40 Liter (PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. AIAA ASCEND 2021, NASA KSC. https://ntrs.nasa.gov/citations/20210022801 (zitiert Hintenberger et al. 1970 für Boden 10084 und Pepin et al. 1970 für die Freisetzung in Abhängigkeit von der Temperatur)
- **S23** Slyuta, E. N., Abdrakhimov, A. M. and Galimov, E. M. (2007). The estimation of helium-3 probable reserves in lunar regolith. LPSC XXXVIII, abstract 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf
- **S24** Shukla, S., Tolpekin, V., Kumar, S. and Stein, A. (2020). *Remote Sensing* 12, 3350. https://doi.org/10.3390/rs12203350
- **S25** Ding, C. et al. (2023). *IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing* 16, 2764 bis 2776. https://doi.org/10.1109/JSTARS.2023.3253499
- **S26** Sato, H. et al. (2017). Lunar mare TiO₂ abundances estimated from UV/Vis reflectance. *Icarus* 296, 216 bis 238. https://doi.org/10.1016/j.icarus.2017.06.013
- **S27** Lemelin, M. et al. (2016). Kaguya Multiband Imager mineral maps (FeO, optical maturity), 4 Pixel pro Grad. LPSC 47, Abstract 2994. Bereitgestellt von USGS Astrogeology: https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/index.html. Begleitartikel: Lemelin, M. et al. (2019), *Planetary and Space Science* 165, 230 bis 243, https://doi.org/10.1016/j.pss.2018.10.003
- **S28** Prettyman, T. H. et al. (2006). Elemental composition of the lunar surface: analysis of gamma ray spectroscopy data from Lunar Prospector. *Journal of Geophysical Research* 111, E12007. https://doi.org/10.1029/2005JE002656. Daten: PDS Geosciences Node (GIS-Umwandlung durch den USGS), https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html
- **S29** Smith, D. E. et al. (2010). LOLA gridded data records, LRO-L-LOLA-4-GDR-V1.0. PDS Geosciences Node. https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/
- **S30** Speyerer, E. J. et al. (2011). LROC WAC global morphology mosaic. PDS Imaging Node. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/BDR/WAC_GLOBAL/
- **S31** Mazarico, E. et al. (2011). Illumination conditions of the lunar polar regions using LOLA topography. *Icarus* 211, 1066 bis 1081. https://doi.org/10.1016/j.icarus.2010.10.030. Daten: https://pgda.gsfc.nasa.gov/products/69
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). Weak influence of the secondary surface processes on the regolith of Chang'E-5 landing site. *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. ³He/⁴He von (4,02 ± 0,11) × 10⁻⁴; ³He im Gesamtboden 3,74 ppb (2,53 bis 4,56) aus drei Gesamtbodenproben, eigene Rechnung nach den Supplementary Data 1.
- **S33** Carrier, W. D., Olhoeft, G. R. and Mendell, W. (1991). Physical properties of the lunar surface. In *Lunar Sourcebook*, Cambridge University Press.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf
- **S35** Gajda, M. E. (2006). A lunar volatiles miner. M.S. thesis, UWFDM-1304, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/fdm1304.pdf
- **S37** Peña-Asensio, E., Neira-Acosta, A.-S. and Sánchez-Lozano, J. M. (2025). Evaluating potential landing sites for the Artemis III mission using a multi-criteria decision making approach. *Acta Astronautica* 226, 469 bis 478. https://doi.org/10.1016/j.actaastro.2024.10.049 (Preprint https://arxiv.org/abs/2406.19863)
- **S39** Rajšić, A. et al. (2026). New constraints on the spatial and temporal evolution of the lunar surface regolith. *Planetary Science Journal* 7, 166. https://doi.org/10.3847/PSJ/ae7a6f. Code und Daten: https://github.com/mattjsquared/lunar-surface-regolith
- **S40** Prototyp eines Baggers in voller Größe von Interlune und Vermeer, ausgelegt für 100 t Regolith pro Stunde (Unternehmensangabe, 2025). https://www.equipmentworld.com/technology/article/15746296/vermeer-helps-build-interlune-lunar-excavator-to-harvest-helium3
- **S42** Pepin, R. O. et al. (1970). Rare gases in Apollo 11 lunar material. Zitiert nach S22.
- **S43** Gibson, E. K. (1971). Zitiert nach S34.
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). Deeper solar wind penetration on the Moon's farside from noble gas records. *Nature Geoscience* 19, 887 bis 892. https://doi.org/10.1038/s41561-026-02042-w. Regolith von Chang'e-6: ³He 4,42 ppb (2,69 bis 5,99), eigene Rechnung aus den veröffentlichten ⁴He- und ³He/⁴He-Werten. ⁴He von Chang'e-6 etwa 2,5-mal und Ilmenit etwa 2,8-mal niedriger als bei Chang'e-5.
- **S47** Instrumente von Interlune: Multispektralkamera auf dem FLIP-Rover von Astrolab, an Bord von Griffin-1 von Astrobotic (Astrolab, 2025-08-05), https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; von der NASA finanzierte Nutzlast auf einem kommerziellen Lander im Jahr 2028 (Interlune, 2026-05-04), https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1: frühestens Januar 2027 (NASA und Voyager, Ende 2026, über Wikipedia, gelesen 2026-12-19; das letzte Update von Astrobotic, 2025-10-24, nannte ein Startfenster im Juli 2026), https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). Presence of non-solar derived krypton and xenon unveiled by Chang'e-5 lunar soils. *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. Neun Teilproben von geschaufeltem Boden von Chang'e-5: ³He 11,2 ppb, eigene Rechnung aus ⁴He (19,85 ± 2,1) × 10⁻² cm³ STP/g und ³He/⁴He (4,20 ± 0,02) × 10⁻⁴.
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 bis 7432. https://doi.org/10.1016/j.gca.2009.09.013. ³He/⁴He im Sonnenwind (4,64 ± 0,09) × 10⁻⁴.
- **S51** Li, C. et al. (2022). *National Science Review* 9, nwab188. https://doi.org/10.1093/nsr/nwab188. TiO₂ im Gesamtboden von Chang'e-5 etwa 5,0 Gew.-% (RFA, Tabelle 1).
- **S52** Li, C. et al. (2024). *National Science Review* 11, nwae328. https://doi.org/10.1093/nsr/nwae328. Geschaufelte Böden von Chang'e-6 mit 2,7 Gew.-% TiO₂ (Tabelle 2); örtlicher Basalt 5,08 Gew.-%.
- **S53** Telefonkonferenz von ispace zum ersten Quartal des Geschäftsjahres 2026 (2026-08-12): Die Nutzlast von Magna Petra wurde von Mission 3 (jetzt 2028) auf Mission 4 oder später (2029) verschoben. https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Data: Diviner rock abundance, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, with the local-slope correction of Bandfield et al. (2016).

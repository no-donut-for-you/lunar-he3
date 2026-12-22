---
id: methodology
title: "So entsteht die Karte"
lang: de
status: draft
updated: 2026-12-22
model: "{{model}}"
---

# So entsteht die Karte

## Kurz gesagt

Niemand hat Helium-3 auf dem ganzen Mond gemessen. Laborwerte von {{fitN}} Landestellen der Apollo- und Luna-Missionen dienen dazu, die Karte zu prüfen, alle auf der Seite, die der Erde zugewandt ist. Auch Böden von Chang'e-5 und Chang'e-6 wurden gemessen; sie bleiben aus der Anpassung heraus. Überall sonst schätzen wir.

Unser Modell {{model}} liest Helium-3 aus einem einzigen Hinweis: Titan, aus der Umlaufbahn kartiert. Böden, die reich am Titanmineral Ilmenit sind, halten Helium am besten. Der Zusammenhang zwischen Titan und Helium-3 ist an {{fitSoils}} Böden von {{fitSites}} Apollo-Stellen angepasst. Das Titan stammt jetzt aus zwei Karten, die mit der japanischen Sonde Kaguya erstellt wurden.

Woran wir prüfen, hat sich in {{model}} geändert. Frühere Versionen wurden an Werten der Landestellen gemessen, die 2007 zusammengestellt wurden und für die meisten Apollo-Stellen höher liegen als die dort gemessenen Böden. {{model}} verwendet den Mittelwert der veröffentlichten Bodenmessungen an jeder Stelle. An diesen Werten gemessen liegt die vorige Karte, {{prevModel}}, fast überall zu hoch.

Wie weit kann sie danebenliegen? An den {{fitN}} Landestellen, jede der Reihe nach aus der Anpassung herausgenommen (die drei Luna-Stellen sind nie darin), liegt die Karte um etwa {{looB1}} ppb daneben. Bei Chang'e-6, dem einzigen neuen Ort, den wir bewerten können, liegt sie um {{e.ce6}} ppb daneben. Für Chang'e-5 widersprechen sich zwei veröffentlichte Messungen (3,7 und 11,2 ppb), daher bewerten wir es nicht, bis eine dritte Messung die Frage klärt.

Was die Spanne bedeutet: Im selben Test fielen alle {{fitN}} Stellen und Chang'e-6 in ihre Spanne. Neun Stellen können nicht zeigen, wie oft eine Spanne dieser Art zutrifft. Lesen Sie sie daher als wahrscheinlichen Bereich, nicht als Gewissheit. Das untere Ende der Spanne fällt nie unter {{floor}} ppb, den niedrigsten Stationsmittelwert, gemessen bei Apollo 16. Oberhalb von {{maxLat}}° Breite, wo die Titankarten enden, zeigt die Karte nichts.

## Technische Beschreibung

### 1. Was kartiert wird

| Größe | Symbol | Einheit |
|---|---|---|
| ³He-Konzentration im durchmischten oberen Regolith | C | ppb nach Masse (ng/g) |
| Unteres und oberes Ende der Spanne | C_low, C_high | ppb nach Masse |
| Unsicherheit des Zentralwerts (eine Standardabweichung) | s | ppb nach Masse |
| Qualitätscode (welche Titanquelle) | Q | 0, 1 (leer oberhalb von {{maxLat}}°) |
| Erklärte alternative Beziehung (Anpassung innerhalb der Stellen) | C_A | ppb nach Masse |
| ³He pro Fläche bis 3 m Tiefe | I | g/m² (1 g/m² = 1 t/km²) |
| Inventar einer Region | M = Σ I · A_cell | Tonnen |

### 2. Modell {{model}}

LHA-1 ging vom Aufbau von Fa und Jin (2007) [S5] und Johnson et al. (1999) [S7] aus: ³He steigt linear mit TiO₂. Seit Version 1.2 hat die zentrale Karte keinen Term für die Fluenz des Sonnenwinds. {{model}} behält diese Form und ändert drei Dinge: die Werte, an denen es gemessen wird, die Titankarte und die Art, wie die Beziehung angepasst wird (Abschnitt 13).

**Schritt 1. Titan, T (Gew.-%).** Der Mittelwert zweier TiO₂-Karten des Kaguya Multiband Imager, so verwendet, wie sie veröffentlicht sind: Yang et al. (2023), die figshare-Version ohne Böden von Chang'e-5, und Zhang et al. (2023) [S55, S56]. Beide decken 65° S bis 65° N ab, und dort endet auch die Helium-3-Karte. Zwischen benachbarten Umläufen haben die beiden Karten schmale Lücken. Dort springt ein Ensemble aus sechs TiO₂-Produkten ein, mit eigener Unsicherheit, aber nur, wo der gefüllte Wert höchstens {{cut.step}} ppb Helium-3 über der Kaguya-Zelle mit dem höchsten Wert im Abstand von bis zu {{cut.window}}° in Breite und Länge liegt; die übrigen Lückenzellen bleiben leer. Der Qualitätscode sagt, welche Quelle eine Zelle nutzt: 0 = Kaguya-Mittelwert, 1 = Ensemble als Füllung. Die Unsicherheit des Titans, die in die Spanne eingeht, beträgt {{sigT}} Gew.-% bei 0,25°. Oberhalb von {{maxLat}}° Breite ist jede Helium-3-Ebene leer, auch der Qualitätscode.

Bis zur Datenversion 1.3.1 füllte das Ensemble auch das Band von 65° bis 70° Breite. Es ergab dort fälschlich hohe Werte auf titanarmem Hochlandboden, daher haben wir diese Füllung entfernt (Abschnitt 13).

Beide Kaguya-Karten wurden von ihren Autoren an zurückgebrachten Böden von Apollo und Luna trainiert, die von Zhang et al. (2023) auch an Böden von Chang'e-5. An den {{fitN}} Landestellen ist das Titan also keine unabhängige Messung. Chang'e-6 ist der einzige Ort, an dem es eine ist (Abschnitt 5).

**Schritt 2. Die Beziehung zwischen Titan und Helium-3.** Sie ist an {{fitSoils}} Gesamtböden von {{fitSites}} Apollo-Stellen angepasst, mit einem eigenen Achsenabschnitt pro Stelle (ein gemischtes Modell). Die Steigung stammt aus den Unterschieden zwischen den Mittelwerten der Stellen, also aus dem Maßstab, in dem die Karte arbeitet (eine Steigung zwischen Stellen, nach Mundlak) [S58]:

```
C = {{fx.c0}} + {{fx.c1}} · T
```

Innerhalb einer Stelle ist die Steigung kleiner ({{fx.bw}}). Die Streuung der Stellenmittelwerte um die Gerade beträgt τ = {{tau}} ppb. Die Luna-Stellen sind nicht in der Anpassung, weil der Datensatz für sie kein Gesamtboden-Helium und keine Bodenchemie pro Probe enthält; sie werden wie die Apollo-Stellen bewertet (Abschnitt 5).

**Schritt 3. Alternative Beziehungen.** Drei weitere vertretbare Anpassungen an dieselben Böden bleiben erhalten:

| Beziehung | Formel | Verwendung |
|---|---|---|
| Zwischen Stellen, {{model}} (zentral) | {{fx.c0}} + {{fx.c1}}·T | Zentrale Karte |
| Innerhalb der Stellen (REML, zufälliger Achsenabschnitt) | {{fx.r0}} + {{fx.r1}}·T | Erklärte Alternative, Ebene he3_alt_a; erweitert die Spanne und liefert das obere Ende der Spanne der Gesamtmengen |
| Gepoolt, eine Gerade durch alle Böden | {{fx.p0}} + {{fx.p1}}·T | Sensitivität |
| Nur Stellenmittelwerte | {{fx.o0}} + {{fx.o1}}·T | Sensitivität |

Die zentrale Beziehung wurde vor dem Lauf festgelegt und hat den kleinsten Fehler an den der Reihe nach herausgenommenen Landestellen ({{looB}} ppb, gegenüber {{alt.reml.loo}} für die Anpassung innerhalb der Stellen). Die Anpassung innerhalb der Stellen hat den besten Intervall-Score ({{alt.reml.score}} gegenüber {{score}}), deshalb bestimmt sie das obere Ende der Spanne der Gesamtmengen (Abschnitt 4).

**Schritt 4. Spanne.** In jeder Zelle:

```
s²     = τ² + Var(a + b·T) + b²·σ_T² + s_struct²
C_low  = max({{floor}}, C - 1.645·s)
C_high = C + 1.645·s
```

Var(a + b·T) ist die Unsicherheit der angepassten Geraden bei diesem Titanwert, σ_T die Unsicherheit des Titans, und s_struct = |C_A - C| / 1.645 fügt den Abstand zur alternativen Beziehung hinzu, wo die beiden voneinander abweichen. Die Standardabweichung s wird als he3_sigma veröffentlicht.

**Die Untergrenze von {{floor}} ppb** ist der niedrigste Stationsmittelwert, der an einer Landestelle gemessen wurde (Apollo 16, Station 11). Ohne sie fiele das untere Ende in weiten Teilen des Hochlands auf 0 ppb, einen Wert, den kein Mondboden je gezeigt hat. Das untere Ende liegt auf {{floorArea}} % der kartierten Fläche an der Untergrenze, und die Untergrenze macht {{floorShare}} % der niedrigen Gesamtmenge aus (Abschnitt 4).

**Schritt 5. Reife.** Fa und Jin (2007) und Johnson et al. (1999) berücksichtigen die Reife des Bodens. Uns stand kein veröffentlichter Koeffizient zur Verfügung, daher lässt {{model}} die Reife weg. Die Karte der optischen Reife (OMAT) wird nur als Kontext in einer eigenen Ebene gezeigt.

**Schritt 6. Markierungen.**
- Werte über 18 ppb würden als Extrapolation markiert, und kein gemessener Gesamtboden liegt darüber [S58]. Mit {{model}} erreicht keine Zelle diesen Wert.
- Oberhalb von {{maxLat}}° Breite ist jede Helium-3-Ebene leer: in den Rastern, den GeoTIFFs, den Kartenkacheln und den Downloads. Die Titankarten von Kaguya enden dort, es gibt keine Proben, und niemand weiß, ob sehr kalter polarer Boden zusätzliches Helium hält (Abschnitt 8). Die Gesamtmengen gelten für den Mond unterhalb von {{maxLat}}°.

### 3. Eingangsdaten

Das Analyseraster hat 0,25° (1440 × 720 Zellen), einfach zylindrisch, auf der IAU-Mondkugel mit 1737,4 km Radius, Länge positiv nach Osten von -180° bis 180°. Eine Zelle ist am Äquator etwa 7,6 km breit.

| Eingangsgröße | Datensatz | Ursprüngliche Auflösung und Abdeckung | Nachweis |
|---|---|---|---|
| TiO₂ in Gew.-% (Eingang für He-3) | Kaguya Multiband Imager TiO₂, Yang et al. (2023), figshare 24081438 [S55] | 59 m, gelesen bei 237 m, 65° S bis 65° N | Yang et al.; JAXA/SELENE |
| TiO₂ in Gew.-% (Eingang für He-3) | Kaguya Multiband Imager TiO₂, Zhang et al. (2023), Zenodo 7264329 [S56] | 59 m, gelesen bei 237 m, 65° S bis 65° N | Zhang et al.; JAXA/SELENE |
| TiO₂ in Gew.-% (nur Füllung in den Lücken zwischen den Umläufen) | Ensemble aus sechs TiO₂-Produkten: die beiden oben, LROC WAC (Sato et al. 2017) [S26], Lunar Prospector (Prettyman et al. 2006) [S28], Clementine und das Christiansen-Merkmal von Diviner | 0,25° | siehe README des Release |
| TiO₂ in Gew.-% (Titanebene auf der Karte) | LROC WAC TiO₂ (Sato et al. 2017) [S26]. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/ | 400 m, 70° S bis 70° N | NASA/GSFC/Arizona State University |
| FeO und Reife (Kontextebenen) | Kaguya Multiband Imager FeO und optische Reife (Lemelin et al.) [S27]. https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/ | 0,25°, 50° S bis 50° N | JAXA/SELENE; bereitgestellt von USGS Astrogeology |
| Basiskarte | LROC WAC global mosaic, 64 Pixel pro Grad [S30] | etwa 474 m, global | NASA/GSFC/Arizona State University |
| Höhe, Hangneigung | LOLA gridded data record LDEM_64 [S29] | etwa 474 m, global | NASA/GSFC LOLA Science Team |
| Sonnenlicht, Dauerschatten | Karten der mittleren Beleuchtung und der dauerhaft beschatteten Regionen aus LOLA (Mazarico et al. 2011) [S31]. https://imbrium.mit.edu/EXTRAS/ILLUMINATION/ | Quelle 240 m, gemittelt auf etwa 950 m, polwärts von 65° | NASA/GSFC |
| Temperatur | Bolometrisches Maximum und Minimum von Diviner (Williams et al. 2017) [S45] | 0,5°, global | NASA/GSFC/UCLA |
| Kalibrierwerte | Veröffentlichte ³He-Analysen von Gesamtböden, Station für Station (Abschnitt 5) [S58] | Punkt | siehe Abschnitt 5 |

**Detailprodukt für die Vorderseite (he3_fine).** Eine zweite Helium-3-Karte nutzt dasselbe Modell ({{model}}, dieselben Koeffizienten, nicht neu angepasst), aber den Titanmittelwert von Kaguya bei etwa 400 m (1/76°) statt bei 0,25°. Sie deckt 60° S bis 60° N und 90° W bis 90° O ab, die Maria der Vorderseite, auf die Mondfirmen schauen. Der Ausschnitt hat keine Mare-Maske, daher wird auch das Hochland darin berechnet. Der Atlas zeichnet sie, wenn Sie dort hineinzoomen. Berichte und Standortsuche nehmen ihre Zahlen weiter aus dem 0,25°-Raster. Ihr Mittelwert beträgt {{fine.mean}} ppb. Zurück auf 0,25°-Zellen gemittelt, stimmt sie in {{fine.share}} % der Zellen auf 0,5 ppb mit dem veröffentlichten Raster überein. Sie lässt sich auf der Datenseite einzeln herunterladen (he3_fine und die Ebenen ihrer Spanne), wegen ihrer Größe außerhalb des ZIP-Archivs. Ihre Grenzen:

- Die Unsicherheit ist nicht kleiner. Die Spanne ist weiter die von {{model}}, mit der Untergrenze von {{floor}} ppb; die Unsicherheit des Titans beträgt in diesem Maßstab {{sigTFine}} Gew.-%. Ein 400-m-Pixel hat keinen 400-m-Fehler.
- Die Anpassung nutzte Stationsmittelwerte. Sie auf 400-m-Pixel anzuwenden setzt voraus, dass Helium-3 dem Titan auf beiden Skalen gleich folgt; das prüft bisher nichts.
- Es gibt keinen Reifeterm. Frische Krater, die weniger Helium enthalten, werden also nicht abgewertet. Bei 400 m wiegt das schwerer als bei 7,6 km.
- Werte über 18 ppb sind Extrapolation, wie auf der Hauptkarte. Ein einzelnes helles Pixel ist eher ein Fehler der Titankarte als reicher Boden.
- Die Prüfung der 0,25°-Karte an Chang'e-6 gilt unverändert.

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
| Mare Tranquillitatis | {{med.tranq}} | Apollo 11: {{s.a11.m}}, Mittelwert der Gesamtböden [S58] |
| Westlicher Oceanus Procellarum | {{med.proc}} | Chang'e-5: 3,7 und 11,2, zwei Studien [S32, S49] |
| Hochland der Rückseite | {{med.far}} | keiner |

Gesamtmenge bis 3 m für den Mond unterhalb von {{maxLat}}° Breite, summiert aus der niedrigen, zentralen und hohen Ebene: etwa {{t.low}} t (niedrig), {{t.central}} t (zentral) und {{t.high}} t (hoch). Zum Vergleich: Fa und Jin (2007) geben für den ganzen Mond etwa 650.000 t an [S5]. Oberhalb von {{maxLat}}° hat die Karte keine Schätzung und gibt dort daher auch keine Gesamtmenge an.

- **Die zentrale Gesamtmenge hängt von der Beziehung ab.** Mit den vertretbaren Beziehungen aus Abschnitt 2 reicht die zentrale Gesamtmenge von {{t.rangeLo}} t (zwischen Stellen, die zentrale Karte) bis {{t.rangeHi}} t (innerhalb der Stellen); nur die Stellenmittelwerte ergeben {{t.siteOls}} t.
- **Lässt man jeweils eine Stelle weg,** reicht die zentrale Gesamtmenge von {{t.lsoLo}} bis {{t.lsoHi}} t mit der zentralen Beziehung und von {{t.lsoRemlLo}} bis {{t.lsoRemlHi}} t mit der Beziehung innerhalb der Stellen. Sechs Apollo-Stellen legen eine globale Gesamtmenge nicht enger fest, und diese Streuungen enthalten keine Fehler der Titankarten.
- **Niedrig und hoch sind Summen der eigenen Enden jeder Zelle,** also nicht die Spanne der Gesamtmenge: Sie setzen jede Zelle gleichzeitig an ihr 5-%- oder 95-%-Ende.
- Etwa {{highland}} % der zentralen Gesamtmenge liegen in titanarmen Zellen (TiO₂ unter 2 Gew.-%, meist Hochland). Dort beruht der Wert vor allem auf dem Achsenabschnitt der Anpassung.
- Die niedrige Gesamtmenge hängt von der Untergrenze von {{floor}} ppb ab (Abschnitt 2, Schritt 4): Sie macht {{floorShare}} % davon aus. Ohne Untergrenze läge die niedrige Gesamtmenge bei etwa {{t.lowNoFloor}} t.

Entscheidungen, die die Gesamtmenge verändern:
- Eine tiefenabhängige Dichte (Profil nach Carrier) ergibt 5440 kg pro m² Säule bis 3 m statt 4980, etwa 9 % mehr [S33].
- Der gesamte Regolith ist dicker als 3 m: etwa 4 bis 8 m auf den Maria (4,4 bis 8,1 m) und etwa 10 m im Hochland [S23], oder etwa 4 m und 6 m in einer kraterbasierten Karte von 2026 [S39]. Die volle Tiefe mitzuzählen würde die Gesamtmengen erhöhen, vor allem im Hochland.

Deshalb unterscheiden sich veröffentlichte globale Gesamtmengen etwa um das Vierfache (Abschnitt 7). Der Atlas gibt Gesamtmengen nur bis 3 m an und sagt das auch.

### 5. Kalibrierung und Validierung

**Daten.** Für jede Apollo-Stelle ist der Messwert der Mittelwert der veröffentlichten Gesamtanalysen von Oberflächen- und Grabenböden, Station für Station, danach über die Stationen gemittelt (wir nennen ihn T\*v2) [S58]. Bohrkerne, Korngrößenfraktionen, Mineralseparate und Mittelwertzeilen bleiben außen vor, ebenso eine Analyse von Apollo 11, die ohne die Korrektur der Massendiskriminierung gedruckt wurde. Luna 20 nutzt die eine veröffentlichte Gesamtanalyse (Eugster et al. 1975) [S57]. Luna 16 und Luna 24 behalten die von Slyuta et al. (2007) zusammengestellten Werte, weil kein anderer Gesamtwert vorliegt [S23]. Jede Stelle trägt ihre eigene Messunsicherheit, σ_truth. Der Kartenwert an einer Stelle ist das Modell, gemittelt über dieselben Stationen, sodass Karte und Messung dasselbe Gelände abdecken. Eine 0,25°-Zelle der herunterladbaren he3.tif deckt eine größere Fläche ab und kann abweichen (Apollo 11: {{a11.cell}} ppb in seiner Zelle, hier {{s.a11.c}}).

**Warum sich die Messwerte geändert haben.** Frühere Versionen wurden an Slyuta et al. (2007) gemessen, einer Auswahl aus früheren Studien. Für sechs Apollo-Stellen und Luna 20 sind das keine Mittelwerte von Gesamtböden; bei Apollo 11 liegt der Wert von 15,1 ppb über 10 der 11 Gesamtanalysen des Bodens 10084.

| Stelle | Alter Wert (Slyuta 2007) | Mittelwert der Gesamtböden, T\*v2 (ppb) | σ_truth (ppb) |
|---|---|---|---|
| Apollo 11 | {{s.a11.old}} | {{s.a11.m}} | {{s.a11.sig}} |
| Apollo 12 | {{s.a12.old}} | {{s.a12.m}} | {{s.a12.sig}} |
| Apollo 14 | {{s.a14.old}} | {{s.a14.m}} | {{s.a14.sig}} |
| Apollo 15 | {{s.a15.old}} | {{s.a15.m}} | {{s.a15.sig}} |
| Apollo 16 | {{s.a16.old}} | {{s.a16.m}} | {{s.a16.sig}} |
| Apollo 17 | {{s.a17.old}} | {{s.a17.m}} | {{s.a17.sig}} |
| Luna 16 | {{s.l16.old}} | {{s.l16.m}} (Slyuta, unverändert) | {{s.l16.sig}} |
| Luna 20 | {{s.l20.old}} | {{s.l20.m}} (Eugster et al. 1975, eine Analyse) | {{s.l20.sig}} |
| Luna 24 | {{s.l24.old}} | {{s.l24.m}} (Slyuta, unverändert) | {{s.l24.sig}} |
| Chang'e-6 (Test, nie angepasst) | {{s.ce6.old}} | {{s.ce6.m}} | {{s.ce6.sig}} |

Apollo 12, 14 und 15 beruhen auf wenigen Böden oder einem einzigen Labor.

**Karte im Vergleich mit den {{fitN}} Stellen ({{model}}, wie veröffentlicht).**

| Stelle | Gemessenes ³He (ppb) | Karte zentral (ppb) | Spanne der Karte (ppb) | TiO₂ der Karte (Gew.-%) | Innerhalb der Spanne? |
|---|---|---|---|---|---|
| Apollo 11 | {{s.a11.m}} | {{s.a11.c}} | {{s.a11.lo}} bis {{s.a11.hi}} | {{s.a11.ti}} | ja |
| Apollo 12 | {{s.a12.m}} | {{s.a12.c}} | {{s.a12.lo}} bis {{s.a12.hi}} | {{s.a12.ti}} | ja |
| Apollo 14 | {{s.a14.m}} | {{s.a14.c}} | {{s.a14.lo}} bis {{s.a14.hi}} | {{s.a14.ti}} | ja |
| Apollo 15 | {{s.a15.m}} | {{s.a15.c}} | {{s.a15.lo}} bis {{s.a15.hi}} | {{s.a15.ti}} | ja |
| Apollo 16 | {{s.a16.m}} | {{s.a16.c}} | {{s.a16.lo}} bis {{s.a16.hi}} | {{s.a16.ti}} | ja |
| Apollo 17 | {{s.a17.m}} | {{s.a17.c}} | {{s.a17.lo}} bis {{s.a17.hi}} | {{s.a17.ti}} | ja |
| Luna 16 | {{s.l16.m}} | {{s.l16.c}} | {{s.l16.lo}} bis {{s.l16.hi}} | {{s.l16.ti}} | ja |
| Luna 20 | {{s.l20.m}} | {{s.l20.c}} | {{s.l20.lo}} bis {{s.l20.hi}} | {{s.l20.ti}} | ja |
| Luna 24 | {{s.l24.m}} | {{s.l24.c}} | {{s.l24.lo}} bis {{s.l24.hi}} | {{s.l24.ti}} | ja |

Die Apollo-Stellen sind in der Anpassung, daher ist das nicht der faire Test. Der faire Test ist der Leave-one-site-out-Test weiter unten.

**{{prevModel}}, an den neuen Werten bewertet.** Der Kartenwert ist der Wert von {{prevModel}}, wie veröffentlicht, es ändert sich also nur der Messwert. {{prevModel}} wurde an die alten Werte angepasst, die an den Mare-Stellen zu hoch waren; an Mittelwerten der Gesamtböden gemessen liegt es fast überall zu hoch. Fehler mit Vorzeichen sind in diesem Abschnitt Karte minus Messwert; die Anzeigetafel der Vorhersagen rechnet Messwert minus Karte.

| Stelle | Karte {{prevModel}} (ppb) | Fehler gegenüber dem alten Wert | Fehler gegenüber dem neuen Wert |
|---|---|---|---|
| Apollo 11 | {{p.s.a11.c}} | {{p.eOld.a11}} | {{p.e.a11}} |
| Apollo 12 | {{p.s.a12.c}} | {{p.eOld.a12}} | {{p.e.a12}} |
| Apollo 14 | {{p.s.a14.c}} | {{p.eOld.a14}} | {{p.e.a14}} |
| Apollo 15 | {{p.s.a15.c}} | {{p.eOld.a15}} | {{p.e.a15}} |
| Apollo 16 | {{p.s.a16.c}} | {{p.eOld.a16}} | {{p.e.a16}} |
| Apollo 17 | {{p.s.a17.c}} | {{p.eOld.a17}} | {{p.e.a17}} |
| Luna 16 | {{p.s.l16.c}} | {{p.eOld.l16}} | {{p.e.l16}} |
| Luna 20 | {{p.s.l20.c}} | {{p.eOld.l20}} | {{p.e.l20}} |
| Luna 24 | {{p.s.l24.c}} | {{p.eOld.l24}} | {{p.e.l24}} |
| Chang'e-6 | {{p.s.ce6.c}} | {{p.eOld.ce6}} | {{p.e.ce6}} |

**Jeweils eine Stelle weglassen.** Jede der {{fitN}} Landestellen wird aus einer Anpassung ohne sie vorhergesagt, wobei jede Breite neu angepasst wird; Chang'e-5 und Chang'e-6 werden nie angepasst. Bewertet wird der mittlere Intervall-Score auf dem 90-%-Niveau (Gneiting und Raftery 2007: Breite plus das 20-Fache jeder Verfehlung, niedriger ist besser) über die {{fitN}} Stellen und Chang'e-6, wobei jede Spanne um das σ_truth der Stelle erweitert wird, damit ein verrauschter Messwert nicht als Verfehlung zählt. Regeln und Test wurden vor dem Lauf festgeschrieben.

| Modell, 0,25°-Produkt | Fehler, jeweils eine Stelle weggelassen | Intervall-Score, 10 Tests | Dasselbe ohne Chang'e-6 | Fehler bei Chang'e-6, Karte minus Messwert |
|---|---|---|---|---|
| {{model}} | {{looB}} ppb | {{score}} | {{score9}} | {{ce6.err}} ppb |
| {{prevModel}}, wie veröffentlicht | {{p.loo}} ppb | {{p.score}} | {{p.score9}} | {{p.ce6.err}} ppb |
| Formel von {{prevModel}}, an die neuen Werte neu angepasst | {{rf.loo}} ppb | {{rf.score}} | {{rf.score9}} | außerhalb ihrer Spanne |

Beim 400-m-Produkt der Vorderseite beträgt der Intervall-Score {{scoreFine}} ({{score9Fine}} ohne Chang'e-6).

**Wie sicher wir sind.**
- **Der Gewinn gegenüber {{prevModel}} ist klar.** Auf dieselbe Weise an den neuen Werten bewertet, ist {{model}} in jeder Kennzahl besser: ein kleinerer Fehler, wenn jede Stelle weggelassen wird ({{looB}} gegenüber {{p.loo}} ppb), ein besserer Intervall-Score ({{score}} gegenüber {{p.score}}) und ein viel kleinerer Fehler bei Chang'e-6 ({{ce6.err}} gegenüber {{p.ce6.err}} ppb).
- **Der Gewinn gegenüber einer Neuanpassung von {{prevModel}} hängt an Chang'e-6.** Nur an den {{fitN}} Stellen von Apollo und Luna schneidet die Neuanpassung bei 0,25° besser ab als {{model}} ({{rf.score9}} gegenüber {{score9}}). {{model}} liegt vorn ({{score}} gegenüber {{rf.score}}, ein Abstand von {{margin}}), nur weil die Spanne der Neuanpassung bei Chang'e-6 die Messung verfehlt. Das 400-m-Produkt der Vorderseite von {{model}} erreicht {{scoreFine}} mit Chang'e-6 und {{score9Fine}} ohne, besser als die Neuanpassung bei 0,25° ({{rf.score}} und {{rf.score9}}).
- **Die Titankarten haben an diesen Stellen gelernt.** Beide Kaguya-Karten wurden an zurückgebrachten Böden von Apollo und Luna trainiert, daher sind die Tests an den {{fitN}} Stellen für das Titan nicht unabhängig, und die Scores oben schmeicheln dem Modell. Chang'e-6 ist der einzige saubere Test, und er ist ein einzelner Punkt.
- **Neun Stellen können nicht zeigen, dass eine 90-%-Spanne eine 90-%-Spanne ist.** Ohne die Messunsicherheit enthält die Spanne {{cov.ns}} von {{cov.nsN}} Stellen bei 0,25° und {{cov.fineNs}} von {{cov.fineNsN}} beim 400-m-Detail. Neun von neun passt zu jeder Spanne, die tatsächlich in etwa 66 bis 100 % der Fälle zutrifft. Die Streuung τ von Stelle zu Stelle beruht auf {{fitSites}} Stellen.
- **Die Spanne bei Chang'e-6 gibt es in zwei Fassungen.** Die Karte veröffentlicht dort {{s.ce6.lo}} bis {{s.ce6.hi}} ppb. Für die Bewertung erweitern wir sie um die eigene Unsicherheit der Messung ({{ce6.sig}} ppb), das ergibt {{ce6.sLo}} bis {{ce6.sHi}} ppb. Das breitere Intervall dient nur der Bewertung.
- **Ohne das orange Glas von Apollo 17.** Eine Neuanpassung ohne den vulkanischen Boden 74220 mit orangem Glas ergibt dieselbe Wahl und dasselbe Ergebnis: Intervall-Score {{shorty.score}}, zentrale Gesamtmenge {{t.shorty}} t ({{t.shorty}} bis {{t.shortyHi}} t über die Beziehungen hinweg).

**Was das konkret bedeutet.**
- Aus der Anpassung herausgenommen, liegt die Karte an den {{fitN}} Landestellen um etwa {{looB1}} ppb daneben. Bei Chang'e-6, dem einzigen neuen Ort, den wir bewerten können, liegt sie um {{e.ce6}} ppb daneben.
- Alle {{fitN}} Stellen liegen auf der Vorderseite, in niedrigen bis mittleren Breiten und meist auf Maria. Nichts kalibriert die Rückseite oder die Pole.
- Die Karte vergleicht einen Mittelwert über die Stationen einer Landestelle mit wenigen Gramm von jeder Station.
- Werte für Gesamtboden verdecken starke Effekte der Korngröße. Das meiste Helium steckt in Körnern feiner als 100 µm. In einem Boden von Apollo 17 fällt ³He von 8,8 ppb in der feinsten Fraktion auf 1,0 ppb in groben Körnern [S24].
- Ein Apollo-Geologe vertritt die Auffassung, dass Proben bei Entnahme und Lagerung Helium verloren haben und die Laborwerte deshalb zu niedrig sind, vielleicht um bis zu 40 % [S1]. Gemessen hat diesen Verlust niemand. Falls es ihn gibt, sind auch die Kalibrierung und jeder Wert auf der Karte zu niedrig.

**Nicht in der Anpassung.** Böden von Chang'e-5 (Oceanus Procellarum, 2020) und Chang'e-6 (Rückseite, 2024) sind nicht in der Anpassung und dienen als unabhängige Prüfung (Abschnitt 12) [S32, S46, S49]. Chang'e-5 wird außerdem nicht bewertet, weil Zhang et al. (2023) ihre Titankarte daran trainiert haben. Nähme man einen der beiden in die Anpassung auf, entstünde eine neue Modellversion.

### 6. Auflösung

- Analyseraster: 0,25° (etwa 7,6 km am Äquator).
- Detail der Vorderseite: etwa 400 m, aus derselben Formel (Abschnitt 3).
- Die tatsächliche Detailschärfe ist gröber als die Pixel: Ein Modell, das an Stationsmittelwerten von {{fitSites}} Stellen angepasst ist, kann lokale Unterschiede nicht auflösen. Lesen Sie die Karte im Maßstab einer Lavaebene, nicht eines Kraters.

### 7. Unsicherheit

- Die gezeigte Spanne ist in jeder Zelle der Zentralwert plus und minus das 1,645-Fache von s, wobei s die Streuung der Stellenmittelwerte, die Unsicherheit der angepassten Geraden, die Unsicherheit des Titans und den Abstand zur alternativen Beziehung zusammenfasst, mit einer Untergrenze von {{floor}} ppb (Abschnitt 2, Schritt 4).
- **Welche Wahrscheinlichkeit sie trägt.** Sie ist als 90-%-Spanne gebaut. Wurde jede Landestelle der Reihe nach aus der Anpassung herausgenommen, fielen {{cov.cal}} von {{cov.calN}} hinein, und ebenso Chang'e-6. Neun Stellen und eine neue Stelle sind zu wenig, um zu sagen, ob sie in 90 % der Fälle zutrifft.
- Nicht enthalten sind ein möglicher Heliumverlust der Proben (Laborwerte zu niedrig, vielleicht um bis zu 40 %) und Fehler der Titankarten, die ihr Training verdeckt. Als grobe Einschätzung, nicht als berechnetes Intervall, könnten Werte in den Maria um etwa die Hälfte und Werte im Hochland um den Faktor zwei oder mehr danebenliegen.
- Veröffentlichte globale Gesamtmengen liegen etwa um das Vierfache auseinander, vor allem wegen unterschiedlicher Annahmen zu Tiefe und Dichte: etwa 650.000 bis 660.000 t (Fa und Jin 2007 und 2010) [S5, S6], etwa 1 Million t (Wittenberg et al. 1986) [S4] und etwa 2,5 Millionen t (Slyuta et al. 2007, davon 87 % in mächtigem Hochlandboden, gerechnet mit 4,4 bis 10,1 m Regolith bei 1900 bis 2000 kg/m³) [S23]. Unsere zentralen {{t.central}} t ({{t.rangeLo}} bis {{t.rangeHi}} t über die Beziehungen hinweg; niedrig {{t.low}} t, hoch {{t.high}} t) zählen nur die obersten 3 m unterhalb von {{maxLat}}° Breite und sind nicht direkt mit Gesamtmengen für den ganzen Mond über die volle Tiefe vergleichbar.

### 8. Grenzen

1. **Die Pole sind unbekannt.** Einige Autoren argumentieren, dass sehr kalter polarer Boden doppelt so viel Helium oder mehr halten könnte (bis etwa 44 ppb in einer theoretischen Schätzung, schwach gebunden und ohne Beleg) [S23]; Crawford (2015) hält fest, dass dies "is not currently known", also derzeit nicht bekannt ist [S1]. Wir haben die Literatur von 2015 bis 2026 nach einem gemessenen Wert für Helium in kaltem oder beschattetem Boden durchsucht und keinen gefunden, den wir als Grenze nutzen könnten. Auch die Titankarten, die wir nutzen, enden bei {{maxLat}}°. Deshalb ist jede Helium-3-Ebene oberhalb von {{maxLat}}° leer. Eine polare Ebene braucht eine Messung von Helium in polarem oder kaltem Boden, von einem Lander, der Boden erhitzt, oder aus zurückgebrachten polaren Proben.
2. **Die Breite ist kaum geprüft.** Alle {{fitN}} Landestellen liegen innerhalb von 27° um den Äquator. Der Boden von Chang'e-6, bei 41,6° S, fällt in die Spanne der Karte. Das Modell nimmt an, dass sich die Rückhaltung von Helium-3 bis {{maxLat}}° nicht mit der Breite ändert. Jenseits von etwa 42° prüft das keine Probe, die wir bewerten können.
3. **Die besten Stellen sind nicht beprobt.** Die höchsten Zentralwerte liegen an Orten ohne Proben.
4. **Titan steht für Ilmenit.** Glasiger, titanreicher Boden kann wenig Helium enthalten: Der orange Boden von Apollo 17, vulkanisches Glas fast ohne losen Ilmenit, das kaum an der Oberfläche freilag [S63], hat 8,6 Gew.-% TiO₂, aber nur 1,1 ppb in seiner feinsten Fraktion [S24]. Untersuchungen an Chang'e-5 fanden Helium in Bläschen in den glasigen Rändern von Ilmenitkörnern [S13].
5. **Die Titankarten sind an denselben Böden trainiert.** Ihre Fehler an den Landestellen sind kleiner als anderswo, daher sind die Tests in Abschnitt 5 optimistisch.
6. **Kein Reifeterm.** Frisches Auswurfmaterial von Kratern enthält wahrscheinlich weniger Helium, als die Karte zeigt.
7. **Konzentration ist keine Reserve.** Die Karte zeigt, was im Boden sein könnte, nicht, was gewonnen oder verkauft werden könnte. Die Szenariowerkzeuge (Abschnitte 9 und 10) sind Szenarien unter Annahmen.
8. **Das Bild ist statisch.** Das Modell simuliert keinen Heliumverlust über die Zeit.
9. **Die Karte hat schwache Streifen.** Durch die Titankarten von Kaguya ziehen sich von Norden nach Süden schwache Streifen, etwa 1,1° voneinander entfernt, so weit wie ein Umlauf vom nächsten. Unsere Karte behält sie. In den westlichen Ebenen verschieben sie die Schätzung um höchstens etwa 0,3 ppb nach oben oder unten, weit weniger, als die Spanne breit ist.

### 9. Prospektionswert

Der Prospektionswert ordnet Orte unter genannten Annahmen auf einer Skala von 0 bis 100. Er ist keine Ressourcenschätzung; eine klassifizierte mineralische Ressource erfordert Probennahme vor Ort. Alle Gewichte sind veränderbar, und der Link speichert sie, damit sich eine geteilte Karte reproduzieren lässt.

**Nicht validiert.** Der Wert ordnet Orte unter den Annahmen des Modells. Keine Messung hat diese Rangfolge geprüft. Die Analysezellen von 0,25° (etwa 7,6 km) dienen nur der Erkundung.

**Ausschlussgrenzen.** Ein Ort erhält keinen Wert, wenn einer dieser Punkte zutrifft (sofern die Ebene verfügbar ist): weniger als 20 % des Kreises sind bearbeitbar (Hangneigung höchstens 10°; wo dieser Anteil fehlt, mittlere Hangneigung über 15°), Gestein bedeckt mehr als 5 % der Oberfläche, Regolith dünner als 1 m (diese Grenze greift nie: Die modellierte Dicke beträgt überall mindestens 2,5 m). Außerdem gibt es keinen Wert, wo ³He nicht geschätzt wird (oberhalb von {{maxLat}}° Breite und in leer gelassenen Lückenzellen): Die übrigen Faktoren können den Gehalt nicht ersetzen.

**Faktoren.** Jeder Faktor wird mit einer begrenzten linearen Rampe zu einer Zahl von 0 bis 1, `s = clamp((x - x0) / (x1 - x0), 0, 1)`.

| Faktor | Eingang | Wert 0 bei | Wert 1 bei | Standardgewicht | Warum |
|---|---|---|---|---|---|
| Gehalt | zentrales ³He von {{model}} (ppb) | 3 ppb | 18 ppb | 35 | Der Ertrag steigt im Gleichschritt mit dem Gehalt; 18 ppb liegt über jedem gemessenen Gesamtboden, und Werte darüber sind Extrapolation |
| Abbaubare Tiefe | min(Regolithdicke, 3 m), modellierte Regolith-Ebene (Rajšić et al. 2026) [S39] | 1 m | 3 m | 0 | Entwürfe graben bis 3 m [S22, S34]. Die modellierte Dicke beträgt überall mindestens 2,5 m, der Faktor läge also überall bei 0,75 bis 1 und unterscheidet keine Orte: Gewicht 0 |
| Gelände | der niedrigere aus Bearbeitbarkeitswert (Anteil des Kreises mit Hangneigung höchstens 10°, aus 237-m-Pixeln von LOLA: 30 % ergibt 0, 90 % ergibt 1) und Gesteinswert (Gesteinsbedeckung nach Diviner: 0,5 % oder weniger ergibt 1, 2 % oder mehr ergibt 0) [S29, S54] | | | 30 | Ein reicher, aber rauer Ort ist kein Prospekt; der niedrigere Wert verhindert, dass ein ebener, aber steiniger Ort gut abschneidet. Ein Zellmittel über 2 % Gestein bedeutet frischen Auswurf irgendwo in der Zelle |
| Gemessene Probe in der Nähe | Qualität des ³He-Eingangs (Kaguya-Titan 1, Ensemble als Füllung 0,5) × Entfernung zum nächsten Ort mit gemessenem ³He (1 innerhalb von 100 km, fallend auf 0,3 bei 1500 km und darüber) | | | 10 | Orte fern von jedem gemessenen Boden oder auf der gröberen Füllung werden abgewertet; der Faktor steigt nicht mit dem Gehalt |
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
| Gehalt C | Zentralwert von {{model}} am Ort | Abschnitt 2 |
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

**Was eine Maschine mit 100 t/h liefert** (nur bei Tageslicht, Standardwerte): etwa 2,0 kg pro Jahr bei {{med.tranq}} ppb, dem Median des Mare Tranquillitatis, 2,7 kg bei 10 ppb und 5,4 kg bei 20 ppb. Zum Vergleich: 10.000 Liter pro Jahr, der größte angekündigte Kauf, sind etwa 1,35 kg.

**Nicht enthalten.** Start- und Transportkosten, Verschleiß und Reparatur der Maschinen, Betrieb in der Nacht, Mondstaub sowie Energie und Kosten für den Transport des Produkts zur Erde. Mechanische Freisetzung (Zerkleinern oder Rühren statt Erhitzen) ist nicht modelliert: Sie funktionierte im Labor an mit Helium beladenem Simulat, wurde aber an echtem Mondboden nicht gezeigt [S22].

### 11. Reproduzierbarkeit

- Der Code (Pipeline, Kalibrierdatensatz und Skripte) und die Forschungsnotizen zu jeder Version sind öffentlich unter https://github.com/no-donut-for-you/lunar-he3 . Jedes veröffentlichte Raster trägt die Modellkennung ({{model}}) und seine Eingangsdaten in seinem Manifest, und diese Seite nennt die Formeln, Koeffizienten und Werte der Stellen, mit denen sich die zentrale Karte aus den öffentlichen Eingangskarten nachrechnen lässt.
- Bevor {{model}} berechnet wurde, wurden seine Regeln und der Test, den es bestehen musste, aufgeschrieben und festgeschrieben; das Ergebnis wurde danach festgehalten, wie immer es ausfiel. Frühere Versionen bleiben unverändert herunterladbar (Abschnitt 13).
- Jede Änderung an Koeffizienten, Eingangsdaten oder Kalibriertabelle erhält eine neue Modellversion und einen datierten Vermerk, was sich geändert hat und warum. Ändern sich nur die Datendateien, etwa weil Zellen leer bleiben, gibt es eine neue Datenversion (jetzt {{dataset}}) desselben Modells.

### 12. Was diese Karte ändern würde

**Unabhängige Prüfungen.** Zwei Mondböden wurden aus der Anpassung herausgehalten und dienen als Test. Ihr ³He ergibt sich aus den veröffentlichten ⁴He-Mengen und ³He/⁴He-Verhältnissen.

| Ort | Gemessenes ³He (ppb) | Zentralwert der Karte (ppb) | Spanne der Karte (ppb) | In der Spanne? |
|---|---|---|---|---|
| Chang'e-5 (2020, Oceanus Procellarum), Li et al. 2023 | 3,74 (2,53 bis 4,56) | {{s.ce5.c}} | {{s.ce5.lo}} bis {{s.ce5.hi}} | nicht bewertet |
| Chang'e-5, Zhang et al. 2024 | 11,2 (etwa 10,1 bis 12,3) | {{s.ce5.c}} | {{s.ce5.lo}} bis {{s.ce5.hi}} | nicht bewertet |
| Chang'e-6 (2024, Rückseite), Zhang et al. 2026 | {{s.ce6.m}} (σ_truth {{ce6.sig}}) | {{s.ce6.c}} | {{s.ce6.lo}} bis {{s.ce6.hi}} | ja |

Bei Chang'e-6 zeigt die Karte {{s.ce6.c}} ppb gegenüber {{s.ce6.m}} gemessenen, innerhalb der gezeigten Spanne [S46]; {{prevModel}} zeigte dort {{p.s.ce6.c}} ppb. Bei Chang'e-5 widersprechen sich die beiden veröffentlichten Messungen etwa um das Dreifache: 3,7 ppb (Li et al. 2023) und 11,2 ppb (Zhang et al. 2024), beide am Gesamtboden auf dieselbe Weise gemessen, an verschiedenen Schaufelproben [S32, S49]. **Wie Chang'e-5 gezählt wird, überall auf dieser Website.** Ein Ort mit zwei veröffentlichten Werten. Wir zählen ihn einmal und bewerten ihn nicht, weder als innerhalb noch als außerhalb, bis eine dritte Messung klärt, welcher Wert gilt. Er ist auch kein sauberer Test von {{model}}, weil Zhang et al. (2023) ihre Titankarte an Böden von Chang'e-5 trainiert haben. Die {{s.ce5.c}} ppb der Karte liegen zwischen beiden Werten.

**Sonnenwind auf der Rückseite.** Zhang et al. (2026) finden im Boden von Chang'e-6 etwa 2,5-mal weniger Helium als im Boden von Chang'e-5, der im selben Labor gemessen wurde, bei etwa 2,8-mal weniger Ilmenit, und berichten, dass Ilmenit eine entscheidende Rolle dabei spielt, wie viel Helium der Boden enthält [S46, S49]. Dass die Rückseite kein Plus durch ihren zusätzlichen Sonnenwind zeigt, ist unsere Lesart dieser Zahlen, und deshalb hat die Karte seit {{prevModel}} keinen Term für zusätzlichen Sonnenwind auf der Rückseite.

**Ein Test, den die Karte nicht gut besteht.** Im selben Labor gemessen, enthält Boden von Chang'e-5 etwa {{ce56.lab}}-mal so viel Helium wie Boden von Chang'e-6. Unsere Karte kommt auf etwa das {{ce56.map}}-Fache ({{s.ce5.c}} gegenüber {{s.ce6.c}} ppb). Sie zeigt zwischen diesen beiden Böden weniger Kontrast als die Messungen.

Die Bodenreife (Kaguya OMAT) als zweiter Hinweis half nicht, als sie an einer früheren Version getestet wurde: Als linearer Term erhöhte sie den Leave-one-out-Fehler. Hohe Werte auf jungen Lavaebenen sollten Sie mit diesem Wissen lesen.

**Was sie als Nächstes ändern könnte.**

- Instrumente auf Landern, die Boden erhitzen und das freigesetzte Gas messen. Das Massenspektrometer MSOLO der NASA, von Magna Petra auf einem Lander von ispace gebucht (jetzt Mission 4 oder später, geplant für 2029), und die von der NASA finanzierte Extraktionsnutzlast von Interlune, geplant auf einem kommerziellen Lander im Jahr 2028 [S47, S53]. Daten aus erhitztem Boden würden auch die Freisetzungskurve und den Auffangfaktor prüfen (Abschnitt 10).
- Laborwerte für Helium-3 aus zurückgebrachten Proben: weiterer Boden von Chang'e-5 und Chang'e-6 sowie künftige Probenrückführungsmissionen. Chang'e-7 und Chang'e-8 bringen keinen Boden zurück.
- Weitere Gesamtanalysen bei Apollo 12, 14 und 15 sowie bei Luna 16 und 24, wo der Messwert auf wenigen Böden beruht.

Womit sich die Karte nicht prüfen lässt: Griffin-1 (frühestens Januar 2027) landet nahe dem Südpol, im Gebiet oberhalb von {{maxLat}}°, für das die Karte keine Schätzung für Helium-3 angibt. Und Kameras, ob in der Umlaufbahn oder auf einem Rover, wie die von Interlune auf Griffin-1, erfassen Titan, also den Hinweis, den das Modell selbst nutzt, und die Bodenreife. Ihre Schätzungen können eine Karte, die aus Titan entsteht, daher nicht überprüfen [S47].

Jede neue Messung wird mit der veröffentlichten Karte verglichen, und jede Änderung am Modell ergibt eine neue Version (Abschnitt 11).

### 13. Was sich in {{model}} geändert hat

{{model}} ({{modelDate}}) ersetzt {{prevModel}} ({{prevDate}}). Die Regeln wurden vor dem Lauf aufgeschrieben und festgeschrieben, ebenso der Test, den das Modell gegenüber {{prevModel}} und gegenüber einer Neuanpassung von {{prevModel}} an die neuen Werte bestehen musste (Abschnitt 5). Was sich geändert hat und warum:

- **Die Messwerte, an denen wir prüfen.** Mittelwerte der Gesamtböden pro Stelle (T\*v2) statt der von Slyuta et al. (2007) zusammengestellten Werte, die an sechs Apollo-Stellen und bei Luna 20 keine Mittelwerte von Gesamtböden sind. Luna 16 und Luna 24 behalten die Werte von Slyuta. Jede Stelle trägt jetzt ihre eigene Messunsicherheit, und die Fehler von {{prevModel}} sind an den neuen Werten neu berechnet (Abschnitt 5).
- **Eine Beziehung, angepasst zwischen Stellen.** He-3 = {{fx.c0}} + {{fx.c1}} × TiO₂, angepasst an {{fitSoils}} Gesamtböden von {{fitSites}} Apollo-Stellen, sodass die Steigung aus den Unterschieden zwischen den Stellen stammt. Die Anpassung innerhalb der Stellen ({{fx.r0}} + {{fx.r1}} × TiO₂) ist die erklärte Alternative und erweitert die Spanne, wo die beiden voneinander abweichen.
- **Eine neue Titankarte.** Der Mittelwert zweier Karten des Kaguya Multiband Imager (Yang et al. 2023; Zhang et al. 2023) statt der Mischung aus LROC WAC und Lunar Prospector. Beide wurden an Böden von Apollo und Luna trainiert, daher sind die Tests an den Stellen optimistisch (Abschnitt 5).
- **Maria niedriger, Hochland der Rückseite höher.** Der Median des Hochlands der Rückseite steigt von {{p.med.far}} auf {{med.far}} ppb. Bei Chang'e-6 fällt der Zentralwert von {{p.s.ce6.c}} auf {{s.ce6.c2}} ppb ({{s.ce6.m}} gemessen), und die Spanne dort, {{s.ce6.lo}} bis {{s.ce6.hi}} ppb, enthält jetzt die Messung. Die Spannen sind insgesamt enger.
- **Die Gesamtmenge bleibt etwa gleich.** Zentral {{t.central}} t gegenüber {{p.t.central}} t für {{prevModel}} auf derselben Fläche, veröffentlicht mit ihrer Spanne über die Beziehungen hinweg, {{t.rangeLo}} bis {{t.rangeHi}} t. Die hohe Gesamtmenge fällt von {{p.t.high}} auf {{t.high}} t.
- **Die Untergrenze** ist jetzt der niedrigste Stationsmittelwert, der an einer Landestelle gemessen wurde ({{floor}} ppb, Apollo 16, Station 11), keine Annahme.
- **Detailkarte der Vorderseite.** Auch die 400-m-Karte nutzt die neue Formel, ihre Werte haben sich also ebenfalls geändert.
- **Nicht geändert.** Kein Reifeterm und kein Sonnenwindterm.

**Datenversion {{dataset}} (22. Dezember 2026): dasselbe Modell auf einer kleineren Karte.** Die Formel, die Tests, die Scores und jeder aus den Kaguya-Karten gelesene Wert sind unverändert. Zwei Gruppen gefüllter Zellen sind jetzt leer:

- **Das Band von 65° bis 70° Breite.** Die Titankarten von Kaguya enden bei {{maxLat}}°. Jenseits davon nutzten die früheren Dateien das Ensemble, ohne dass eine Kaguya-Karte darin steckte. Die höchsten Werte der ganzen Karte lagen dort, auf titanarmem Hochlandboden, und kein zurückgebrachter Boden kann sie prüfen. Sie erschienen als helle Punkte nahe den Polen.
- **{{cut.cells}} Zellen unterhalb von {{maxLat}}°.** In den Lücken zwischen den Umläufen von Kaguya bleibt ein gefüllter Wert jetzt nur stehen, wenn er höchstens {{cut.step}} ppb über der Kaguya-Zelle mit dem höchsten Wert im Abstand von bis zu {{cut.window}}° in Breite und Länge liegt. Die geleerten Zellen zeigten bis zu {{cut.top}} ppb, während keine Kaguya-Zelle in diesem Umkreis mehr als {{cut.around}} zeigt. Die übrigen {{cut.kept}} von {{cut.filled}} gefüllten Zellen bleiben, markiert mit Qualitätscode 1.

Der weggelassene Teil enthielt etwa {{cut.t}} t, daher sinkt die zentrale Gesamtmenge von {{cut.before}} auf {{t.central}} t. Die 400-m-Karte der Vorderseite folgt derselben Regel. Ab dieser Version ändert sich das Modell nur noch, wenn eine neue Messung oder eine externe Prüfung einen Grund dafür liefert.

**Versionen.**

| | {{model}} ({{modelDate}}) | {{prevModel}} ({{prevDate}}) |
|---|---|---|
| Messwerte, an denen geprüft wird | Mittelwerte der Gesamtböden pro Stelle (T\*v2) | Slyuta et al. (2007) |
| Zentrale Beziehung | zwischen Stellen, {{fx.c0}} + {{fx.c1}} × TiO₂ | nur Titan, angepasst an 9 Werte der Stellen |
| Titaneingang | Mittelwert des Kaguya Multiband Imager | Mischung aus LROC WAC und Lunar Prospector |
| Spanne | zentral ± 1,645 s, Untergrenze {{floor}} ppb | Streuung dreier Versionen, um eine feste Breite erweitert, Untergrenze {{p.floor}} ppb |
| Oberhalb von {{maxLat}}° Breite | in jeder Ebene leer | Werte bis 70°, darüber leer |
| Fehler, jeweils eine Stelle weggelassen, neue Werte | {{looB}} ppb | {{p.loo}} ppb |
| Intervall-Score, 10 Tests, neue Werte | {{score}} | {{p.score}} |
| Zentralwert Chang'e-6 (gemessen {{s.ce6.m}}) | {{s.ce6.c2}} ppb, Spanne {{s.ce6.lo}} bis {{s.ce6.hi}} | {{p.s.ce6.c}} ppb, Spanne {{p.s.ce6.lo}} bis {{p.s.ce6.hi}} |
| Median Mare Tranquillitatis | {{med.tranq}} ppb | {{p.med.tranq}} ppb |
| Gesamtmenge, oberste 3 m, unterhalb von {{maxLat}}° (niedrig, zentral, hoch) | {{t.low}}, {{t.central}}, {{t.high}} t | {{p.t.low}}, {{p.t.central}}, {{p.t.high}} t |
| Dateien | [downloads/lha-1.3.2](/downloads/lha-1.3.2/SHA256SUMS); frühere Datenversionen [1.3.1](/downloads/lha-1.3.1/SHA256SUMS) und [1.3](/downloads/lha-1.3/SHA256SUMS), unverändert erhalten | [downloads/lha-1.2](/downloads/lha-1.2/SHA256SUMS) und [downloads/lha-1.1](/downloads/lha-1.1/SHA256SUMS), unverändert erhalten |

Auf der Anzeigetafel der Vorhersagen bleibt jeder Wert so stehen, wie er registriert wurde. Die Werte von {{model}} wurden am 22. Dezember 2026 als zweiter Satz registriert, neben dem ersten, der von einem früheren Modell stammt. Jeder Satz wird als Vorhersage seines eigenen Modells bewertet, und die Werte anderer Versionen stehen nur zum Vergleich daneben.

## Quellen

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 bis 167. https://doi.org/10.1177/0309133314567585 (Preprint https://arxiv.org/abs/1410.6865)
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. Zitiert nach S1.
- **S4** Wittenberg, L. J., Santarius, J. F. and Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 bis 178. https://doi.org/10.13182/FST86-A24972
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 bis 23. https://doi.org/10.1016/j.icarus.2007.03.014
- **S6** Fa, W. and Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 bis 4009. https://doi.org/10.1007/s11434-010-4198-9
- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 bis 388. https://doi.org/10.1029/1998GL900305
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth's plasmasheet. *Annales Geophysicae* 25, 2037 bis 2044. https://doi.org/10.5194/angeo-25-2037-2007
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. and Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 bis 325. https://doi.org/10.1016/j.icarus.2016.08.012
- **S8** NASA Science (2008). The Moon and the magnetotail ("takes about six days to cross", also etwa sechs Tage für die Durchquerung). https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail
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
- **S55** Yang, C. et al. (2023). *Nature Communications* 14, 7554. Elementkarten des Kaguya Multiband Imager mit Deep Learning. https://doi.org/10.1038/s41467-023-43358-0. Verwendete TiO₂-Karte: die Version ohne Böden von Chang'e-5, figshare https://doi.org/10.6084/m9.figshare.24081438
- **S56** Zhang, L. et al. (2023). *Icarus* 397, 115505. https://doi.org/10.1016/j.icarus.2023.115505. TiO₂-Karte des Kaguya Multiband Imager, kalibriert an Böden von Apollo, Luna und Chang'e-5. Daten: https://doi.org/10.5281/zenodo.7264329
- **S57** Eugster, O. et al. (1975). Proceedings of the 6th Lunar Science Conference, 1989 bis 2007. Gesamtboden von Luna 20, eine Teilprobe: 2,33 ppb ³He.
- **S58** Kalibrierdatensatz von Helunar pro Probe (2026): 685 veröffentlichte Heliumanalysen von 106 Proben aus 32 Arbeiten, mit Stationen, Transkription und Korrekturen, in data/calibration/ von https://github.com/no-donut-for-you/lunar-he3 . Bodenchemie aus dem Handbook of Lunar Soils (Morris et al. 1983, JSC 19069), https://www.lpi.usra.edu/lunar/samples/LunarSoils.pdf
- **S63** NASA Lunar Sample Compendium (Meyer, 2010), Probe 74220, der orange Boden von Apollo 17: 66 bis 84 % oranges Glas, 7 bis 29 % schwarzes Glas, höchstens 0,3 % Ilmenitkörner und ein Expositionsindex (Is/FeO) von 1, extrem unreif. https://curator.jsc.nasa.gov/lunar/lsc/74220.pdf

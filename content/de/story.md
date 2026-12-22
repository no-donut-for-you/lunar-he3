---
id: story
title: "Helium-3 auf dem Mond: die Geschichte in neun Schritten"
lang: de
status: draft
updated: 2026-12-22
# view.layer: he3 | tio2 | basemap | illumination. view.zoom: 1 (whole globe) to 2.4 (closest).
# lat/lon are camera targets in degrees, east positive.
chapters:
  - id: sun-to-soil
    title: "Von der Sonne in den Boden"
    claim: "Seit Milliarden Jahren trägt die Sonne Helium in den Mondstaub."
    lead: "Der Sonnenwind trifft auf den ungeschützten Mond und bleibt im Staub stecken. Etwa 1 von 2400 seiner Heliumatome ist die seltene leichte Form, Helium-3."
    keyLabel: "Helium-3 je Helium-4-Atom im Sonnenwind"
    view: { layer: basemap, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "etwa 1 zu 2400"
      label: "Helium-3-Atome je Helium-4-Atom im Sonnenwind (veröffentlichte Werte: 1 zu 2200 bis 1 zu 2700)"
      sources: [S3, S50, S1]
    key:
      short: "1 zu 2400"
      kind: measured
      format: "1 zu {n}"
      rangeCaption: "Veröffentlichte Werte, gemessen von Raumsonden"
      range: { low: 2200, central: 2400, high: 2700, min: 2000, max: 2800 }
    body: >
      Die Sonne bläst einen dünnen Strom von Teilchen ins All, den Sonnenwind.
      Die Lufthülle und das Magnetfeld der Erde halten ihn von unserem Boden fern.
      Der Mond hat beides nicht, also treffen die Teilchen direkt auf seine
      Oberfläche und bleiben im Staub stecken, Stück für Stück, über Milliarden
      Jahre. Die meisten sind Wasserstoff. Einige Prozent sind Helium, und ein
      winziger Teil dieses Heliums ist die seltene leichte Form, Helium-3.

  - id: why-titanium
    title: "Warum Titan wichtig ist"
    claim: "Ein dunkles Mineral hält das Helium am besten."
    lead: "Ilmenit, ein titanreiches Mineral, hält weit mehr Helium als andere häufige Mondminerale. Eine Studie spricht vom 10- bis 100-Fachen. Satelliten kartieren Titan aus der Umlaufbahn, so lässt sich Helium-3 auch dort schätzen, wo niemand gelandet ist."
    keyLabel: "Helium in Ilmenit im Vergleich zu anderen Mineralen, eine veröffentlichte Schätzung"
    view: { layer: tio2, lat: 8.5, lon: 31.4, zoom: 2 }
    figure:
      value: "10- bis 100-mal"
      label: "So viel mehr Helium hält das Mineral Ilmenit als andere häufige Minerale des Mondes. Eine veröffentlichte Schätzung; einen Labortest dahinter haben wir nicht gefunden"
      sources: [S25, S2, M1]
    key:
      short: "10- bis 100-mal"
      kind: modelled
    map: { site: tranquillitatis, layer: tio2 }
    body: >
      Nicht jeder Mondstaub hält Helium gleich gut. Ein dunkles, titanreiches
      Mineral namens Ilmenit hält es viel besser als andere Minerale. Darum enthalten
      Böden aus titanreicher Lava in der Regel am meisten Helium-3. Satelliten können
      Titan aus der Umlaufbahn kartieren, und so lässt sich Helium-3 auch an
      Orten schätzen, die nie jemand besucht hat. Trotzdem ist Helium-3 sehr
      selten: etwa 4 Milliardstel (ppb) in einer durchschnittlichen Bodenprobe.
      Auf unserer Karte liegt die Mondoberfläche insgesamt eher bei 2 bis 3, weil
      sie größtenteils aus hellem Hochland mit wenig Titan besteht.

  - id: old-soil
    title: "Alter Boden enthält mehr"
    claim: "Je länger der Boden im Sonnenwind liegt, desto mehr enthält er."
    lead: "Alter Boden sammelt Helium schon länger als frisches Gestein aus jungen Kratern. Kleine Einschläge mischen es in die oberen Meter."
    keyLabel: "Tiefe mit etwa gleich viel Gas, Apollo-Bohrkerne"
    view: { layer: basemap, lat: 9.6, lon: -20.1, zoom: 2.2 }
    figure:
      value: "2 bis 3 m"
      label: "Tiefe, über die Bohrkerne von Apollo ungefähr gleich viel Gas aus dem Sonnenwind zeigen. Tiefer hat Apollo nicht gebohrt"
      sources: [S1, S2, M1]
    key:
      short: "2 bis 3 m"
      kind: measured
    map: { at: "9.6,-20.1", layer: basemap, label: "Krater Copernicus" }
    body: >
      Je länger ein Stück Boden dem Sonnenwind ausgesetzt war, desto mehr Helium
      hat es gesammelt. Fachleute nennen das Reife. Rund um junge Krater
      wie Copernicus hier liegt frisches Gestein, das der Einschlag ausgeworfen
      hat. Es sieht hell aus, weil es noch nicht lange freiliegt.
      Kleine Meteoriten wühlen die oberste Schicht ständig um und
      verteilen das Helium so über die ersten paar Meter. Unsere Karte nutzt das
      Bodenalter nicht: Als wir es in eine frühere Version aufnahmen, lag die
      Karte in unseren Tests weiter daneben.

  - id: best-spots
    title: "Wo die besten Stellen liegen"
    claim: "Die reichsten Ebenen enthalten etwa {{med.proc0}} bis {{med.tranq0}} Teile pro Milliarde."
    lead: "Zwei dunkle, titanreiche Ebenen auf der Vorderseite fallen auf: das Meer der Ruhe und der Ozean der Stürme. Das sind unsere Schätzungen, und die Spanne an jedem Punkt ist breiter."
    keyLabel: "Median auf den reichsten Ebenen"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "etwa {{med.proc0}} bis {{med.tranq0}} ppb"
      label: "Median unserer zentralen Schätzung auf den titanreichsten Ebenen (westlicher Oceanus Procellarum, Mare Tranquillitatis); die Spanne an jedem Punkt ist breiter. Der einzige gemessene Boden im westlichen Procellarum, von Chang'e-5, ergab in einer Studie 3,7 ppb und in einer anderen 11,2 ppb"
      sources: [M1, S1, S5, S23, S32, S49, S46]
    key:
      short: "{{med.proc0}} bis {{med.tranq0}} ppb"
      note: "Die Mitte unserer Schätzung auf den reichsten Ebenen. Die Spanne an jedem Punkt ist breiter."
      kind: modelled
      ref: "site:Apollo 11"
      format: "{n} ppb"
      rangeCaption: "Am Landeplatz von Apollo 11: unsere Spanne und der dort gemessene Boden"
      measured: "Boden von Apollo 11"
    map: { site: procellarum }
    body: >
      Folgt man dem Titan, stechen auf der Vorderseite zwei dunkle Ebenen
      hervor: das Meer der Ruhe (Mare Tranquillitatis), wo Apollo 11 landete,
      und der riesige Ozean der Stürme (Oceanus Procellarum). Unsere Karte schätzt Helium-3 allein aus dem Titan, so wie es die japanische Sonde Kaguya gesehen hat. Seit {{model}} wird sie am Mittelwert der an jeder
      Landestelle gemessenen Böden geprüft, und der liegt für die meisten
      Apollo-Stellen niedriger als die bisher verwendeten Werte. Deshalb und
      wegen neuerer Titankarten fallen die Ebenen jetzt niedriger aus als in
      früheren Versionen. Von der Rückseite ist bisher nur ein Boden gemessen,
      der von Chang'e-6. Sein Helium folgt dem Ilmenit, berichtet das Team,
      das ihn gemessen hat, und der gemessene Wert liegt innerhalb unserer
      Spanne. Die Rückseite hat nur wenige titanreiche Ebenen: Ihr Hochland
      kommt auf etwa {{med.far}} ppb. Eine Grenze bleibt: Die Landestellen, an
      denen die Karte geprüft wird, liegen höchstens 27° vom Äquator entfernt.
      Chang'e-6, bei etwa 42° südlicher Breite, ist die einzige Prüfung jenseits
      davon, die wir bewerten können, und näher an den Polen gibt es gar keine.

  - id: how-much
    title: "Wie viel es gibt"
    claim: "Etwa {{t.central}} Tonnen, sehr dünn verteilt."
    lead: "Das ist unsere zentrale Schätzung für das Helium-3 in den oberen 3 Metern des Mondes, zwischen {{maxLat}}° Nord und {{maxLat}}° Süd. Auf den beiden reichsten Ebenen enthält ein Quadratkilometer, 3 Meter tief abgetragen, nur etwa {{kg.proc}} bis {{kg.tranq}} Kilogramm."
    keyLabel: "Helium-3, Mond unterhalb von {{maxLat}}°"
    view: { layer: he3, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "etwa {{kg.proc}} bis {{kg.tranq}} kg pro km²"
      label: "Helium-3 in den obersten 3 m der beiden reichsten Ebenen, bei {{med.proc0}} bis {{med.tranq0}} ppb (unsere Mediane). 100 kg wären es nur, wenn ältere Schätzungen von 20 ppb zuträfen"
      sources: [M1, S1, S5, S23, S25, S61, E1]
    key:
      kind: modelled
      ref: inventory
      format: "{n} t"
      unit: "t"
      marks: [{ value: 650000, kind: published, label: "Fa & Jin" }, { value: 2470000, kind: published, label: "Slyuta" }]
    map: { site: tranquillitatis }
    body: >
      Unsere zentrale Schätzung liegt bei etwa {{t.central}} Tonnen Helium-3 in
      den obersten 3 Metern des Mondes, zwischen {{maxLat}}° Nord und
      {{maxLat}}° Süd. Unsere niedrige Karte ergibt insgesamt etwa {{t.low}}
      Tonnen, unsere hohe etwa {{t.high}}. Andere vertretbare Anpassungen der Formel an dieselben Böden ergeben höhere Gesamtmengen, bis zu {{t.rangeHi}} Tonnen. Etwa {{highland}} % unserer Gesamtmenge liegen in titanarmem Boden, vor allem im Hochland, wo die Schätzung
      auf einer Anpassung an Böden von nur {{fitSites}} Apollo-Stellen
      beruht. Veröffentlichte Schätzungen für den
      ganzen Mond reichen von etwa 650.000 bis etwa 2,5 Millionen Tonnen. Die große Streuung kommt vor allem daher, dass
      Studien unterschiedliche Bodentiefen und Dichten annehmen und
      unterschiedliche Heliummengen im Hochland. So oder so ist das Helium-3 sehr dünn
      verteilt. Auf den beiden reichsten Ebenen enthält ein Quadratkilometer
      Land, 3 Meter tief abgetragen, nur etwa {{kg.proc}} bis {{kg.tranq}}
      Kilogramm Helium-3. Die Welt verbraucht ein paar Kilogramm im Jahr, die
      Menge ist also nicht die Frage. Entscheidend ist, was jedes Gramm kostet.

  - id: getting-it-out
    title: "Wie man es gewinnen würde"
    claim: "Etwa {{dig.tranq}} Tonnen Boden für ein Gramm."
    lead: "Man würde losen Boden aufnehmen, ihn auf etwa 700 °C erhitzen und das austretende Gas auffangen. Schwierig ist die Menge: riesige Bodenmengen für einen winzigen Ertrag."
    keyLabel: "Boden für 1 Gramm Helium-3"
    view: { layer: he3, lat: 8.5, lon: 31.4, zoom: 2.4 }
    figure:
      value: "etwa {{dig.tranq}} Tonnen"
      label: "Boden, der für 1 Gramm Helium-3 bei {{med.tranq0}} ppb (unser Median auf den besten Ebenen) und realistischer Ausbeute abgebaut werden muss (etwa 72 Tonnen bei 20 ppb)"
      sources: [M1, S22, S34, E1]
    key:
      short: "{{dig.tranq}} t Boden"
      kind: modelled
    map: { site: tranquillitatis }
    body: >
      Helium-3 steckt nicht in Gasblasen, die man anbohren kann. Man müsste losen
      Boden abschöpfen, den feinsten Staub aussieben und ihn auf etwa 700 °C
      erhitzen. Das setzt 80 bis 90 % des eingeschlossenen Helium-3 frei. Rütteln
      könnte viel von dem Gas auch ohne Wärme lösen, doch gezeigt ist das bisher
      nur an künstlichem Mondboden. Danach trennt man das Helium-3 von weit
      größeren Mengen Wasserstoff und gewöhnlichem Helium.
      Schwierig ist vor allem die Größenordnung: Maschinen müssten riesige Mengen Boden
      abbauen und erhitzen, für eine sehr kleine Ausbeute.

  - id: who-wants-it
    title: "Wer es will und warum"
    claim: "Käufer haben für Helium-3 vom Mond unterschrieben, bevor dort jemand welches abgebaut hat."
    lead: "Die Nachfrage kommt heute von extrem kalten Kühlgeräten für Quantencomputer und Labore, nicht von Kraftwerken. Die USA geben jährlich nur einige tausend Liter frei, und weltweit sind es vielleicht 22.000 bis 30.000."
    keyLabel: "Vereinbarter Kauf, Bluefors von Interlune"
    view: { layer: basemap, lat: 15, lon: -20, zoom: 1.2 }
    figure:
      value: "bis zu 10.000 Liter im Jahr"
      label: "Helium-3, dessen Kauf der Kühltechnikhersteller Bluefors mit Interlune vereinbart hat, 2028 bis 2037 (etwa 1,35 kg im Jahr)"
      sources: [S10, S9, S48, S61]
    key:
      short: "bis zu 10.000 L im Jahr"
      kind: claimed
    map: { site: procellarum }
    body: >
      Heute kommt die Nachfrage nicht von Kraftwerken. Sie kommt von extrem kalten Kühlgeräten für Quantencomputer und Physiklabore und von Strahlungsdetektoren. Auf der Erde entsteht Helium-3 vor allem beim langsamen Zerfall von Tritium. Die USA geben jährlich nur einige tausend Liter frei, und weltweit sind es vielleicht 22.000 bis 30.000. Deshalb haben einige Käufer schon Verträge über Helium-3 vom Mond geschlossen, bevor dort überhaupt jemand welches gewonnen hat. Interlune ist bei den meisten dieser Verträge der Verkäufer und sagt, dass seine ersten Lieferungen Helium-3 sein könnten, das auf der Erde aus Helium abgetrennt wurde.

  - id: fusion-power
    title: "Könnte es die Erde mit Energie versorgen?"
    claim: "Ein möglicher Brennstoff für einen Reaktor, den es noch nicht gibt."
    lead: "Bei der Fusion von Helium-3 fiele wenig radioaktiver Abfall an, doch bisher hat keine Anlage daraus mehr Energie gewonnen, als sie verbrauchte. Für ein Zehntel des weltweiten Strombedarfs im Jahr 2040 müsste man jedes Jahr mehr als tausend Quadratkilometer abtragen."
    keyLabel: "Abzutragende Fläche auf den reichsten Ebenen unserer Karte, für 10 % des Weltstrombedarfs 2040"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "etwa {{km2.tranq}} bis {{km2.proc}} km² im Jahr"
      label: "Boden, der 3 m tief abgebaut werden müsste, um 10 % des für 2040 erwarteten Weltstrombedarfs zu decken, bei den {{med.proc0}} bis {{med.tranq0}} ppb der reichsten Ebenen auf unserer Karte. Eine Übersichtsarbeit von 2015 nennt 500 km² im Jahr für Boden mit 20 ppb"
      sources: [M1, S1, S59, S62, E1]
    key:
      short: "über 1000 km² im Jahr"
      kind: modelled
    map: { site: procellarum }
    body: >
      Theoretisch könnte Helium-3 der Brennstoff für eine Form der Kernfusion sein,
      die wenig radioaktiven Abfall erzeugt. Ein Gramm könnte so viel Wärme freisetzen wie
      die Verbrennung von etwa 24 Tonnen Kohle. Testanlagen haben Helium-3 schon
      verschmolzen, aber keine hat dabei mehr Energie gewonnen, als sie
      verbrauchte, und der Brennstoff muss etwa drei- bis fünfmal so heiß sein
      wie der, den die meisten Fusionsprojekte nutzen (Deuterium und Tritium). Um
      ein Zehntel des Stroms zu liefern, den die Welt 2040 voraussichtlich
      verbraucht, müsste man bei den Gehalten auf unserer Karte jedes Jahr mehr
      als tausend Quadratkilometer abtragen.

  - id: unknowns
    title: "Was wir noch nicht wissen"
    claim: "Die Karte ist an Boden von nur {{fitN}} Orten geprüft."
    lead: "Wurde jeder Ort der Reihe nach aus der Anpassung genommen, enthielt die Spanne alle {{cov.calN}}, aber neun Orte können nicht beweisen, wie oft sie zutrifft. Die Pole und die reichsten Stellen wurden nie beprobt."
    keyLabel: "Landestellen, an denen die Karte geprüft wird"
    view: { layer: illumination, lat: -89.9, lon: 0, zoom: 2 }
    figure:
      value: "9 Orte"
      label: "Landestellen von Apollo und Luna mit gemessenem Helium-3, an denen unsere Karte geprüft wird, alle auf der Vorderseite. Die Formel selbst ist an Böden von {{fitSites}} Apollo-Stellen angepasst"
      sources: [M1, S23, S32, S46, S49, S60]
    key:
      short: "9 Orte"
      kind: measured
      ref: "site:Chang'e-5"
      format: "{n} ppb"
      rangeCaption: "Bei Chang'e-5, einem Ort, der nicht in die Anpassung einging: unsere Spanne und zwei gemessene Böden"
      measured: "Li 2023"
      marks: [{ value: 11.2, kind: measured, label: "Zhang 2024" }]
    map: { site: shackleton, layer: illumination }
    body: >
      Unsere Karte ist eine Schätzung, geprüft an Boden von nur {{fitN}}
      Orten. Wird jeder der Reihe nach aus der Anpassung herausgenommen,
      liegt sie dort um etwa {{looB1}} ppb daneben, und die Spanne enthielt
      alle {{cov.calN}}. Das klingt besser, als es ist: Die Titankarten
      wurden an denselben Böden trainiert, und neun Orte können nicht
      zeigen, wie oft die Spanne zutrifft. Bei Chang'e-6, einem Boden, den
      wir herausgehalten haben, liegt die Karte um {{e.ce6}} ppb daneben. Bei Chang'e-5 widersprechen sich zwei Studien (3,7 und
      11,2 ppb), daher bewerten wir es noch nicht. Die reichsten Stellen der
      Karte wurden nie beprobt. Manche Proben könnten auf dem Weg zur Erde Helium verloren
      haben, die echten Werte könnten also höher sein. Die Titankarten, die
      wir nutzen, enden bei {{maxLat}}° Breite, und niemand weiß, wie viel
      Helium die sehr kalten Pole halten, darum zeigt die Karte jenseits davon
      nichts. Und noch hat niemand gezeigt, dass sich der Abbau lohnen kann.
      Im Jahr 2023 stufte der Geologische Dienst der USA (USGS) das Helium-3
      des Mondes als „vermutete, nicht gewinnbare Ressource“ ein: Es ist
      wahrscheinlich vorhanden, doch die Technik, um es zu gewinnen, gibt es
      nicht, und sie wird auch nicht innerhalb von 30 Jahren erwartet.
---

# Quellen

Die Liste `sources` jedes Kapitels deckt dessen Kennzahl und jede Zahl im Text ab.

- **M1** Helunar-Modell {{model}}. Formel, Eingangsdaten, Kalibrierung an {{fitSoils}} Böden von {{fitSites}} Apollo-Stellen, die Tests an {{fitN}} Landestellen und die Spanne siehe "So entsteht die Karte". Mediane: Mare Tranquillitatis {{med.tranq}} ppb, westlicher Oceanus Procellarum {{med.proc}} ppb, Hochland der Rückseite {{med.far}} ppb; Gesamtmenge in den obersten 3 m des Mondes unterhalb von {{maxLat}}° Breite, bei 1660 kg/m³, etwa {{t.central}} t (zentral; {{t.rangeLo}} bis {{t.rangeHi}} t über die vertretbaren Titanbeziehungen hinweg), {{t.low}} t (niedrig) und {{t.high}} t (hoch); etwa {{highland}} % der zentralen Menge in titanarmen Zellen (meist Hochland). Die niedrige Gesamtmenge stützt sich auf eine Untergrenze von {{floor}} ppb, den niedrigsten gemessenen Stationsmittelwert ({{floorShare}} % der niedrigen Menge; {{t.lowNoFloor}} t ohne sie). Leave-one-site-out-Tests an Mittelwerten der Gesamtböden: {{cov.cal}} von {{cov.calN}} Landestellen innerhalb der Spanne, und Chang'e-6 innerhalb; Fehler {{looB}} ppb; Chang'e-5 nicht bewertet, solange sich seine beiden veröffentlichten Werte widersprechen.
- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 bis 167. https://doi.org/10.1177/0309133314567585. Verwendet für: tiefenkonstantes Profil über 2 bis 3 m in Bohrkernen, die Tiefe, die Apollo erreichte; etwa 0,10 g/m² für die reichsten Maria (2 × 10⁸ kg auf 2 Millionen km² bei 3 m); 500 km² pro Jahr für 10 % des für 2040 erwarteten Weltstroms (40.000 TWh) bei 50 % Wirkungsgrad, aus Boden mit 20 ppb; He/H im Sonnenwind etwa 0,04; möglicher Probenverlust bis zu 40 %.
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. Zitiert nach S1. Mittelwert 4,2 ± 3,4 ppb in Böden von Apollo und Luna (Ding et al. 2023 geben für Apollo einen Mittelwert von 3,59 ppb an).
- **S3** Coplan, Ogilvie, Bochsler und Geiss. The relative abundance of ³He⁺⁺ in the solar wind. Daten der Raumsonde ISEE-3, 1978 bis 1981: ³He/⁴He im Sonnenwind etwa 4,3 × 10⁻⁴, in Übereinstimmung mit den Folienmessungen von Apollo. Technischer Bericht der NASA: https://ntrs.nasa.gov/citations/19840005043. Daten von Ulysses ergeben etwa 3,75 × 10⁻⁴; Boden von Chang'e-5 ergibt 4,02 × 10⁻⁴ (S32 in der Methodik).
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 bis 23. https://doi.org/10.1016/j.icarus.2007.03.014. Mehr als 20 ppb im Mare Tranquillitatis und im Oceanus Procellarum; globale Gesamtmenge etwa 6,5 × 10⁸ kg.
- **S9** US Department of Energy Isotope Program. Supply and demand of helium-3. https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 (jährlich werden "thousands of liters", also einige tausend Liter, aus dem Zerfall von Tritium verfügbar).
- **S10** Pressemitteilung von Bluefors (2025-09-16). Bluefors to source helium-3 from the Moon with Interlune. https://bluefors.com/news/bluefors-to-source-helium-3-from-the-moon-with-interlune-to-power-next-phase-of-quantum-industry-growth/. 10.000 Liter sind etwa 1,35 kg bei 7430 Litern pro kg.
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. NASA KSC, AIAA ASCEND 2021. https://ntrs.nasa.gov/citations/20210022801. 1 g ³He aus 75 t abgebautem Boden bei 20 ppb (Wisconsin Mark III); Freisetzung in Abhängigkeit von der Temperatur; 70 bis 96 % des implantierten ⁴He bei Raumtemperatur aus künstlichem Mondboden freigesetzt, indem er in Bewegung gehalten wurde.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf. 80 bis 90 % des ³He bei 700 °C freigesetzt (Gibson 1971).
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 bis 7432. https://doi.org/10.1016/j.gca.2009.09.013. ³He/⁴He im Sonnenwind (4,64 ± 0,09) × 10⁻⁴, etwa 1 zu 2200.
- **S23** Slyuta, E. N., Abdrakhimov, A. M. and Galimov, E. M. (2007). LPSC XXXVIII, abstract 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf. Helium-3-Werte für die Landestellen von Apollo 11, 12, 14, 15, 16, 17 und Luna 16, 20, 24; globale Gesamtmenge etwa 2,47 Millionen t.
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. Boden von Chang'e-5: 3,74 ppb ³He, unsere eigene Rechnung aus dem veröffentlichten ⁴He und dem Isotopenverhältnis. Die Karte zeigt dort {{s.ce5.c}} ppb.
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. Ein zweiter Boden von Chang'e-5, auf dieselbe Weise an einer anderen Schaufelprobe gemessen: 11,2 ppb ³He, unsere eigene Rechnung. Der Wert stammt aus demselben Labor wie der von Chang'e-6 (S46).
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). *Nature Geoscience* 19, 887 bis 892. https://doi.org/10.1038/s41561-026-02042-w. Boden von Chang'e-6: 4,42 ppb ³He aus dem veröffentlichten ⁴He und ³He/⁴He ({{s.ce6.m}} ppb in der Bewertung). Die Karte zeigt dort {{s.ce6.c}} ppb ({{s.ce6.lo}} bis {{s.ce6.hi}}); die Autoren berichten, dass Ilmenit eine entscheidende Rolle dabei spielt, wie viel Helium der Boden enthält. Dass die Rückseite kein Plus durch zusätzlichen Sonnenwind zeigt, ist unsere Lesart, und der ppb-Wert ist unsere eigene Rechnung.
- **S48** GeekWire (2026). Interlune helium-3 Cold Capture. https://www.geekwire.com/2026/interlune-helium-3-cold-capture-moon/. Bericht: Die ersten Helium-3-Lieferungen von Interlune stammen wahrscheinlich aus Helium von der Erde.
- **S25** Ding, C. et al. (2023). *IEEE JSTARS* 16, 2764 bis 2776. https://doi.org/10.1109/JSTARS.2023.3253499. Gibt an, dass Ilmenit 10- bis 100-mal mehr Helium hält als Pyroxen, Olivin oder Plagioklas; gemessen wurde das dort nicht, und wir haben keine Laborquelle für die Zahl gefunden. Außerdem 0,083 bis 0,114 g/m² an der Landestelle von Chang'e-3.
- **S59** Jacquinot, J. and Sadler, G. J. (1992). D-³He fusion in the Joint European Torus tokamak: recent experimental results. *Fusion Technology* 21(4), 2254 bis 2264. https://www.ans.org/pubs/journals/fst/article-29719/. 140 kW Fusionsleistung aus Deuterium und Helium-3, etwa 1 % der Leistung, mit der der Brennstoff geheizt wurde.
- **S60** Keszthelyi, L. P. et al. (2023). US Geological Survey Circular 1507, zur Klassifizierung von Ressourcen im All. https://pubs.usgs.gov/circ/1507/cir1507.pdf. Seite 9 nennt ³He auf dem Mond eine "inferred unrecoverable resource" (vermutete, nicht gewinnbare Ressource); Seite 5 definiert "unrecoverable": Die Technik gibt es nicht, und es ist nicht wahrscheinlich, dass es sie innerhalb von 30 Jahren geben wird.
- **S61** Weltweites Angebot an Helium-3, etwa 22.000 bis 30.000 Liter pro Jahr, etwa 3 bis 4 kg. Branchenberichte; keiner der beiden nennt eine Primärquelle. Lowy Institute (2025-09-24), https://www.lowyinstitute.org/the-interpreter/real-battle-moon-s-resources-here-earth ; PostQuantum (2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/
- **S62** Wurzel, S. E. and Hsu, S. C. (2022). Progress toward fusion energy breakeven and gain as measured against the Lawson criterion. https://arxiv.org/abs/2105.10954. Tabelle III: Das Tripelprodukt, das ein Reaktor braucht, ist für D-T bei 14 keV und für D-³He bei 63 bis 68 keV am kleinsten.
- **E1** Unsere eigene Rechnung, aus unseren technischen Notizen: abzubauender Boden = 1 g ÷ (C × 10⁻⁹ × 0,69), mit 0,69 als Gesamtausbeute (90 % des Heliums bleiben beim Feinstaub, 85 % werden bei 700 °C freigesetzt, 90 % aufgefangen). Das ergibt etwa {{dig.tranq}} t bei {{med.tranq0}} ppb und 72 t bei 20 ppb, im Einklang mit S22. Helium-3 pro km² bis 3 m = C × 10⁻⁹ × 1660 kg/m³ × 3 m × 10⁶ m², etwa 5 kg pro ppb: etwa {{kg.proc}} kg bei {{med.proc}} ppb, {{kg.tranq}} kg bei {{med.tranq}} ppb, 100 kg bei 20 ppb. Abzubauende Fläche für ein Zehntel des Weltstroms im Jahr 2040: Die 500 km² pro Jahr aus S1 bei 20 ppb, umgerechnet auf unsere Mediane, sind etwa {{km2.tranq}} km² bei {{med.tranq}} ppb und {{km2.proc}} km² bei {{med.proc}} ppb. Ein Gramm ³He setzt bei der D-³He-Fusion etwa 163 MWh Wärme frei (18,35 MeV pro Reaktion); Kohle mit etwa 24 MJ/kg liefert dieselbe Wärme aus etwa 24 t. "Etwa drei- bis fünfmal so heiß": D-T-Fusion läuft laut einem NASA-Bericht (https://ntrs.nasa.gov/api/citations/19930004797/downloads/19930004797.pdf) am besten nahe 20 keV und D-³He nahe 60 keV, laut S62 nahe 14 und 63 bis 68 keV.

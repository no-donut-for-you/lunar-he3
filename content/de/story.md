---
id: story
title: "Helium-3 auf dem Mond: die Geschichte in neun Schritten"
lang: de
status: draft
updated: 2026-12-19
# view.layer: he3 | tio2 | basemap | illumination. view.zoom: 1 (whole globe) to 2.4 (closest).
# lat/lon are camera targets in degrees, east positive.
chapters:
  - id: sun-to-soil
    title: "Von der Sonne in den Boden"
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
    view: { layer: tio2, lat: 8.5, lon: 31.4, zoom: 2 }
    figure:
      value: "10- bis 100-mal"
      label: "So viel besser hält das Mineral Ilmenit Helium fest als andere häufige Minerale des Mondes"
      sources: [S25, S2]
    key:
      short: "10- bis 100-mal"
      kind: measured
    map: { site: tranquillitatis, layer: tio2 }
    body: >
      Nicht jeder Mondstaub hält Helium gleich gut. Ein dunkles, titanreiches
      Mineral namens Ilmenit hält es viel besser als die anderen. Darum enthalten
      Böden aus titanreicher Lava meist das meiste Helium-3. Satelliten können
      Titan aus der Umlaufbahn kartieren, und so lässt sich Helium-3 auch an
      Orten schätzen, die nie jemand besucht hat. Trotzdem ist Helium-3 sehr
      selten: etwa 4 Milliardstel (ppb) in einer durchschnittlichen Bodenprobe.

  - id: old-soil
    title: "Alter Boden enthält mehr"
    view: { layer: basemap, lat: 9.6, lon: -20.1, zoom: 2.2 }
    figure:
      value: "2 bis 3 m"
      label: "Tiefe, über die Bohrkerne von Apollo ungefähr gleich viel Gas aus dem Sonnenwind zeigen"
      sources: [S1, S2]
    key:
      short: "2 bis 3 m"
      kind: measured
    map: { at: "9.6,-20.1", layer: basemap, label: "Krater Kopernikus" }
    body: >
      Je länger ein Stück Boden dem Sonnenwind ausgesetzt war, desto mehr Helium
      hat es gesammelt. Fachleute nennen das Reife. Junge Krater wie Kopernikus
      hier werfen frisches Gestein aus, das hell aussieht, weil es noch nicht
      lange freiliegt. Kleine Meteoriten wühlen die oberste Schicht ständig um und
      verteilen das Helium so über die ersten paar Meter.

  - id: best-spots
    title: "Wo die besten Stellen liegen"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "etwa 10 bis 11 ppb"
      label: "Median unserer zentralen Schätzung auf den titanreichsten Ebenen (Mare Tranquillitatis, westlicher Oceanus Procellarum); einige Stellen liegen über 18 ppb, jenseits jeder Probe, und die Spanne an jedem Punkt ist breiter. Der einzige gemessene Boden im westlichen Procellarum, von Chang'e-5, ergab in einer Studie 3,7 ppb und in einer anderen 11,2 ppb"
      sources: [M1, S1, S5, S23, S32, S49, S46]
    key:
      short: "10 bis 11 ppb"
      kind: modelled
      ref: "site:Apollo 11"
      format: "{n} ppb"
      rangeCaption: "Am Landeplatz von Apollo 11: unsere Spanne und der dort gemessene Boden"
      measured: "Boden von Apollo 11"
    map: { site: procellarum }
    body: >
      Nimmt man Titan und Sonnenwind zusammen, stechen auf der Vorderseite zwei
      dunkle Ebenen hervor: das Meer der Ruhe (Mare Tranquillitatis), wo Apollo 11
      landete, und der riesige Ozean der Stürme (Oceanus Procellarum). Die
      Rückseite bekommt in unserem Modell mehr Sonnenwind, weil die Vorderseite
      jeden Monat einige Tage im Magnetschweif der Erde liegt. Doch der bisher
      einzige gemessene Boden der Rückseite, von Chang'e-6, deutet darauf hin,
      dass sein Helium stattdessen dem Mineral Ilmenit folgt; das ist also nicht
      bestätigt. Und die Rückseite hat nur wenige titanreiche Ebenen:
      Ihr Hochland kommt auf etwa 1,6 ppb.

  - id: how-much
    title: "Wie viel es gibt"
    view: { layer: he3, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "etwa 50 bis 100 kg pro km²"
      label: "Helium-3 in den obersten 3 m des reichsten Bodens, bei 10 bis 20 ppb (von unserem Median auf den besten Ebenen bis zu den höchsten veröffentlichten Schätzungen)"
      sources: [M1, S1, S5, S23, S25, E1]
    key:
      kind: modelled
      ref: inventory
      format: "{n} t"
      unit: "t"
      caption: "Helium-3 in den obersten 3 m, ganzer Mond, zentrale Schätzung"
      marks: [{ value: 650000, kind: published, label: "Fa & Jin" }, { value: 2470000, kind: published, label: "Slyuta" }]
    map: { site: tranquillitatis }
    body: >
      Unsere zentrale Schätzung liegt bei etwa 423.000 Tonnen Helium-3 in den
      obersten 3 Metern, innerhalb einer Spanne von etwa 67.000 bis 1.320.000
      Tonnen. Etwa 61 % davon liegen in titanarmem Boden, meist im Hochland, wo
      die Schätzung auf einer Anpassung an nur 9 Orte beruht. Veröffentlichte Schätzungen für den ganzen Mond reichen von etwa 650.000 bis
      etwa 2,5 Millionen Tonnen. Die große Streuung kommt vor allem daher, dass
      Studien unterschiedliche Bodentiefen und Dichten annehmen und
      unterschiedliche Heliummengen im Hochland. So oder so ist es sehr dünn
      verteilt. Selbst an den besten Orten enthält ein Quadratkilometer Land, 3
      Meter tief abgetragen, nur etwa 50 bis 100 Kilogramm Helium-3.

  - id: getting-it-out
    title: "Wie man es gewinnen würde"
    view: { layer: he3, lat: 8.5, lon: 31.4, zoom: 2.4 }
    figure:
      value: "etwa 130 Tonnen"
      label: "Boden, der für 1 Gramm Helium-3 bei 11 ppb (unser Median auf den besten Ebenen) und realistischer Ausbeute abgebaut werden muss (etwa 72 Tonnen bei 20 ppb)"
      sources: [M1, S22, S34, E1]
    key:
      short: "130 t pro Gramm"
      kind: modelled
    map: { site: tranquillitatis }
    body: >
      Helium-3 sitzt nicht in Taschen, die man anbohren kann. Man müsste losen
      Boden abschöpfen, den feinsten Staub aussieben und ihn auf etwa 700 °C
      erhitzen. Das setzt 80 bis 90 % des eingeschlossenen Helium-3 frei. Danach
      trennt man es von weit größeren Mengen Wasserstoff und gewöhnlichem Helium.
      Das Schwierige ist der Maßstab: Maschinen müssten riesige Mengen Boden
      abbauen und erhitzen, für eine sehr kleine Ausbeute.

  - id: who-wants-it
    title: "Wer es will und warum"
    view: { layer: basemap, lat: 15, lon: -20, zoom: 1.2 }
    figure:
      value: "bis zu 10.000 Liter im Jahr"
      label: "Helium-3, dessen Kauf der Kühltechnikhersteller Bluefors mit Interlune vereinbart hat, 2028 bis 2037 (etwa 1,35 kg)"
      sources: [S10, S9, S48]
    key:
      short: "bis zu 10.000 L im Jahr"
      kind: claimed
    map: { site: procellarum }
    body: >
      Heute kommt die Nachfrage nicht von Kraftwerken. Sie kommt von extrem kalten Kühlgeräten für Quantencomputer und Physiklabore und von Strahlungsdetektoren. Auf der Erde entsteht Helium-3 vor allem beim langsamen Zerfall von Tritium, und jedes Jahr werden nur einige tausend Liter verfügbar. Deshalb haben einige Käufer schon Verträge über Helium-3 vom Mond geschlossen, bevor überhaupt jemand welches gewonnen hat. Der Verkäufer sagt, dass seine ersten Lieferungen Helium-3 sein könnten, das auf der Erde aus Helium abgetrennt wurde.

  - id: fusion-power
    title: "Könnte es die Erde mit Energie versorgen?"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "etwa 500 km² im Jahr"
      label: "Reicher Boden, der 3 m tief abgebaut werden müsste, um 10 % des für 2040 erwarteten Weltstrombedarfs zu decken"
      sources: [S1, E1]
    key:
      short: "500 km² im Jahr"
      kind: modelled
    map: { site: procellarum }
    body: >
      Theoretisch könnte Helium-3 eine Art Kernfusion antreiben, die wenig
      radioaktiven Abfall erzeugt. Ein Gramm könnte so viel Wärme freisetzen wie
      die Verbrennung von etwa 24 Tonnen Kohle. Doch noch kein Reaktor hat damit
      Strom erzeugt, und der Brennstoff müsste etwa dreimal heißer sein als in den
      führenden Fusionsexperimenten von heute. Ein Zehntel des Weltstroms zu
      liefern, hieße, jedes Jahr Hunderte Quadratkilometer abzutragen.

  - id: unknowns
    title: "Was wir noch nicht wissen"
    view: { layer: illumination, lat: -89.9, lon: 0, zoom: 2 }
    figure:
      value: "9 Orte"
      label: "Landestellen mit gemessenem Helium-3, auf die unsere Karte abgestimmt ist, alle auf der Vorderseite"
      sources: [M1, S23, S32, S46, S49]
    key:
      short: "9 Orte"
      kind: measured
      ref: "site:Chang'e-5"
      format: "{n} ppb"
      rangeCaption: "Bei Chang'e-5, einem Ort, auf den die Karte nicht abgestimmt ist: unsere Spanne und zwei gemessene Böden"
      measured: "Li 2023"
      marks: [{ value: 11.2, kind: measured, label: "Zhang 2024" }]
    map: { site: shackleton, layer: illumination }
    body: >
      Unsere Karte ist eine Schätzung, abgestimmt auf Boden von nur 9 Orten. An einem Ort, auf den sie nicht abgestimmt wurde, ist mit etwa 3,3 ppb Abweichung zu rechnen. Chinesische Proben, die wir bei der Abstimmung weggelassen haben, sind eine gemischte Prüfung. Bei Chang'e-6 zeigt die Karte etwa das 2,2-Fache des Messwerts, vor allem weil das aus der Umlaufbahn gesehene Titan höher ist als im Boden. Bei Chang'e-5 widersprechen sich zwei Studien (3,7 und 11,2 ppb), und die 8,3 ppb der Karte liegen dazwischen. Die reichsten Stellen der Karte wurden nie beprobt. Manche Proben könnten auf dem Weg zur Erde Helium verloren haben, die echten Werte könnten also höher sein. Niemand weiß, wie viel Helium die sehr kalten Pole halten, darum markiert die Karte sie als "nicht eingegrenzt". Und noch hat niemand gezeigt, dass sich der Abbau lohnen kann.
---

# Quellen

Die Liste `sources` jedes Kapitels deckt dessen Kennzahl und jede Zahl im Text ab.

- **M1** Helunar-Modell LHA-1.1. Formel, Eingangsdaten, Kalibrierung an 9 Orten und Spanne siehe "So entsteht die Karte". Mediane: Mare Tranquillitatis 11,3 ppb, westlicher Oceanus Procellarum 10,3 ppb, Hochland der Rückseite 1,6 ppb; globale Gesamtmenge in den obersten 3 m bei 1660 kg/m³ etwa 423.000 t (zentral), 67.000 t (niedrig) und 1.320.000 t (hoch); etwa 61 % der zentralen Menge in titanarmen Zellen (meist Hochland), gestützt auf den Achsenabschnitt der Anpassung an 9 Orte (241.000 bis 685.000 t über dessen Leave-one-out-Spanne); etwa 1 % oberhalb von 70° Breite, wo die Karte keine Aussage trifft (zentral ohne diesen Anteil etwa 419.000 t). Nur wenige kleine Stellen liegen über 18 ppb, dem höchsten gemessenen Wert für Gesamtboden.
- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 bis 167. https://doi.org/10.1177/0309133314567585. Verwendet für: tiefenkonstantes Profil über 2 bis 3 m in Bohrkernen; etwa 0,10 g/m² für die reichsten Maria (2 × 10⁸ kg auf 2 Millionen km² bei 3 m); 500 km² pro Jahr für 10 % des für 2040 erwarteten Weltstroms (40.000 TWh) bei 50 % Wirkungsgrad; He/H im Sonnenwind etwa 0,04; möglicher Probenverlust bis zu 40 %.
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. Zitiert nach S1. Mittelwert 4,2 ± 3,4 ppb in Böden von Apollo und Luna (Ding et al. 2023 geben für Apollo einen Mittelwert von 3,59 ppb an).
- **S3** Coplan, Ogilvie, Bochsler und Geiss. The relative abundance of ³He⁺⁺ in the solar wind. Daten der Raumsonde ISEE-3, 1978 bis 1981: ³He/⁴He im Sonnenwind etwa 4,3 × 10⁻⁴, in Übereinstimmung mit den Folienmessungen von Apollo. Technischer Bericht der NASA: https://ntrs.nasa.gov/citations/19840005043. Daten von Ulysses ergeben etwa 3,75 × 10⁻⁴; Boden von Chang'e-5 ergibt 4,02 × 10⁻⁴ (S32 in der Methodik).
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 bis 23. https://doi.org/10.1016/j.icarus.2007.03.014. Mehr als 20 ppb im Mare Tranquillitatis und im Oceanus Procellarum; globale Gesamtmenge etwa 6,5 × 10⁸ kg.
- **S9** US Department of Energy Isotope Program. Supply and demand of helium-3. https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 (jährlich werden "thousands of liters", also einige tausend Liter, aus dem Zerfall von Tritium verfügbar).
- **S10** Pressemitteilung von Bluefors (2025-09-16). Bluefors to source helium-3 from the Moon with Interlune. https://bluefors.com/news/bluefors-to-source-helium-3-from-the-moon-with-interlune-to-power-next-phase-of-quantum-industry-growth/. 10.000 Liter sind etwa 1,35 kg bei 7430 Litern pro kg.
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. NASA KSC, AIAA ASCEND 2021. https://ntrs.nasa.gov/citations/20210022801. 1 g ³He aus 75 t abgebautem Boden bei 20 ppb (Wisconsin Mark III); Freisetzung in Abhängigkeit von der Temperatur.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf. 80 bis 90 % des ³He bei 700 °C freigesetzt (Gibson 1971).
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 bis 7432. https://doi.org/10.1016/j.gca.2009.09.013. ³He/⁴He im Sonnenwind (4,64 ± 0,09) × 10⁻⁴, etwa 1 zu 2200.
- **S23** Slyuta, E. N., Abdrakhimov, A. M. and Galimov, E. M. (2007). LPSC XXXVIII, abstract 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf. Helium-3-Werte für die Landestellen von Apollo 11, 12, 14, 15, 16, 17 und Luna 16, 20, 24; globale Gesamtmenge etwa 2,47 Millionen t.
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. Boden von Chang'e-5: 3,74 ppb ³He, wo die Karte 8,3 ppb zeigt.
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. Ein zweiter Boden von Chang'e-5, auf dieselbe Weise an einer anderen Schaufelprobe gemessen: 11,2 ppb ³He.
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). *Nature Geoscience* 19, 887 bis 892. https://doi.org/10.1038/s41561-026-02042-w. Boden von Chang'e-6: 4,42 ppb ³He, wo die Karte 9,9 ppb zeigt (etwa das 2,2-Fache). Mit dem im Boden gemessenen TiO₂ läge die Karte bei 4,8 ppb; sein Helium folgt dem Ilmenit, nicht einem zusätzlichen Sonnenwind auf der Rückseite.
- **S48** GeekWire (2026). Interlune helium-3 Cold Capture. https://www.geekwire.com/2026/interlune-helium-3-cold-capture-moon/. Bericht: Die ersten Helium-3-Lieferungen von Interlune stammen wahrscheinlich aus Helium von der Erde.
- **S25** Ding, C. et al. (2023). *IEEE JSTARS* 16, 2764 bis 2776. https://doi.org/10.1109/JSTARS.2023.3253499. Ilmenit hält 10- bis 100-mal mehr Helium als Pyroxen, Olivin oder Plagioklas; 0,083 bis 0,114 g/m² an der Landestelle von Chang'e-3.
- **E1** Unsere eigene Rechnung, aus der technischen Prüfung: abzubauender Boden = 1 g ÷ (C × 10⁻⁹ × 0,69), mit 0,69 als Gesamtausbeute (90 % des Heliums bleiben beim Feinstaub, 85 % werden bei 700 °C freigesetzt, 90 % aufgefangen). Das ergibt etwa 130 t bei 11 ppb und 72 t bei 20 ppb, im Einklang mit S22. Helium-3 pro km² bis 3 m = C × 10⁻⁹ × 1660 kg/m³ × 3 m × 10⁶ m², etwa 5 kg pro ppb: etwa 50 kg bei 10 ppb, 100 kg bei 20 ppb. Ein Gramm ³He setzt bei der D-³He-Fusion etwa 163 MWh Wärme frei (18,35 MeV pro Reaktion); Kohle mit etwa 24 MJ/kg liefert dieselbe Wärme aus etwa 24 t. "Etwa dreimal heißer": D-T-Fusion läuft am besten nahe 20 keV, D-³He nahe 60 keV (NASA, https://ntrs.nasa.gov/api/citations/19930004797/downloads/19930004797.pdf).

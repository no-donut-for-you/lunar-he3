---
id: story
title: "L’hélium 3 sur la Lune : l’histoire en neuf étapes"
lang: fr
status: draft
updated: 2026-12-20
# view.layer: he3 | tio2 | basemap | illumination. view.zoom: 1 (whole globe) to 2.4 (closest).
# lat/lon are camera targets in degrees, east positive.
chapters:
  - id: sun-to-soil
    title: "Du Soleil jusqu’au sol"
    claim: "Depuis des milliards d’années, le Soleil dépose de l’hélium dans la poussière lunaire."
    lead: "Le vent solaire frappe la Lune sans protection et reste piégé dans sa poussière. Environ 1 de ses atomes d’hélium sur 2 400 est la forme légère et rare, l’hélium 3."
    keyLabel: "Hélium 3 par atome d’hélium 4, vent solaire"
    view: { layer: basemap, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "environ 1 sur 2 400"
      label: "Atomes d’hélium 3 pour chaque atome d’hélium 4 dans le vent solaire (valeurs publiées : de 1 sur 2 200 à 1 sur 2 700)"
      sources: [S3, S50, S1]
    key:
      short: "1 sur 2 400"
      kind: measured
      format: "1 sur {n}"
      rangeCaption: "Valeurs publiées, mesurées par des sondes spatiales"
      range: { low: 2200, central: 2400, high: 2700, min: 2000, max: 2800 }
    body: >
      Le Soleil souffle dans l’espace un mince flot de particules, le vent
      solaire. Sur Terre, l’atmosphère et le champ magnétique l’empêchent
      d’atteindre le sol. La Lune n’a ni l’un ni l’autre : les particules
      frappent directement sa surface et restent piégées dans la poussière, peu à
      peu, pendant des milliards d’années. La plupart sont de l’hydrogène.
      Quelques pour cent sont de l’hélium, et une infime part de cet hélium est
      sa forme légère et rare, l’hélium 3.

  - id: why-titanium
    title: "Pourquoi le titane compte"
    claim: "Un minéral sombre retient le mieux l’hélium."
    lead: "L’ilménite, riche en titane, garde 10 à 100 fois plus d’hélium que les autres minéraux lunaires courants. Les satellites cartographient le titane depuis l’orbite : on peut donc estimer l’hélium 3 là où personne ne s’est posé."
    keyLabel: "L’ilménite face aux autres minéraux"
    view: { layer: tio2, lat: 8.5, lon: 31.4, zoom: 2 }
    figure:
      value: "de 10 à 100 fois"
      label: "Combien le minéral appelé ilménite retient mieux l’hélium que les autres minéraux lunaires courants"
      sources: [S25, S2]
    key:
      short: "10 à 100 fois"
      kind: measured
    map: { site: tranquillitatis, layer: tio2 }
    body: >
      Toute la poussière lunaire ne retient pas l’hélium aussi bien. Un minéral
      sombre et riche en titane, l’ilménite, le garde bien mieux que les autres.
      Les sols issus de laves riches en titane tendent donc à contenir le plus
      d’hélium 3. Les satellites peuvent cartographier le titane depuis
      l’orbite, ce qui permet d’estimer l’hélium 3 là où personne n’est allé.
      L’hélium 3 reste pourtant très rare : environ 4 parties par milliard dans
      un échantillon de sol moyen.

  - id: old-soil
    title: "Un sol ancien en contient plus"
    claim: "Plus un sol reste exposé au vent solaire, plus il en contient."
    lead: "Un sol ancien accumule l’hélium depuis plus longtemps que la roche fraîche des cratères jeunes. De petits impacts le mélangent sur les premiers mètres."
    keyLabel: "Profondeur avec à peu près autant de gaz, carottes Apollo"
    view: { layer: basemap, lat: 9.6, lon: -20.1, zoom: 2.2 }
    figure:
      value: "de 2 à 3 m"
      label: "Profondeur sur laquelle les carottes forées par Apollo montrent à peu près la même quantité de gaz du vent solaire"
      sources: [S1, S2]
    key:
      short: "2 à 3 m"
      kind: measured
    map: { at: "9.6,-20.1", layer: basemap, label: "cratère Copernic" }
    body: >
      Plus une parcelle de sol est restée longtemps exposée au vent solaire,
      plus elle a accumulé d’hélium. Les scientifiques parlent de maturité. Les
      cratères jeunes, comme Copernic ici, projettent de la roche fraîche qui
      paraît claire parce qu’elle a été peu exposée. De petites météorites
      brassent sans cesse la couche superficielle, ce qui répartit l’hélium sur
      les premiers mètres.

  - id: best-spots
    title: "Où sont les meilleurs endroits"
    claim: "Les plaines les plus riches contiennent environ {{med.proc0}} à {{med.tranq0}} parties par milliard."
    lead: "Deux plaines sombres et riches en titane ressortent sur la face visible : la mer de la Tranquillité et l’océan des Tempêtes. Ce sont nos estimations, et la fourchette en chaque point est plus large."
    keyLabel: "Médiane sur les plaines les plus riches"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "environ {{med.proc0}} à {{med.tranq0}} ppb"
      label: "Médiane de notre estimation centrale sur les plaines les plus riches en titane (ouest de l’océan des Tempêtes, mer de la Tranquillité) ; la fourchette en chaque point est plus large. Le seul sol mesuré dans l’ouest de l’océan des Tempêtes, celui de Chang'e-5, a donné 3,7 ppb dans une étude et 11,2 ppb dans une autre"
      sources: [M1, S1, S5, S23, S32, S49, S46]
    key:
      short: "{{med.proc0}} à {{med.tranq0}} ppb"
      note: "Le milieu de notre estimation sur les plaines les plus riches. La fourchette en chaque point est plus large."
      kind: modelled
      ref: "site:Apollo 11"
      format: "{n} ppb"
      rangeCaption: "Au site d’alunissage d’Apollo 11 : notre fourchette et le sol mesuré sur place"
      measured: "Sol d’Apollo 11"
    map: { site: procellarum }
    body: >
      Suivez le titane : deux plaines sombres de la face visible ressortent,
      la mer de la Tranquillité, où s’est posé Apollo 11, et l’immense océan
      des Tempêtes. Notre carte lit l’hélium 3 à partir du seul titane, vu par
      la sonde japonaise Kaguya. Depuis {{model}}, elle est testée sur la
      moyenne des sols mesurés à chaque site d’alunissage, qui est, pour la
      plupart des sites Apollo, plus basse que les valeurs utilisées
      auparavant. Les plaines ressortent donc plus bas que dans les versions
      précédentes. Le seul sol de la face cachée mesuré à ce jour, celui de
      Chang'e-6, contient de l’hélium en proportion de son ilménite, et la
      carte le place dans sa fourchette. La face cachée compte peu de plaines
      riches en titane : ses hautes terres ressortent à environ {{med.far}}
      ppb. Une limite demeure : tous les sols sur lesquels la carte est
      testée viennent de moins de 27° de l’équateur, si bien que rien ne la
      vérifie plus au nord ni plus au sud.

  - id: how-much
    title: "Quelle quantité"
    claim: "Environ {{t.central}} tonnes, très dispersées."
    lead: "Voici notre estimation centrale de l’hélium 3 dans les 3 premiers mètres de la Lune. Même aux meilleurs endroits, un kilomètre carré creusé sur 3 mètres n’en contient qu’environ {{kg.tranq}} à 100 kilogrammes."
    keyLabel: "Hélium 3, toute la Lune sous 70°"
    view: { layer: he3, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "environ {{kg.tranq}} à 100 kg par km²"
      label: "Hélium 3 dans les 3 premiers mètres du sol le plus riche, pour des teneurs de {{med.tranq0}} à 20 ppb (de notre médiane sur les meilleures plaines aux estimations publiées les plus élevées)"
      sources: [M1, S1, S5, S23, S25, E1]
    key:
      kind: modelled
      ref: inventory
      format: "{n} t"
      unit: "t"
      marks: [{ value: 650000, kind: published, label: "Fa & Jin" }, { value: 2470000, kind: published, label: "Slyuta" }]
    map: { site: tranquillitatis }
    body: >
      Notre estimation centrale est d’environ {{t.central}} tonnes d’hélium 3
      dans les 3 premiers mètres de la Lune en deçà de 70° de latitude, dans
      une fourchette d’environ {{t.low}} à {{t.high}} tonnes. Avec d’autres
      façons défendables d’ajuster les mêmes sols, l’estimation centrale va
      de {{t.rangeLo}} à {{t.rangeHi}} tonnes. Environ {{highland}} % de ce
      total se trouve dans des sols pauvres en titane, surtout des hautes
      terres, où l’estimation repose sur un ajustement sur des sols de
      {{fitSites}} sites Apollo seulement. Les estimations publiées pour
      toute la Lune vont d’environ 650 000 à environ 2,5 millions de tonnes. L’écart tient surtout aux
      hypothèses des études sur l’épaisseur et la densité du sol, et sur la
      teneur en hélium des hautes terres. Dans tous les cas, l’hélium 3 est très
      dispersé. Même aux meilleurs endroits, un kilomètre carré de terrain,
      creusé sur 3 mètres, ne contient qu’environ {{kg.tranq}} à 100 kilogrammes
      d’hélium 3.

  - id: getting-it-out
    title: "Comment l’extraire"
    claim: "Environ {{dig.tranq}} tonnes de sol pour un gramme."
    lead: "Il faudrait ramasser le sol meuble, le chauffer à environ 700 °C et capter le gaz qui s’en échappe. Le plus dur, c’est l’échelle : d’énormes quantités de sol pour un rendement minuscule."
    keyLabel: "Sol à creuser pour 1 gramme d’hélium 3"
    view: { layer: he3, lat: 8.5, lon: 31.4, zoom: 2.4 }
    figure:
      value: "environ {{dig.tranq}} tonnes"
      label: "Sol à excaver pour 1 gramme d’hélium 3 à {{med.tranq0}} ppb, notre médiane sur les meilleures plaines, avec un rendement réaliste (environ 72 tonnes à 20 ppb)"
      sources: [M1, S22, S34, E1]
    key:
      short: "{{dig.tranq}} t de sol"
      kind: modelled
    map: { site: tranquillitatis }
    body: >
      L’hélium 3 ne forme pas de poches que l’on pourrait forer. Il faudrait
      ramasser le sol meuble, en tamiser la poussière la plus fine et la
      chauffer à environ 700 °C. Cela libère de 80 à 90 % de l’hélium 3 piégé.
      Il faut ensuite le séparer de quantités bien plus grandes d’hydrogène et
      d’hélium ordinaire. La difficulté tient à l’échelle : des machines
      devraient excaver et chauffer d’énormes volumes de sol pour un
      rendement minuscule.

  - id: who-wants-it
    title: "Qui le veut, et pourquoi"
    claim: "Des acheteurs ont signé avant que quiconque en ait récolté."
    lead: "Aujourd’hui, la demande vient de réfrigérateurs très froids pour les ordinateurs quantiques et les laboratoires, pas des centrales. Sur Terre, seuls quelques milliers de litres sont disponibles chaque année."
    keyLabel: "Achat convenu, Bluefors auprès d’Interlune"
    view: { layer: basemap, lat: 15, lon: -20, zoom: 1.2 }
    figure:
      value: "jusqu’à 10 000 litres par an"
      label: "Hélium 3 que le fabricant de systèmes de refroidissement Bluefors s’est engagé à acheter à Interlune, de 2028 à 2037 (environ 1,35 kg)"
      sources: [S10, S9, S48]
    key:
      short: "jusqu’à 10 000 L par an"
      kind: claimed
    map: { site: procellarum }
    body: >
      Aujourd’hui, la demande ne vient pas des centrales électriques. Elle vient des réfrigérateurs à très basse température des ordinateurs quantiques et des laboratoires de physique, ainsi que des détecteurs de rayonnement. Sur Terre, l’hélium 3 provient surtout de la lente désintégration du tritium, et seuls quelques milliers de litres sont disponibles chaque année. Quelques acheteurs ont donc signé des contrats pour de l’hélium 3 lunaire, avant que quiconque en ait collecté. Le vendeur indique que ses premières livraisons pourraient être de l’hélium 3 séparé d’hélium terrestre.

  - id: fusion-power
    title: "Pourrait-il alimenter la Terre ?"
    claim: "Un combustible possible pour un réacteur que personne n’a construit."
    lead: "La fusion à l’hélium 3 produirait peu de déchets radioactifs, mais aucun réacteur n’en a encore tiré d’électricité. Un dixième de l’électricité mondiale demanderait de creuser des centaines de kilomètres carrés par an."
    keyLabel: "Sol riche à creuser par an pour 10 % de l’électricité mondiale"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "environ 500 km² par an"
      label: "Sol riche à excaver, sur 3 m de profondeur, pour produire 10 % de l’électricité mondiale attendue en 2040"
      sources: [S1, E1]
    key:
      short: "500 km² par an"
      kind: modelled
    map: { site: procellarum }
    body: >
      En théorie, l’hélium 3 pourrait alimenter un type de fusion qui produit
      peu de déchets radioactifs. Un gramme pourrait dégager autant de chaleur
      que la combustion d’environ 24 tonnes de charbon. Mais aucun réacteur n’en
      a encore tiré d’énergie, et il exige un combustible environ trois fois
      plus chaud que celui des meilleures expériences de fusion actuelles.
      Fournir un dixième de l’électricité mondiale obligerait à excaver des
      centaines de kilomètres carrés chaque année.

  - id: unknowns
    title: "Ce que nous ignorons encore"
    claim: "La carte repose sur le sol de seulement {{fitN}} sites."
    lead: "En retirant chaque site de l’ajustement tour à tour, la fourchette les a tous contenus ({{cov.calN}}), mais neuf sites ne peuvent pas prouver à quelle fréquence elle tient. Les pôles et les zones les plus riches n’ont jamais été échantillonnés."
    keyLabel: "Sites d’atterrissage sur lesquels la carte est calée"
    view: { layer: illumination, lat: -89.9, lon: 0, zoom: 2 }
    figure:
      value: "9 sites"
      label: "Sites d’alunissage où l’hélium 3 a été mesuré et sur lesquels notre carte est calée, tous sur la face visible"
      sources: [M1, S23, S32, S46, S49]
    key:
      short: "9 sites"
      kind: measured
      ref: "site:Chang'e-5"
      format: "{n} ppb"
      rangeCaption: "À Chang'e-5, un site qui n’a pas servi à caler la carte : notre fourchette et deux sols mesurés"
      measured: "Li 2023"
      marks: [{ value: 11.2, kind: measured, label: "Zhang 2024" }]
    map: { site: shackleton, layer: illumination }
    body: >
      Notre carte est une estimation testée sur le sol de {{fitN}} lieux
      seulement. Quand chacun est exclu à tour de rôle de l’ajustement, la
      carte s’y écarte d’environ {{looB1}} ppb, et la fourchette les a tous
      contenus ({{cov.calN}}). C’est moins rassurant qu’il n’y paraît : les
      cartes du titane ont été entraînées sur les mêmes sols, et neuf lieux
      ne peuvent pas montrer à quelle fréquence la fourchette tient. À
      Chang'e-6, un sol laissé de côté, la carte s’écarte de {{e.ce6}} ppb. À
      Chang'e-5, deux études divergent (3,7 et 11,2 ppb) : nous ne l’évaluons
      donc pas encore.
      Les points les plus riches de la carte n’ont jamais été échantillonnés. Une partie
      de l’hélium s’est peut-être échappée des échantillons pendant le trajet
      vers la Terre : les valeurs réelles pourraient être plus élevées.
      Personne ne sait combien d’hélium retiennent les pôles très froids, si
      bien que la carte n’affiche rien au-delà de 70° de latitude. Et personne
      n’a encore montré que son exploitation puisse être rentable.
---

# Sources

La liste `sources` de chaque chapitre couvre son chiffre clé et chaque nombre de son texte.

- **M1** Modèle Helunar {{model}}. Voir « Comment la carte est faite » pour la formule, les données d’entrée, le calage sur {{fitSoils}} sols de {{fitSites}} sites Apollo, les tests aux {{fitN}} sites d’alunissage et la fourchette. Médianes : mer de la Tranquillité {{med.tranq}} ppb, ouest de l’océan des Tempêtes {{med.proc}} ppb, hautes terres de la face cachée {{med.far}} ppb ; total dans les 3 premiers mètres de la Lune en deçà de 70° de latitude, à 1 660 kg/m³, d’environ {{t.central}} t en valeur centrale (de {{t.rangeLo}} à {{t.rangeHi}} t selon les relations défendables), {{t.low}} t en bas et {{t.high}} t en haut de fourchette ; environ {{highland}} % du total central dans des cellules pauvres en titane (surtout des hautes terres). Le total bas s’appuie sur un plancher de {{floor}} ppb, la plus basse moyenne de station mesurée ({{floorShare}} % du total bas ; {{t.lowNoFloor}} t sans lui). Tests par exclusion d’un site sur des moyennes de sols bruts : {{cov.cal}} sites d’alunissage sur {{cov.calN}} dans la fourchette, et Chang'e-6 dedans ; erreur de {{looB}} ppb ; Chang'e-5 non évalué tant que ses deux valeurs publiées divergent.
- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 à 167. https://doi.org/10.1177/0309133314567585. Utilisé pour : profil constant sur 2 à 3 m dans les carottes ; environ 0,10 g/m² pour les mers les plus riches (2 × 10⁸ kg sur 2 millions de km² sur 3 m) ; 500 km² par an pour 10 % de l’électricité mondiale projetée en 2040 (40 000 TWh) avec un rendement de 50 % ; rapport He/H du vent solaire d’environ 0,04 ; perte possible dans les échantillons jusqu’à 40 %.
- **S2** Fegley, B. et Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. Dans *Resources of Near-Earth Space*, University of Arizona Press. Cité via S1. Moyenne de 4,2 ± 3,4 ppb dans les sols d’Apollo et de Luna (Ding et al. 2023 donnent une moyenne Apollo de 3,59 ppb).
- **S3** Coplan, Ogilvie, Bochsler et Geiss. The relative abundance of ³He⁺⁺ in the solar wind. Données de la sonde ISEE-3, de 1978 à 1981 : rapport ³He/⁴He du vent solaire d’environ 4,3 × 10⁻⁴, en accord avec les mesures des feuilles d’Apollo. Rapport technique de la NASA : https://ntrs.nasa.gov/citations/19840005043. Les données d’Ulysses donnent environ 3,75 × 10⁻⁴ ; le sol de Chang'e-5 donne 4,02 × 10⁻⁴ (S32 dans la méthodologie).
- **S5** Fa, W. et Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 à 23. https://doi.org/10.1016/j.icarus.2007.03.014. Plus de 20 ppb dans la mer de la Tranquillité et l’océan des Tempêtes ; total mondial d’environ 6,5 × 10⁸ kg.
- **S9** Programme Isotopes du département de l’Énergie des États-Unis (DOE). Supply and demand of helium-3. https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 (« des milliers de litres » rendus disponibles chaque année, issus de la désintégration du tritium).
- **S10** Communiqué de Bluefors (2025-09-16). Bluefors to source helium-3 from the Moon with Interlune. https://bluefors.com/news/bluefors-to-source-helium-3-from-the-moon-with-interlune-to-power-next-phase-of-quantum-industry-growth/. 10 000 litres représentent environ 1,35 kg, à 7 430 litres par kg.
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. NASA KSC, AIAA ASCEND 2021. https://ntrs.nasa.gov/citations/20210022801. 1 g de ³He pour 75 t excavées à 20 ppb (Wisconsin Mark III) ; libération en fonction de la température.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf. De 80 à 90 % du ³He libérés à 700 °C (Gibson 1971).
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 à 7432. https://doi.org/10.1016/j.gca.2009.09.013. Rapport ³He/⁴He du vent solaire (4,64 ± 0,09) × 10⁻⁴, soit environ 1 sur 2 200.
- **S23** Slyuta, E. N., Abdrakhimov, A. M. et Galimov, E. M. (2007). LPSC XXXVIII, résumé 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf. Valeurs d’hélium 3 des sites Apollo 11, 12, 14, 15, 16, 17 et Luna 16, 20, 24 ; total mondial d’environ 2,47 millions de t.
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. Sol de Chang'e-5 : 3,74 ppb de ³He, là où la carte indique {{s.ce5.c}} ppb.
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. Un second sol de Chang'e-5, mesuré de la même façon sur un autre prélèvement : 11,2 ppb de ³He.
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). *Nature Geoscience* 19, 887 à 892. https://doi.org/10.1038/s41561-026-02042-w. Sol de Chang'e-6 : 4,42 ppb de ³He d’après le ⁴He et le ³He/⁴He publiés ({{s.ce6.m}} ppb tels qu’évalués), là où la carte indique {{s.ce6.c}} ppb ({{s.ce6.lo}} à {{s.ce6.hi}}) ; son hélium suit l’ilménite, et non un surplus de vent solaire sur la face cachée.
- **S48** GeekWire (2026). Interlune helium-3 Cold Capture. https://www.geekwire.com/2026/interlune-helium-3-cold-capture-moon/. Reportage : les premières livraisons d’hélium 3 d’Interlune viendraient probablement d’hélium terrestre.
- **S25** Ding, C. et al. (2023). *IEEE JSTARS* 16, 2764 à 2776. https://doi.org/10.1109/JSTARS.2023.3253499. L’ilménite retient de 10 à 100 fois plus d’hélium que le pyroxène, l’olivine ou le plagioclase ; de 0,083 à 0,114 g/m² au site de Chang'e-3.
- **E1** Nos calculs, issus de la revue d’ingénierie : sol à excaver = 1 g ÷ (C × 10⁻⁹ × 0,69), où 0,69 est le rendement global (90 % de l’hélium conservé avec la poussière fine, 85 % libéré à 700 °C, 90 % capté). Cela donne environ {{dig.tranq}} t à {{med.tranq0}} ppb et 72 t à 20 ppb, en accord avec S22. Hélium 3 par km² sur 3 m = C × 10⁻⁹ × 1 660 kg/m³ × 3 m × 10⁶ m², soit environ 5 kg par ppb : environ {{kg.tranq}} kg à {{med.tranq}} ppb, 100 kg à 20 ppb. Un gramme de ³He dégage environ 163 MWh de chaleur par fusion D-³He (18,35 MeV par réaction) ; le charbon, à environ 24 MJ/kg, fournit la même chaleur avec environ 24 t. « Environ trois fois plus chaud » : la fusion D-T fonctionne au mieux vers 20 keV, la fusion D-³He vers 60 keV (NASA, https://ntrs.nasa.gov/api/citations/19930004797/downloads/19930004797.pdf).

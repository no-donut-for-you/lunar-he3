---
id: story
title: "L’hélium 3 sur la Lune : l’histoire en neuf étapes"
lang: fr
status: draft
updated: 2026-12-22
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
    lead: "L’ilménite, un minéral riche en titane, contient bien plus d’hélium que les autres minéraux lunaires courants. Une étude parle de 10 à 100 fois plus. Les satellites cartographient le titane depuis l’orbite : on peut donc estimer l’hélium 3 là où personne ne s’est posé."
    keyLabel: "Hélium dans l’ilménite par rapport aux autres minéraux, selon une estimation publiée"
    view: { layer: tio2, lat: 8.5, lon: 31.4, zoom: 2 }
    figure:
      value: "de 10 à 100 fois"
      label: "Quantité d’hélium dans l’ilménite par rapport aux autres minéraux lunaires courants. Une estimation publiée : nous n’avons trouvé aucun essai en laboratoire à l’appui"
      sources: [S25, S2, M1]
    key:
      short: "10 à 100 fois"
      kind: modelled
    map: { site: tranquillitatis, layer: tio2 }
    body: >
      La poussière lunaire ne retient pas partout l’hélium aussi bien. Un minéral
      sombre et riche en titane, l’ilménite, le garde bien mieux que les autres minéraux.
      Les sols issus de laves riches en titane tendent donc à contenir le plus
      d’hélium 3. Les satellites peuvent cartographier le titane depuis
      l’orbite, ce qui permet d’estimer l’hélium 3 là où personne n’est allé.
      L’hélium 3 reste pourtant très rare : environ 4 parties par milliard dans
      un échantillon de sol moyen.
      Pour l’ensemble de la surface lunaire, notre carte donne plutôt 2 à 3, car
      il s’agit surtout de hautes terres claires, pauvres en titane.

  - id: old-soil
    title: "Un sol ancien en contient plus"
    claim: "Plus un sol reste exposé au vent solaire, plus il en contient."
    lead: "Un sol ancien accumule l’hélium depuis plus longtemps que la roche fraîche des cratères jeunes. De petits impacts le mélangent sur les premiers mètres."
    keyLabel: "Profondeur avec à peu près autant de gaz, carottes Apollo"
    view: { layer: basemap, lat: 9.6, lon: -20.1, zoom: 2.2 }
    figure:
      value: "de 2 à 3 m"
      label: "Profondeur sur laquelle les carottes forées par Apollo montrent à peu près la même quantité de gaz du vent solaire. Apollo n’a pas foré plus profond"
      sources: [S1, S2, M1]
    key:
      short: "2 à 3 m"
      kind: measured
    map: { at: "9.6,-20.1", layer: basemap, label: "cratère Copernic" }
    body: >
      Plus une parcelle de sol est restée longtemps exposée au vent solaire,
      plus elle a accumulé d’hélium. Les scientifiques parlent de maturité. Autour des cratères jeunes, comme Copernic ici, se trouve de la roche fraîche, projetée par l’impact. Elle paraît claire parce qu’elle a été peu exposée. De petites météorites
      brassent sans cesse la couche superficielle, ce qui répartit l’hélium sur
      les premiers mètres.
      Notre carte n’utilise pas l’âge du sol : quand nous l’avons ajouté à une
      version antérieure, la carte s’écartait davantage des mesures dans nos
      tests.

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
      des Tempêtes. Notre carte estime l’hélium 3 à partir du seul titane, vu par la sonde japonaise Kaguya. Depuis {{model}}, elle est testée sur la
      moyenne des sols mesurés à chaque site d’alunissage, qui est, pour la
      plupart des sites Apollo, plus basse que les valeurs utilisées
      auparavant. Pour cette raison, et parce que les cartes du titane sont plus
      récentes, les valeurs des plaines sont plus basses que dans les versions précédentes.
      L’équipe qui a mesuré le seul sol de la face cachée étudié à ce jour, celui
      de Chang'e-6, rapporte que l’hélium y va de pair avec l’ilménite, et la
      valeur mesurée tombe dans notre fourchette. La face cachée compte peu de
      plaines riches en titane : la carte donne environ {{med.far}} ppb pour ses hautes terres. Une limite demeure : les sites d’alunissage sur lesquels la
      carte est testée se trouvent à moins de 27° de l’équateur. Chang'e-6, vers
      42° sud, est le seul site que nous puissions évaluer au-delà, et rien ne teste la carte plus
      près des pôles.

  - id: how-much
    title: "Quelle quantité"
    claim: "Environ {{t.central}} tonnes, très dispersées."
    lead: "Voici notre estimation centrale de l’hélium 3 dans les 3 premiers mètres de la Lune, entre {{maxLat}}° nord et {{maxLat}}° sud. Sur les deux plaines les plus riches, un kilomètre carré creusé sur 3 mètres n’en contient qu’environ {{kg.proc}} à {{kg.tranq}} kilogrammes."
    keyLabel: "Hélium 3, Lune en deçà de {{maxLat}}°"
    view: { layer: he3, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "environ {{kg.proc}} à {{kg.tranq}} kg par km²"
      label: "Hélium 3 dans les 3 premiers mètres des deux plaines les plus riches, à des teneurs de {{med.proc0}} à {{med.tranq0}} ppb (nos médianes). On n’atteindrait 100 kg que si d’anciennes estimations de 20 ppb étaient justes"
      sources: [M1, S1, S5, S23, S25, S61, E1]
    key:
      kind: modelled
      ref: inventory
      format: "{n} t"
      unit: "t"
      marks: [{ value: 650000, kind: published, label: "Fa & Jin" }, { value: 2470000, kind: published, label: "Slyuta" }]
    map: { site: tranquillitatis }
    body: >
      Notre estimation centrale est d’environ {{t.central}} tonnes d’hélium 3
      dans les 3 premiers mètres de la Lune, entre {{maxLat}}° nord et {{maxLat}}° sud.
      Nos cartes basse et haute totalisent environ {{t.low}} et {{t.high}} tonnes. D’autres façons défendables d’ajuster notre formule sur les mêmes sols donnent des totaux plus élevés, jusqu’à {{t.rangeHi}} tonnes. Environ {{highland}} % de notre total se trouve dans des sols pauvres en titane, surtout ceux des hautes terres, où l’estimation dépend d’une formule ajustée sur des sols de {{fitSites}} sites Apollo seulement. Les estimations publiées pour
      toute la Lune vont d’environ 650 000 à environ 2,5 millions de tonnes. L’écart tient surtout aux
      hypothèses des études sur l’épaisseur et la masse volumique du sol, et sur la
      teneur en hélium des hautes terres. Dans tous les cas, l’hélium 3 est très
      dispersé. Sur les deux plaines les plus riches, un kilomètre carré de
      terrain, creusé sur 3 mètres, ne contient qu’environ {{kg.proc}} à
      {{kg.tranq}} kilogrammes d’hélium 3. Le monde en utilise quelques
      kilogrammes par an : la question n’est donc pas la quantité. Ce qui compte,
      c’est le coût de chaque gramme.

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
      ramasser le sol meuble, le tamiser pour en garder la poussière la plus fine, puis la chauffer à environ 700 °C. Cela libère de 80 à 90 % de l’hélium 3 piégé.
      Agiter le sol pourrait libérer une grande partie du gaz sans chauffer, mais
      cela n’a été montré jusqu’ici que sur du sol lunaire artificiel. Il faut
      ensuite séparer l’hélium 3 de quantités bien plus grandes d’hydrogène et
      d’hélium ordinaire. La difficulté tient à l’échelle : des machines
      devraient excaver et chauffer d’énormes volumes de sol pour un
      rendement minuscule.

  - id: who-wants-it
    title: "Qui le veut, et pourquoi"
    claim: "Des acheteurs ont signé avant que quiconque ait extrait de l’hélium 3 sur la Lune."
    lead: "Aujourd’hui, la demande vient de réfrigérateurs très froids pour les ordinateurs quantiques et les laboratoires, pas des centrales. Les États-Unis ne mettent à disposition que quelques milliers de litres d’hélium 3 par an, et le monde entier peut-être 22 000 à 30 000."
    keyLabel: "Achat convenu, Bluefors auprès d’Interlune"
    view: { layer: basemap, lat: 15, lon: -20, zoom: 1.2 }
    figure:
      value: "jusqu’à 10 000 litres par an"
      label: "Hélium 3 que le fabricant de systèmes de refroidissement Bluefors s’est engagé à acheter à Interlune, de 2028 à 2037 (environ 1,35 kg par an)"
      sources: [S10, S9, S48, S61]
    key:
      short: "jusqu’à 10 000 L par an"
      kind: claimed
    map: { site: procellarum }
    body: >
      Aujourd’hui, la demande ne vient pas des centrales électriques. Elle vient des réfrigérateurs à très basse température des ordinateurs quantiques et des laboratoires de physique, ainsi que des détecteurs de rayonnement. Sur Terre, l’hélium 3 provient surtout de la lente désintégration du tritium. Les États-Unis n’en mettent à disposition que quelques milliers de litres par an, et le monde entier peut-être 22 000 à 30 000. Quelques acheteurs ont donc signé des contrats pour de l’hélium 3 lunaire, avant que quiconque en ait extrait sur place. Interlune, le vendeur dans la plupart de ces contrats, indique que ses premières livraisons pourraient être de l’hélium 3 séparé d’hélium terrestre.

  - id: fusion-power
    title: "Pourrait-il alimenter la Terre ?"
    claim: "Un combustible possible pour un réacteur que personne n’a construit."
    lead: "La fusion à l’hélium 3 produirait peu de déchets radioactifs, mais aucune machine n’en a encore tiré plus d’énergie qu’elle n’en a consommé. Un dixième de l’électricité mondiale en 2040 demanderait de creuser plus de mille kilomètres carrés par an."
    keyLabel: "Surface à creuser par an dans le sol le plus riche de notre carte, pour 10 % de l’électricité mondiale en 2040"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "environ {{km2.tranq}} à {{km2.proc}} km² par an"
      label: "Sol à excaver, sur 3 m de profondeur, pour produire 10 % de l’électricité mondiale attendue en 2040, à la teneur des plaines les plus riches de notre carte ({{med.proc0}} à {{med.tranq0}} ppb). Une synthèse de 2015 donne 500 km² par an pour un sol à 20 ppb"
      sources: [M1, S1, S59, S62, E1]
    key:
      short: "plus de 1 000 km² par an"
      kind: modelled
    map: { site: procellarum }
    body: >
      En théorie, l’hélium 3 pourrait alimenter un type de fusion qui produit
      peu de déchets radioactifs. Un gramme pourrait dégager autant de chaleur
      que la combustion d’environ 24 tonnes de charbon. Des machines d’essai l’ont
      fait fusionner, mais aucune n’a produit plus d’énergie qu’elle n’en a
      consommé, et le combustible doit être environ trois à cinq fois plus chaud
      que celui de la plupart des projets de fusion (deutérium et tritium).
      Fournir un dixième de l’électricité que le monde devrait consommer en 2040
      obligerait à excaver plus de mille kilomètres carrés chaque année, aux
      teneurs de notre carte.

  - id: unknowns
    title: "Ce que nous ignorons encore"
    claim: "La carte n’est testée que sur le sol de {{fitN}} sites."
    lead: "Quand chaque site a été exclu à tour de rôle de l’ajustement, la fourchette a contenu les {{cov.calN}} valeurs mesurées, mais neuf sites ne peuvent pas prouver à quelle fréquence elle tient. Les pôles et les zones les plus riches n’ont jamais été échantillonnés."
    keyLabel: "Sites d’alunissage sur lesquels la carte est testée"
    view: { layer: illumination, lat: -89.9, lon: 0, zoom: 2 }
    figure:
      value: "9 sites"
      label: "Sites d’alunissage d’Apollo et de Luna où l’hélium 3 a été mesuré et sur lesquels notre carte est testée, tous sur la face visible. La formule elle-même est ajustée sur des sols de {{fitSites}} sites Apollo"
      sources: [M1, S23, S32, S46, S49, S60]
    key:
      short: "9 sites"
      kind: measured
      ref: "site:Chang'e-5"
      format: "{n} ppb"
      rangeCaption: "À Chang'e-5, un site sur lequel la carte n’a pas été ajustée : notre fourchette et deux sols mesurés"
      measured: "Li 2023"
      marks: [{ value: 11.2, kind: measured, label: "Zhang 2024" }]
    map: { site: shackleton, layer: illumination }
    body: >
      Notre carte est une estimation testée sur le sol de {{fitN}} lieux
      seulement. Quand chacun est exclu à tour de rôle de l’ajustement, la
      carte y fait une erreur d’environ {{looB1}} ppb, et la fourchette a contenu les {{cov.calN}} valeurs mesurées. C’est moins rassurant qu’il n’y paraît : les
      cartes du titane ont été entraînées sur les mêmes sols, et neuf lieux
      ne peuvent pas montrer à quelle fréquence la fourchette tient. À
      Chang'e-6, un sol laissé de côté, l’erreur est de {{e.ce6}} ppb. À
      Chang'e-5, deux études divergent (3,7 et 11,2 ppb) : nous ne l’évaluons
      donc pas encore.
      Les points les plus riches de la carte n’ont jamais été échantillonnés. Une partie
      de l’hélium s’est peut-être échappée des échantillons pendant le trajet
      vers la Terre : les valeurs réelles pourraient être plus élevées.
      Les cartes du titane que nous utilisons s’arrêtent à {{maxLat}}° de
      latitude, et personne ne sait combien d’hélium retiennent les pôles très
      froids : la carte n’affiche donc rien au-delà. Et personne n’a encore montré
      que l’exploitation de l’hélium 3 puisse être rentable. En 2023, le Service géologique
      des États-Unis (USGS) a classé l’hélium 3 lunaire comme « ressource présumée
      non récupérable » : il est probablement là, mais la technologie pour le
      récupérer n’existe pas et n’est pas attendue d’ici 30 ans.
---

# Sources

La liste `sources` de chaque chapitre couvre son chiffre clé et chaque nombre de son texte.

- **M1** Modèle Helunar {{model}}. Voir « Comment la carte est faite » pour la formule, les données d’entrée, le calage sur {{fitSoils}} sols de {{fitSites}} sites Apollo, les tests aux {{fitN}} sites d’alunissage et la fourchette. Médianes : mer de la Tranquillité {{med.tranq}} ppb, ouest de l’océan des Tempêtes {{med.proc}} ppb, hautes terres de la face cachée {{med.far}} ppb ; total dans les 3 premiers mètres de la Lune en deçà de {{maxLat}}° de latitude, à 1 660 kg/m³, d’environ {{t.central}} t en valeur centrale (de {{t.rangeLo}} à {{t.rangeHi}} t selon les relations défendables), {{t.low}} t en bas et {{t.high}} t en haut de fourchette ; environ {{highland}} % du total central dans des cellules pauvres en titane (surtout des hautes terres). Le total bas s’appuie sur un plancher de {{floor}} ppb, la plus basse moyenne de station mesurée ({{floorShare}} % du total bas ; {{t.lowNoFloor}} t sans lui). Tests par exclusion d’un site sur des moyennes de sols bruts : {{cov.cal}} sites d’alunissage sur {{cov.calN}} dans la fourchette, et Chang'e-6 dedans ; erreur de {{looB}} ppb ; Chang'e-5 non évalué tant que ses deux valeurs publiées divergent.
- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 à 167. https://doi.org/10.1177/0309133314567585. Utilisé pour : profil constant sur 2 à 3 m dans les carottes, la profondeur atteinte par Apollo ; environ 0,10 g/m² pour les mers les plus riches (2 × 10⁸ kg sur 2 millions de km² sur 3 m) ; 500 km² par an pour 10 % de l’électricité mondiale projetée en 2040 (40 000 TWh) avec un rendement de 50 %, pour un sol à 20 ppb ; rapport He/H du vent solaire d’environ 0,04 ; perte possible dans les échantillons jusqu’à 40 %.
- **S2** Fegley, B. et Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. Dans *Resources of Near-Earth Space*, University of Arizona Press. Cité via S1. Moyenne de 4,2 ± 3,4 ppb dans les sols d’Apollo et de Luna (Ding et al. 2023 donnent une moyenne Apollo de 3,59 ppb).
- **S3** Coplan, Ogilvie, Bochsler et Geiss. The relative abundance of ³He⁺⁺ in the solar wind. Données de la sonde ISEE-3, de 1978 à 1981 : rapport ³He/⁴He du vent solaire d’environ 4,3 × 10⁻⁴, en accord avec les mesures des feuilles d’Apollo. Rapport technique de la NASA : https://ntrs.nasa.gov/citations/19840005043. Les données d’Ulysses donnent environ 3,75 × 10⁻⁴ ; le sol de Chang'e-5 donne 4,02 × 10⁻⁴ (S32 dans la méthodologie).
- **S5** Fa, W. et Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 à 23. https://doi.org/10.1016/j.icarus.2007.03.014. Plus de 20 ppb dans la mer de la Tranquillité et l’océan des Tempêtes ; total pour toute la Lune d’environ 6,5 × 10⁸ kg.
- **S9** Programme Isotopes du département de l’Énergie des États-Unis (DOE). Supply and demand of helium-3. https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 (« des milliers de litres » rendus disponibles chaque année, issus de la désintégration du tritium).
- **S10** Communiqué de Bluefors (2025-09-16). Bluefors to source helium-3 from the Moon with Interlune. https://bluefors.com/news/bluefors-to-source-helium-3-from-the-moon-with-interlune-to-power-next-phase-of-quantum-industry-growth/. 10 000 litres représentent environ 1,35 kg, à 7 430 litres par kg.
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. NASA KSC, AIAA ASCEND 2021. https://ntrs.nasa.gov/citations/20210022801. 1 g de ³He pour 75 t excavées à 20 ppb (Wisconsin Mark III) ; libération en fonction de la température ; de 70 à 96 % du ⁴He implanté libérés d’un sol lunaire artificiel à température ambiante, en le maintenant en mouvement.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf. De 80 à 90 % du ³He libérés à 700 °C (Gibson 1971).
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 à 7432. https://doi.org/10.1016/j.gca.2009.09.013. Rapport ³He/⁴He du vent solaire (4,64 ± 0,09) × 10⁻⁴, soit environ 1 sur 2 200.
- **S23** Slyuta, E. N., Abdrakhimov, A. M. et Galimov, E. M. (2007). LPSC XXXVIII, résumé 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf. Valeurs d’hélium 3 des sites Apollo 11, 12, 14, 15, 16, 17 et Luna 16, 20, 24 ; total pour toute la Lune d’environ 2,47 millions de t.
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. Sol de Chang'e-5 : 3,74 ppb de ³He, notre calcul à partir du ⁴He et du rapport isotopique publiés, là où la carte indique {{s.ce5.c}} ppb.
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. Un second sol de Chang'e-5, mesuré de la même façon sur un autre prélèvement : 11,2 ppb de ³He, notre calcul. Cette valeur vient du même laboratoire que celle de Chang'e-6 (S46).
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). *Nature Geoscience* 19, 887 à 892. https://doi.org/10.1038/s41561-026-02042-w. Sol de Chang'e-6 : 4,42 ppb de ³He d’après le ⁴He et le ³He/⁴He publiés ({{s.ce6.m}} ppb, la valeur utilisée pour l’évaluation), là où la carte indique {{s.ce6.c}} ppb ({{s.ce6.lo}} à {{s.ce6.hi}}) ; ses auteurs rapportent que l’ilménite joue un rôle crucial dans la quantité d’hélium que contient le sol. L’absence de supplément d’hélium sur la face cachée, malgré un surplus de vent solaire, est notre lecture, et la valeur en ppb est notre calcul.
- **S48** GeekWire (2026). Interlune helium-3 Cold Capture. https://www.geekwire.com/2026/interlune-helium-3-cold-capture-moon/. Reportage : les premières livraisons d’hélium 3 d’Interlune viendraient probablement d’hélium terrestre.
- **S25** Ding, C. et al. (2023). *IEEE JSTARS* 16, 2764 à 2776. https://doi.org/10.1109/JSTARS.2023.3253499. Affirme que l’ilménite retient de 10 à 100 fois plus d’hélium que le pyroxène, l’olivine ou le plagioclase ; l’étude ne l’a pas mesuré, et nous n’avons trouvé aucune source de laboratoire pour ce chiffre. Donne aussi de 0,083 à 0,114 g/m² au site de Chang'e-3.
- **S59** Jacquinot, J. et Sadler, G. J. (1992). D-³He fusion in the Joint European Torus tokamak: recent experimental results. *Fusion Technology* 21(4), 2254 à 2264. https://www.ans.org/pubs/journals/fst/article-29719/. 140 kW de puissance de fusion à partir de deutérium et d’hélium 3, soit environ 1 % de la puissance utilisée pour chauffer le combustible.
- **S60** Keszthelyi, L. P. et al. (2023). US Geological Survey Circular 1507, sur la classification des ressources dans l’espace. https://pubs.usgs.gov/circ/1507/cir1507.pdf. La page 9 qualifie le ³He lunaire d’« inferred unrecoverable resource » (ressource présumée non récupérable) ; la page 5 définit « unrecoverable » : la technologie n’existe pas et n’existera probablement pas d’ici 30 ans.
- **S61** Offre mondiale d’hélium 3, environ 22 000 à 30 000 litres par an, soit environ 3 à 4 kg. Rapports du secteur ; aucun des deux ne cite de source primaire. Lowy Institute (2025-09-24), https://www.lowyinstitute.org/the-interpreter/real-battle-moon-s-resources-here-earth ; PostQuantum (2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/
- **S62** Wurzel, S. E. et Hsu, S. C. (2022). Progress toward fusion energy breakeven and gain as measured against the Lawson criterion. https://arxiv.org/abs/2105.10954. Tableau III : le triple produit nécessaire à un réacteur est minimal à 14 keV pour la fusion D-T et entre 63 et 68 keV pour la fusion D-³He.
- **E1** Nos calculs, tirés de notre propre étude technique : sol à excaver = 1 g ÷ (C × 10⁻⁹ × 0,69), où 0,69 est le rendement global (90 % de l’hélium conservé avec la poussière fine, 85 % libéré à 700 °C, 90 % capté). Cela donne environ {{dig.tranq}} t à {{med.tranq0}} ppb et 72 t à 20 ppb, en accord avec S22. Hélium 3 par km² sur 3 m = C × 10⁻⁹ × 1 660 kg/m³ × 3 m × 10⁶ m², soit environ 5 kg par ppb : environ {{kg.proc}} kg à {{med.proc}} ppb, {{kg.tranq}} kg à {{med.tranq}} ppb, 100 kg à 20 ppb. Surface à excaver pour un dixième de l’électricité mondiale en 2040 : les 500 km² par an de S1 à 20 ppb, ramenés à nos médianes, font environ {{km2.tranq}} km² à {{med.tranq}} ppb et {{km2.proc}} km² à {{med.proc}} ppb. Un gramme de ³He dégage environ 163 MWh de chaleur par fusion D-³He (18,35 MeV par réaction) ; le charbon, à environ 24 MJ/kg, fournit la même chaleur avec environ 24 t. « Environ trois à cinq fois plus chaud » : la fusion D-T fonctionne au mieux vers 20 keV et la fusion D-³He vers 60 keV selon un rapport de la NASA (https://ntrs.nasa.gov/api/citations/19930004797/downloads/19930004797.pdf), et vers 14 keV et de 63 à 68 keV selon S62.

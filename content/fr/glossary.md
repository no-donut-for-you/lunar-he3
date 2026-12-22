---
id: glossary
title: "Glossaire"
lang: fr
status: draft
updated: 2026-12-22
# Each term: `plain` is shown by default; `science` is the optional "for scientists" line.
# Source ids refer to the source lists in story.md, methodology.md and faq.md.
terms:
  - term: "Hélium 3 (He-3, ³He)"
    plain: "Une forme légère et rare d’hélium, avec un seul neutron au lieu de deux."
    science: "Isotope stable à 2 protons et 1 neutron, masse molaire 3,016 g/mol ; environ 7 430 litres de gaz aux conditions normales par kilogramme."

  - term: "Hélium 4 (⁴He)"
    plain: "L’hélium ordinaire des ballons de fête, de loin la forme la plus courante."
    science: "Dans le vent solaire, le rapport ³He/⁴He est d’environ 3,75 à 4,64 × 10⁻⁴ en nombre, selon la mesure ; Genesis donne 4,64 × 10⁻⁴ (S3, S50)."

  - term: "Isotope"
    plain: "L’une des versions d’un même élément, qui ne diffèrent que par leur masse."
    science: "Nucléides de même numéro atomique Z et de nombre de neutrons N différent."

  - term: "Vent solaire"
    plain: "Un flot continu de particules chargées que le Soleil projette dans l’espace."
    science: "Surtout des protons, avec un rapport He/H d’environ 0,04 en nombre ; le ³He représente environ 0,002 % des noyaux du vent solaire (S1, S22)."

  - term: "Implantation"
    plain: "La façon dont les particules du vent solaire s’enfouissent dans la peau extérieure de minuscules grains de poussière."
    science: "Les ions du vent solaire s’arrêtent dans les 14 à 32 nm extérieurs des grains : les grains fins, qui offrent plus de surface par gramme, portent l’essentiel du gaz (S22)."

  - term: "Régolithe"
    plain: "La couche meuble de poussière et de roches brisées qui recouvre la Lune."
    science: "Épaisse d’environ 4 à 8 m sur les mers (de 4,4 à 8,1 m) et d’environ 10 m dans les hautes terres (S23) ; une carte de 2026 fondée sur les cratères donne environ 4 m et 6 m (S39). Taille moyenne des grains d’environ 60 µm (S1)."

  - term: "Mer (pluriel latin : maria)"
    plain: "Une plaine sombre et plate de la Lune, faite de lave ancienne refroidie."
    science: "Plaines de lave basaltique couvrant environ 16 % de la surface lunaire, surtout sur la face visible (S12)."

  - term: "Hautes terres"
    plain: "Les régions claires, plus anciennes et très cratérisées de la Lune."
    science: "Croûte riche en feldspath (anorthositique), pauvre en TiO₂ ; les sols des hautes terres d’Apollo 16 contiennent en moyenne environ {{s.a16.m}} ppb de ³He."

  - term: "Ilménite"
    plain: "Un minéral sombre fait de fer, de titane et d’oxygène, qui retient bien l’hélium."
    science: "FeTiO₃. Une étude publiée affirme qu’elle retient de 10 à 100 fois plus d’He implanté que le pyroxène, l’olivine ou le plagioclase (S25) ; nous n’avons trouvé aucun essai en laboratoire à l’appui de ce chiffre. L’ordre de rétention est confirmé dans le sol de Chang'e-5 (S32), et l’équipe qui a mesuré le sol de Chang'e-6 rapporte que l’ilménite joue un rôle crucial dans la quantité d’hélium que ce sol contient (S46)."

  - term: "Dioxyde de titane (TiO₂)"
    plain: "La quantité de titane dans le sol, utilisée sur notre carte comme indice de la présence d’ilménite."
    science: "Pourcentage en masse. Le modèle d’hélium 3 utilise la moyenne de deux cartes du Multiband Imager de Kaguya (Yang et al. 2023 ; Zhang et al. 2023), toutes deux entraînées sur des sols rapportés ; la couche du titane affichée sur la carte est celle de LROC WAC (Sato et al. 2017). Un indicateur indirect de l’ilménite, pas une mesure directe."

  - term: "Maturité"
    plain: "La durée pendant laquelle une parcelle de sol est restée exposée au Soleil en surface."
    science: "Mesurée depuis l’orbite par l’indice de maturité optique (OMAT ; plus il est bas, plus le sol est mature). Affichée pour le contexte ; {{model}} ne l’utilise pas."

  - term: "Brassage par les impacts"
    plain: "Le lent remuement de la couche superficielle de la Lune par les chocs de petites météorites."
    science: "Retournement par impacts (en anglais gardening) qui maintient les gaz implantés à des niveaux à peu près constants sur les 2 à 3 premiers mètres (S1, S2)."

  - term: "Queue magnétique"
    plain: "La longue traîne du champ magnétique terrestre, qui abrite la Lune du vent solaire quelques jours par mois."
    science: "La Lune s’y trouve environ 4,5 jours sur chaque orbite de 29,5 jours, autour de la pleine lune, et rencontre encore le feuillet de plasma une partie de ce temps (Hapgood 2007, S44). La première version de LHA-1 donnait au centre de la face visible 0,65 de la fluence de la face cachée ; les échantillons ne permettaient pas de le confirmer, et le sol de Chang'e-6 plaide contre ce surplus de fluence sur la face cachée (S46) : {{model}} n’a donc pas de terme de fluence."

  - term: "Fluence"
    plain: "Le nombre total de particules qui ont frappé une surface au fil du temps."
    science: "Flux intégré dans le temps. La première version de LHA-1 utilisait une fluence normalisée qui décroît avec cos(latitude) et est plus faible sur la face visible ; depuis LHA-1.2, le modèle n’a plus de terme de fluence."

  - term: "ppb (parties par milliard)"
    plain: "Une façon de compter quelque chose de très rare : 1 ppb signifie 1 gramme pour 1 000 tonnes."
    science: "Dans cet atlas, toujours en masse (ng/g), jamais en volume ni en nombre d’atomes."

  - term: "Inventaire"
    plain: "Notre estimation de la quantité totale d’hélium 3 contenue dans le sol d’une zone donnée."
    science: "Concentration × masse volumique apparente × profondeur × surface. L’atlas retient 1 660 kg/m³ et 3 m : 1 ppb correspond donc à environ 5 mg par m² (S1, S33). {{model}}, 3 premiers mètres, Lune en deçà de {{maxLat}}° : environ {{t.low}} t en bas, {{t.central}} t en valeur centrale, {{t.high}} t en haut de fourchette ; de {{t.rangeLo}} à {{t.rangeHi}} t pour la valeur centrale selon les relations défendables ; environ {{highland}} % du total central dans des cellules pauvres en titane (surtout des hautes terres) ; pas d’estimation au-delà de {{maxLat}}°."

  - term: "Masse volumique apparente"
    plain: "Le poids d’un volume donné de sol meuble, vides d’air compris."
    science: "1 660 kg/m³ est la moyenne sur 0 à 60 cm du régolithe lunaire (Carrier et al. 1991) ; elle augmente avec la profondeur (S33)."

  - term: "LHA-1"
    plain: "Le nom de notre modèle d’hélium 3, pour savoir toujours quelle version a produit une carte."
    science: "Version {{model}} : C = {{fx.c0}} + {{fx.c1}}·TiO₂, ajustée entre sites sur {{fitSoils}} sols bruts de {{fitSites}} sites Apollo, avec le titane de Kaguya ; erreur en excluant un site de {{looB}} ppb aux {{fitN}} sites d’alunissage, évaluée sur des moyennes de sols bruts. L’ajustement intra-site ({{fx.r0}} + {{fx.r1}}·TiO₂) est l’alternative déclarée (méthodologie)."

  - term: "Fourchette"
    plain: "Les valeurs basse et haute entre lesquelles le vrai chiffre se situe probablement, selon nous."
    science: "Par cellule : la valeur centrale plus ou moins 1,645 fois s, où s combine la dispersion des moyennes de sites, l’incertitude de la droite ajustée, l’incertitude du titane et l’écart avec la relation alternative ; le bas de la fourchette vaut au moins {{floor}} ppb, la plus basse moyenne de station mesurée. Construite comme une fourchette à 90 % ; neuf sites de test ne peuvent pas confirmer qu’elle tient 90 % du temps."

  - term: "Région d’ombre permanente"
    plain: "Un endroit proche des pôles, souvent le fond d’un cratère, que la lumière du Soleil n’atteint jamais."
    science: "Environ 31 000 km² au total (McGovern et al. 2013, via S1), avec des températures mesurées inférieures à 40 K."

  - term: "Piège froid"
    plain: "Un endroit si froid que les gaz qui s’y déposent peuvent geler et y rester."
    science: "On ignore si l’hélium, très volatil, est mieux retenu dans le régolithe polaire froid (S1) ; l’atlas ne donne aucune estimation de l’hélium 3 au-delà de {{maxLat}}° de latitude."

  - term: "Télédétection"
    plain: "Mesurer la Lune depuis l’orbite avec des caméras et d’autres instruments, sans la toucher."
    science: "Ici surtout la réflectance multispectrale (TiO₂, FeO, maturité) et l’altimétrie laser (altitude, pente, ensoleillement)."

  - term: "Retour d’échantillons"
    plain: "Une mission qui rapporte du vrai sol lunaire sur Terre pour que des laboratoires le mesurent."
    science: "Apollo 11 à 17, Luna 16, 20 et 24, Chang'e-5 (2020) et Chang'e-6 (2024, face cachée). LHA-1 est ajusté sur des sols des 6 sites Apollo et testé sur les 9 sites Apollo et Luna ; Chang'e-5 et Chang'e-6 sont gardés hors du calage comme vérifications."

  - term: "Substances volatiles"
    plain: "Des substances qui passent facilement à l’état gazeux quand on les chauffe, comme l’hydrogène, l’hélium et l’eau."
    science: "Les volatils du vent solaire présents dans le régolithe comprennent H, He, C et N ; la plupart dégazent entre 300 et 900 °C (S1)."

  - term: "Extraction"
    plain: "Faire sortir du sol le gaz qui y est piégé, en général en le chauffant."
    science: "Environ 50 % du ³He est libéré à 500 °C, de 80 à 90 % à 700 °C et environ 95 % à 800 °C (S22, S34). La libération par broyage ou agitation est à l’étude, mais n’a pas été démontrée sur du vrai sol lunaire."

  - term: "Enrichissement"
    plain: "Tamiser le sol pour ne chauffer que la poussière fine, où se trouve l’essentiel de l’hélium."
    science: "Conserver les grains de moins de 50 µm garde environ 45 % de la masse et environ 90 % de l’He (S22, S34)."

  - term: "Score de prospection"
    plain: "Une note de 0 à 100 qui indique si un lieu paraît favorable à l’exploitation, selon des règles que vous pouvez modifier."
    science: "Moyenne pondérée de facteurs normalisés par rampe (teneur, profondeur, terrain, mesures au sol à proximité, contact avec la Terre, ensoleillement) après les critères éliminatoires de terrain praticable, de roches et de profondeur ; pas de score là où le ³He n’est pas estimé, par exemple au-delà de {{maxLat}}° (méthodologie, section 9). Non validé, et pas une estimation de ressources."

  - term: "Réfrigérateur à dilution"
    plain: "Une machine qui refroidit des objets à une infime fraction de degré au-dessus du zéro absolu, grâce à l’hélium 3."
    science: "Utilise un mélange ³He/⁴He pour atteindre des températures de l’ordre du millikelvin. Chacun contient environ 5 à 40 litres de ³He, qui circulent en boucle sans être consommés (S14)."

  - term: "Fusion deutérium-hélium 3"
    plain: "Un type de fusion qui unit le deutérium (hydrogène lourd) et l’hélium 3 et produit moins de déchets radioactifs."
    science: "D + ³He → ⁴He + p + 18,35 MeV, soit environ 163 MWh de chaleur par gramme de ³He. Fonctionne au mieux vers 60 keV, environ 3 à 5 fois plus chaud que la fusion D-T, et des réactions secondaires D-D produisent encore quelques neutrons (S1, S62, E1)."

  - term: "Tritium"
    plain: "Une forme radioactive d’hydrogène qui se transforme lentement en hélium 3 ; c’est la principale source d’hélium 3 sur Terre."
    science: "Période radioactive de 12,3 ans. Aux États-Unis, le ³He est récupéré sur le tritium stocké au site de Savannah River et vendu par le programme Isotopes du DOE (S9)."
---

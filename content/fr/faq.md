---
id: faq
title: "Les questions que l’on se pose"
lang: fr
status: draft
updated: 2026-12-22
# Source ids match story.md and methodology.md; extra sources for this page are listed below.
questions:
  - id: what-is-it
    q: "Qu’est-ce que l’hélium 3 ?"
    a: >
      Une forme légère et rare d’hélium. L’hélium ordinaire possède deux
      neutrons ; l’hélium 3 n’en a qu’un. Sur Terre, il est si rare que
      l’essentiel de l’offre est un sous-produit du tritium, un gaz radioactif
      qui se transforme lentement en hélium 3.
    sources: [S9]

  - id: why-moon
    q: "Pourquoi y a-t-il de l’hélium 3 sur la Lune et si peu sur Terre ?"
    a: >
      Le vent solaire transporte de l’hélium 3. Sur Terre, l’atmosphère et le
      champ magnétique empêchent ce vent d’atteindre le sol, et l’hélium qui
      parvient dans l’air finit lentement par s’échapper dans l’espace. La Lune
      n’a ni atmosphère ni champ magnétique global : depuis des milliards
      d’années, le vent solaire fait pénétrer l’hélium 3 dans sa poussière.
    sources: [S1]

  - id: how-much
    q: "Quelle quantité y a-t-il ?"
    a: >
      Notre estimation centrale est d’environ {{t.central}} tonnes dans les 3
      premiers mètres de la Lune, entre {{maxLat}}° nord et {{maxLat}}° sud. Nos
      cartes basse et haute totalisent environ {{t.low}} et {{t.high}} tonnes. D’autres façons défendables d’ajuster notre formule sur les mêmes sols donnent des totaux plus élevés, jusqu’à {{t.rangeHi}} tonnes. Environ {{highland}} % de notre total se trouve dans des sols pauvres en titane, surtout ceux des hautes terres, où l’estimation repose sur des sols de {{fitSites}} sites Apollo. Au-delà de {{maxLat}}°, nous ne donnons
      pas d’estimation. Les estimations publiées pour toute la Lune vont
      d’environ 650 000 à environ 2,5 millions de tonnes, surtout parce que
      les études supposent des épaisseurs de sol différentes. L’hélium 3 est très dispersé : un mètre cube de sol à la moyenne mesurée dans les
      échantillons, environ 4 ppb, en contient environ 0,007 gramme
      (0,004 gramme par tonne).
    sources: [M1, S1, S2, S5, S23]

  - id: how-sure
    q: "Quel crédit accorder à la carte ?"
    a: >
      Moins que ne le laissent penser les scores des tests, et nous le
      montrons. Nous testons la carte sur le sol de {{fitN}} sites
      d’alunissage, tous sur la face visible, par rapport à la moyenne des
      sols mesurés à chaque site. Quand chacun est exclu à tour de rôle de
      l’ajustement, la carte y fait une erreur d’environ {{looB1}} ppb. Deviner à
      l’aveugle, en prenant la moyenne des autres sites, donnerait une erreur d’environ {{looGuess}} ppb. À Chang'e-6, un échantillon chinois laissé hors
      de l’ajustement, l’erreur est de {{e.ce6}} ppb. À Chang'e-5, deux
      mesures publiées divergent (3,7 et 11,2 ppb) : nous ne l’évaluons donc pas
      encore. La valeur de 11,2 et celle de Chang'e-6 viennent du même
      laboratoire : un problème touchant l’une pourrait toucher les deux. La
      fourchette a contenu les {{cov.calN}} sites d’alunissage et Chang'e-6, mais
      les cartes du titane ont été entraînées sur les mêmes sols, et neuf sites ne
      peuvent pas montrer à quelle fréquence une fourchette tient. Lisez-la comme
      un intervalle probable, pas comme une certitude. Au-delà de {{maxLat}}° de
      latitude, la carte n’affiche rien.
    sources: [M1, S23, S32, S46, S49]

  - id: where-best
    q: "Où sont les meilleurs endroits ?"
    a: >
      Les plaines de lave sombres riches en titane, en particulier la mer de la
      Tranquillité et l’océan des Tempêtes, sur la face visible. Notre modèle y donne une médiane d’environ {{med.proc0}} à {{med.tranq0}} ppb ; un modèle
      publié plus ancien donne plus de 20 ppb. Le seul sol mesuré dans l’ouest de l’océan des Tempêtes, celui
      de Chang'e-5, a donné 3,7 ppb dans une étude et 11,2 ppb dans une autre.
      Notre carte suit le titane seul. L’équipe qui a mesuré le seul sol de la
      face cachée étudié à ce jour (Chang'e-6) rapporte que l’hélium y va de pair
      avec l’ilménite. D’après notre lecture de ses chiffres, le surplus de vent
      solaire que reçoit la face cachée n’y ajoute pas d’hélium, et cette face
      compte peu de plaines riches en titane. Les pôles
      restent une question ouverte.
    sources: [M1, S5, S7, S32, S49, S46]

  - id: worth-mining
    q: "Son exploitation en vaut-elle la peine ?"
    a: >
      Personne ne le sait encore. En 2023, le Service géologique des États-Unis
      (USGS) a classé l’hélium 3 lunaire comme « ressource présumée non
      récupérable » : il est probablement là, mais la technologie pour le
      récupérer n’existe pas et n’est pas attendue d’ici 30 ans. L’hélium 3 se
      vend très cher parce qu’il est rare, et quelques acheteurs ont signé des
      contrats anticipés. La question n’est pas la quantité : le monde en utilise
      quelques kilogrammes par an, et les 3 premiers mètres de la Lune en
      contiennent des centaines de milliers de tonnes. Ce qui compte, c’est le
      coût de chaque gramme. Même dans les plaines les plus riches, il faudrait
      excaver environ {{dig.tranq}} tonnes pour un gramme, à notre teneur médiane.
      Une machine qui excaverait 100 tonnes par heure, de jour seulement, n’en produirait là qu’environ 2 kilogrammes par an.
      Rien ne montre encore que cela puisse être rentable.
    sources: [S60, S61, S22, E1, M1, S40]

  - id: price
    q: "Combien vaut-il ?"
    a: >
      Aucun prix de marché n’est publié. Les rapports du secteur, et le montant que la presse attribue au plus gros contrat signé, suggèrent un prix d’environ 2 000 à 3 000 dollars américains le litre de gaz, aux conditions normales de température et de pression. Un kilogramme correspond à environ 7 400 à 7 500 litres : cela fait environ 15 000 à 22 000 dollars le gramme, ou 15 à 22 millions de dollars le kilogramme. Le département de l’Énergie des États-Unis, qui vend l’hélium 3, ne publie aucun prix au litre. En mai 2025, il a accepté d’acheter 3 litres à Interlune à peu près au prix du marché de l’époque, sans dire quel était ce prix. Interlune, une entreprise qui prévoit d’extraire et de vendre de l’hélium 3, avance un prix d’environ 20 millions de dollars le kilogramme, soit environ 2 700 dollars le litre ; ce chiffre est le sien. Ce sont des estimations et des déclarations d’entreprise, pas des données de marché.
    sources: [S16, S17]

  - id: power-earth
    q: "Pourrait-il alimenter la Terre ?"
    a: >
      Pas de sitôt, et peut-être jamais. Il faudrait un type de réacteur à
      fusion qui n’existe pas encore, avec un combustible environ trois à cinq
      fois plus chaud que celui de la plupart des projets de fusion (deutérium et
      tritium). Des machines d’essai ont fait fusionner de l’hélium 3, mais aucune
      n’a produit plus d’énergie qu’elle n’en a consommé. Selon une synthèse
      scientifique, fournir seulement un dixième de l’électricité que le monde
      devrait consommer en 2040 obligerait à excaver environ 500 kilomètres carrés
      par an si le sol contenait 20 ppb. À la teneur des plaines les plus riches de notre carte ({{med.proc0}} à {{med.tranq0}} ppb), ce serait environ {{km2.tranq}}
      à {{km2.proc}} kilomètres carrés par an.
    sources: [S1, S59, S62, M1, E1]

  - id: clean
    q: "La fusion à l’hélium 3 est-elle propre ?"
    a: >
      Plus propre que certaines options, mais pas parfaitement. La réaction
      principale ne produit pas de neutrons, or ce sont eux qui rendent
      radioactives les pièces d’un réacteur. Mais des réactions secondaires
      entre atomes de deutérium sont inévitables, et celles-ci produisent des
      neutrons.
    sources: [S1]

  - id: uses-today
    q: "À quoi sert-il aujourd’hui ?"
    a: >
      Surtout à refroidir et à détecter. Des réfrigérateurs spéciaux l’utilisent
      pour atteindre une infime fraction de degré au-dessus du zéro absolu, ce
      dont ont besoin de nombreux ordinateurs quantiques et expériences de
      physique. Chacun en contient environ 5 à 40 litres. Il sert aussi
      dans des détecteurs de neutrons pour la sécurité et la recherche, et dans
      certains examens d’imagerie pulmonaire.
    sources: [S9, S14, S22b]

  - id: legal
    q: "Est-il légal d’exploiter la Lune ?"
    a: >
      La question n’est pas tranchée. Le traité de l’espace de 1967 interdit à
      tout pays de s’approprier la Lune, mais ne dit pas clairement si des
      entreprises peuvent en extraire et en vendre les ressources. Un traité de
      1979 fait des ressources lunaires le patrimoine commun de l’humanité,
      mais peu de pays y ont adhéré. Les États-Unis, le Luxembourg et le Japon
      ont des lois qui permettent aux entreprises de posséder ce qu’elles
      collectent, et les Émirats arabes unis soumettent cette activité à un
      permis. Les accords Artemis, signés par 79 pays, affirment que prélever des
      ressources ne revient pas, en soi, à revendiquer un territoire ; la Chine et
      la Russie ne les ont pas signés. Un groupe des Nations unies rédige des
      principes d’application volontaire et vise un accord en 2027.
    sources: [S18, S19, S19b, S20, S23b, S23c]

  - id: who
    q: "Qui cherche à l’obtenir ?"
    a: >
      La start-up Interlune a signé des contrats de vente, dont un de 3 litres pour le département de l’Énergie des États-Unis, à livrer d’ici avril 2029. Ses premières livraisons pourraient être de l’hélium 3 séparé d’hélium terrestre. Elle prévoit d’envoyer une caméra sur la Lune à bord de l’atterrisseur Griffin-1 (pas avant janvier 2027), puis de mener un petit essai d’extraction en 2028. La caméra lit le titane et l’âge du sol, pas l’hélium lui-même, et elle se posera près du pôle Sud, où notre carte est vide. Black Moon Energy affirme que le département de l’Énergie des États-Unis a signé en mars 2026 pour lui en acheter aussi. Magna Petra prévoit de mesurer l’hélium 3 avec un instrument de la NASA à bord d’un atterrisseur d’ispace, désormais la mission 4 ou une mission ultérieure (vers 2029). Des scientifiques chinois l’étudient dans le sol rapporté par Chang'e-5. Personne n’en a encore extrait sur la Lune.
    sources: [S21, S21b, S24b, S25b, S26b, S48]

  - id: harm
    q: "L’exploitation abîmerait-elle la Lune ?"
    a: >
      Elle retournerait de vastes étendues de sol superficiel, qui conservent
      aussi une archive de l’histoire du Soleil. La poussière soulevée par les
      machines et les atterrisseurs pourrait gêner d’autres missions et endommager des lieux historiques comme les sites d’alunissage d’Apollo. Apollo 11 s’est
      posé dans la plaine la plus riche de notre carte. La NASA a publié des
      recommandations pour se tenir à l’écart de ces sites, mais aucune règle
      internationale contraignante ne l’impose. Les règles internationales de
      radiocommunication, elles, protègent la face cachée, pour la
      radioastronomie.
    sources: [S27b, S27c]

  - id: other-gases
    q: "Obtiendrait-on autre chose du sol ?"
    a: >
      Oui, et en bien plus grande quantité. Pour chaque kilogramme d’hélium 3,
      le chauffage du sol libère aussi environ 6 tonnes d’hydrogène, 3 tonnes
      d’hélium ordinaire et 3 tonnes d’eau, ainsi que des gaz carbonés et
      azotés. Sur la Lune, ils pourraient être plus utiles que l’hélium 3
      lui-même, par exemple comme carburant de fusée.
    sources: [S22]

  - id: data
    q: "D’où viennent vos données, et puis-je les utiliser ?"
    a: >
      De travaux scientifiques publiés : résultats de laboratoire sur les
      échantillons d’Apollo et de Luna, et cartes produites par les orbiteurs
      lunaires de la NASA, de la JAXA et d’autres. Chaque couche renvoie à ses
      sources et à notre page de méthode. Nos cartes et données peuvent être
      téléchargées et réutilisées sous licence Creative Commons Attribution, à
      condition de nous citer, ainsi que les missions d’origine.
    sources: [M1]
---

# Sources

Les identifiants M1, E1, S1, S2, S3, S5, S9, S10, S22, S23, S25, S48 et S59 à S62 figurent dans story.md ; S4, S6, S8, S12 à S14, S24 et S26 à S53 dans methodology.md. Sources supplémentaires pour cette page :

- **S7** Johnson, J. R., Swindle, T. D. et Lucey, P. G. (1999). *Geophysical Research Letters* 26(3), 385 à 388. https://doi.org/10.1029/1998GL900305 (valeurs les plus élevées dans les mers de la face cachée et les mers riches en titane de la face visible).
- **S16** Communiqué d’Interlune (2025-05-07). US Department of Energy buys helium-3 from Interlune. https://www.interlune.space/press-release/u-s-department-of-energy-buys-helium-3-from-u-s-space-resources-company-interlune-in-historic-agreement ; prix de 20 millions de dollars le kilogramme, une déclaration d’Interlune (son PDG Rob Meyerson à SpaceNews, propos rapportés par heise, 2025-01-28) : https://heise.de/en/news/Interlune-Helium-3-from-the-moon-for-quantum-computers-on-Earth-10259748.html . 20 millions ÷ 7 430 litres par kg font environ 2 700 dollars le litre.
- **S17** Prix de gros, environ 2 000 à 3 000 dollars le litre, arrondi à partir de ces chiffres : de 1 900 à 2 600 dollars le litre (PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/ ; de 2 000 à 2 500 dollars le litre (Pulsar Helium, qui cite comme source le programme Isotopes du DOE américain, non daté, consulté le 2026-12-19), https://pulsarhelium.com/he-hub/about-he/ ; environ 2 500 dollars le litre (Edelgas Group, CIM Magazine, 2025-09-25), https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/ ; les montants cités par la presse pour le contrat avec Bluefors (plus de 300 millions de dollars pour au plus 100 000 litres, même article) donnent au moins environ 3 000 dollars le litre ; le programme Isotopes du DOE ne publie aucun prix au litre (consulté le 2026-12-20), https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 ; en mai 2025, le DOE a accepté d’acheter 3 litres à Interlune « at approximately today's commercial market price », prix non rendu public (Inside Outer Space, 2026-03-19), https://www.leonarddavid.com/?p=48064 . Litres de gaz aux conditions normales de température et de pression, environ 7 400 à 7 500 par kilogramme. Présenté comme « estimation ».
- **S18** Traité de l’espace (1967), article II. Bureau des affaires spatiales des Nations unies. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outerspacetreaty.html
- **S19** US Commercial Space Launch Competitiveness Act, Public Law 114-90 (2015), titre IV, 51 U.S.C. 51303. https://www.congress.gov/bill/114th-congress/house-bill/2262
- **S19b** Luxembourg, loi du 20 juillet 2017 sur l’exploration et l’utilisation des ressources de l’espace : https://space-agency.public.lu/en/agency/legal-framework/law_space_resources_english_translation.html . Japon, loi n° 83 de 2021 sur les ressources spatiales : le titulaire d’un permis est propriétaire de ce qu’il extrait selon le plan approuvé. Émirats arabes unis, décret-loi fédéral n° 46 de 2023, qui a remplacé la loi fédérale n° 12 de 2019 : les activités spatiales exigent un permis de l’agence spatiale des Émirats arabes unis. https://uaelegislation.gov.ae/en/legislations/2129
- **S20** NASA, accords Artemis. https://www.nasa.gov/artemis-accords/ (79 signataires selon un communiqué de la NASA daté du 2026-12-13).
- **S21** Contrats d’Interlune : programme Isotopes du DOE, 3 litres d’ici avril 2029 (2025-05-07) ; Maybell Quantum, des milliers de litres par an de 2029 à 2035 (2025-05-07) ; Bluefors, jusqu’à 10 000 litres par an de 2028 à 2037 (2025-09-16). https://www.interlune.space/press-release/interlune-announces-maybell-quantum-as-first-commercial-customer-to-buy-helium-3
- **S21b** Black Moon Energy (2026-03-18), sa propre annonce d’un contrat avec le département de l’Énergie des États-Unis : https://blackmoon.energy/press-releases/black-moon-energy-signs-contract-with-department-of-energy-for-purchase-of-lunar-helium-3/
- **S22b** Congressional Research Service (2011). The helium-3 shortage: supply, demand, and options for Congress, R41419 (imagerie pulmonaire, détecteurs de neutrons). https://www.everycrsreport.com/files/20111006_R41419_7303f1d7c70786db47dd2aa18ba24f7a85e9c23d.html
- **S23b** Accord sur la Lune (1979). Bureau des affaires spatiales des Nations unies. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/moon-agreement.html (environ 17 parties ; les États-Unis, la Chine et la Russie n’en font pas partie).
- **S23c** Ünüvar, G. (2026-09-25). Space resources and the anatomy of consensus at COPUOS. Opinio Juris. https://opiniojuris.org/2026/09/25/space-resources-and-the-anatomy-of-consensus-at-copuos/ (projet de principes du groupe de travail des Nations unies, non contraignants, consensus visé pour 2027).
- **S24b** Caméra multispectrale d’Interlune sur le rover FLIP d’Astrolab, à bord de Griffin-1 d’Astrobotic (2025-08-05) : https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; charge utile d’Interlune financée par la NASA sur un atterrisseur commercial en 2028 (2026-05-04) : https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1 est prévu au plus tôt en janvier 2027 (NASA et Voyager, fin 2026, via Wikipédia, consulté le 2026-12-19) : https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S25b** Magna Petra et ispace : le spectromètre de masse MSOLO de la NASA sur un micro-rover d’ispace, pour mesurer l’hélium 3 (2025-10-03), https://ispace-inc.com/wp-content/uploads/2025/10/20251003-MagnaPetra_ispace.pdf ; transféré de la mission 3 à la mission 4 ou ultérieure, prévue pour 2029 (conférence de résultats d’ispace, 2026-08-12), https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S26b** Académie chinoise des sciences (2026-07-24), couverture de presse. Hélium 3 piégé dans des bulles du sol de Chang'e-5 ; l’étude est S13 dans la méthodologie. https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S27b** NASA (2011). NASA’s recommendations to space-faring entities: how to protect and preserve the historic and scientific value of U.S. government lunar artifacts. https://www.nasa.gov/pdf/617743main_NASA-USG_LUNAR_HISTORIC_SITES_RevA-508.pdf
- **S27c** Union internationale des télécommunications (2026-08). Cosmology from the Moon in a radio-quiet environment. https://www.itu.int/hub/2026/08/cosmology-from-the-moon-in-a-radio-quiet-environment/ (Règlement des radiocommunications, 22.22 à 22.25 : la zone tranquille de la Lune).

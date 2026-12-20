---
id: faq
title: "Les questions que l’on se pose"
lang: fr
status: draft
updated: 2026-12-20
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
      premiers mètres de la Lune en deçà de 70° de latitude, dans une
      fourchette d’environ {{t.low}} à {{t.high}} tonnes. D’autres façons
      défendables d’ajuster les mêmes sols donnent de {{t.rangeLo}} à
      {{t.rangeHi}} tonnes pour la valeur centrale. Environ {{highland}} % se
      trouve dans le sol des hautes terres, pauvre en titane, où il repose sur
      des sols de {{fitSites}} sites Apollo. Au-delà de 70°, nous ne donnons
      pas d’estimation. Les estimations publiées pour toute la Lune vont
      d’environ 650 000 à environ 2,5 millions de tonnes, surtout parce que
      les études supposent des épaisseurs de sol différentes. Il est très
      dispersé : un mètre cube de sol à la moyenne mesurée dans les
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
      l’ajustement, la carte s’y écarte d’environ {{looB1}} ppb. À
      Chang'e-6, un échantillon chinois laissé hors de l’ajustement, la carte
      s’écarte de {{e.ce6}} ppb. À Chang'e-5, deux mesures publiées divergent
      (3,7 et 11,2 ppb) : nous ne l’évaluons donc pas encore. La fourchette a
      contenu les {{cov.calN}} sites d’alunissage et Chang'e-6, mais les
      cartes du titane ont été entraînées sur les mêmes sols, et neuf sites
      ne peuvent pas montrer à quelle fréquence une fourchette tient. Lisez-la
      comme un intervalle probable, pas comme une certitude. Au-delà de 70° de
      latitude, la carte n’affiche rien.
    sources: [M1, S23, S32, S46, S49]

  - id: where-best
    q: "Où sont les meilleurs endroits ?"
    a: >
      Les plaines de lave sombres riches en titane, en particulier la mer de la
      Tranquillité et l’océan des Tempêtes, sur la face visible. Notre modèle y
      situe la valeur centrale vers {{med.proc0}} à {{med.tranq0}} ppb ; un modèle
      publié plus ancien donne plus de 20 ppb. Le seul sol mesuré dans l’ouest de l’océan des Tempêtes, celui
      de Chang'e-5, a donné 3,7 ppb dans une étude et 11,2 ppb dans une autre.
      Notre carte suit le titane seul : le seul sol de la face cachée mesuré à
      ce jour (Chang'e-6) contient de l’hélium en proportion de son ilménite,
      et non du surplus de vent solaire que reçoit la face cachée, et celle-ci
      compte peu de plaines de ce type. Les pôles
      restent une question ouverte.
    sources: [M1, S5, S7, S32, S49, S46]

  - id: worth-mining
    q: "Son exploitation en vaut-elle la peine ?"
    a: >
      Personne ne le sait encore. L’hélium 3 se vend très cher parce qu’il est
      rare, et quelques acheteurs ont signé des contrats anticipés. Mais même
      dans les plaines les plus riches, il faudrait excaver environ
      {{dig.tranq}} tonnes pour un gramme, à notre teneur médiane. Une machine excavant 100 tonnes
      par heure de jour n’en produirait là qu’environ 3 kilogrammes par an.
      Rien ne montre encore que cela puisse être rentable.
    sources: [S22, E1, M1, S40]

  - id: price
    q: "Combien vaut-il ?"
    a: >
      Il n’existe pas de prix de marché public. Les estimations du secteur se situent entre environ 1 900 et 2 600 dollars américains le litre de gaz aux conditions normales de température et de pression ; 1 kilogramme correspond à environ 7 400 à 7 500 litres. Le département de l’Énergie des États-Unis, qui vend l’hélium 3, ne publie aucun prix au litre. En mai 2025, il a accepté d’acheter 3 litres à Interlune à peu près au prix du marché de l’époque, sans dire quel était ce prix. Interlune, une entreprise qui prévoit de l’extraire et de le vendre, avance un prix d’environ 20 millions de dollars le kilogramme, soit environ 2 700 dollars le litre ; ce chiffre est le sien. Ce sont des estimations et des déclarations d’entreprise, pas des données de marché.
    sources: [S16, S17]

  - id: power-earth
    q: "Pourrait-il alimenter la Terre ?"
    a: >
      Pas de sitôt, et peut-être jamais. Il faudrait un type de réacteur à
      fusion qui n’existe pas encore et qui devrait fonctionner à une
      température environ trois fois plus élevée que les meilleures expériences
      de fusion actuelles. Selon une revue scientifique, fournir seulement un
      dixième de l’électricité mondiale obligerait à excaver chaque année
      environ 500 kilomètres carrés du sol le plus riche.
    sources: [S1, E1]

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
      mais peu de pays l’ont rejoint. Une loi américaine de 2015 autorise ses
      citoyens à posséder ce qu’ils collectent, et 79 pays ont signé les
      accords Artemis, qui vont dans le même sens. D’autres ne sont pas
      d’accord.
    sources: [S18, S19, S20, S23b]

  - id: who
    q: "Qui cherche à l’obtenir ?"
    a: >
      La start-up Interlune a signé des contrats d’achat, dont 3 litres pour le département de l’Énergie des États-Unis d’ici avril 2029. Ses premières livraisons pourraient être de l’hélium 3 séparé d’hélium terrestre. Elle prévoit d’envoyer une caméra sur la Lune à bord de l’atterrisseur Griffin-1 (pas avant janvier 2027), puis un petit essai d’extraction en 2028. Magna Petra prévoit de mesurer l’hélium 3 avec un instrument de la NASA à bord d’un atterrisseur d’ispace, désormais la mission 4 ou une mission ultérieure (vers 2029). Des scientifiques chinois l’étudient dans le sol rapporté par Chang'e-5. Personne n’en a encore collecté sur la Lune.
    sources: [S21, S24b, S25b, S26b, S48]

  - id: harm
    q: "L’exploitation abîmerait-elle la Lune ?"
    a: >
      Elle retournerait de vastes étendues de sol superficiel, qui conservent
      aussi une archive de l’histoire du Soleil. La poussière soulevée par les
      machines et les atterrisseurs pourrait endommager d’autres missions et
      des lieux historiques comme les sites d’alunissage d’Apollo. La NASA a
      publié des recommandations pour se tenir à l’écart de ces sites, mais
      elles ne s’imposent à personne.
    sources: [S27b]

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

Les identifiants M1, E1, S1, S2, S3, S5, S9, S10, S22, S23, S25 et S48 figurent dans story.md ; S4, S6, S8, S12 à S14, S24 et S26 à S53 dans methodology.md. Sources supplémentaires pour cette page :

- **S7** Johnson, J. R., Swindle, T. D. et Lucey, P. G. (1999). *Geophysical Research Letters* 26(3), 385 à 388. https://doi.org/10.1029/1998GL900305 (valeurs les plus élevées dans les mers de la face cachée et les mers riches en titane de la face visible).
- **S16** Communiqué d’Interlune (2025-05-07). US Department of Energy buys helium-3 from Interlune. https://www.interlune.space/press-release/u-s-department-of-energy-buys-helium-3-from-u-s-space-resources-company-interlune-in-historic-agreement ; prix de 20 millions de dollars le kilogramme, une déclaration d’Interlune (son PDG Rob Meyerson, cité par CIM Magazine, 2025-09-25) : https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/. 20 millions ÷ 7 430 litres par kg font environ 2 700 dollars le litre.
- **S17** Estimations du prix en gros : de 1 900 à 2 600 dollars le litre (PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/ ; de 2 000 à 2 500 dollars le litre (Pulsar Helium, qui cite comme source le programme Isotopes du DOE américain, non daté, consulté le 2026-12-19), https://pulsarhelium.com/he-hub/about-he/ ; environ 2 500 dollars le litre (Edelgas Group, CIM Magazine, 2025-09-25), https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/ ; le programme Isotopes du DOE ne publie aucun prix au litre (consulté le 2026-12-20), https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 ; en mai 2025, le DOE a accepté d’acheter 3 litres à Interlune « at approximately today's commercial market price », prix non rendu public (Inside Outer Space, 2026-03-19), https://www.leonarddavid.com/?p=48064 . Litres de gaz aux conditions normales de température et de pression, environ 7 400 à 7 500 par kilogramme. Présentées comme « estimation ».
- **S18** Traité de l’espace (1967), article II. Bureau des affaires spatiales des Nations unies. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outerspacetreaty.html
- **S19** US Commercial Space Launch Competitiveness Act, Public Law 114-90 (2015), titre IV, 51 U.S.C. 51303. https://www.congress.gov/bill/114th-congress/house-bill/2262
- **S20** NASA, accords Artemis. https://www.nasa.gov/artemis-accords/ (79 signataires selon un communiqué de la NASA daté du 2026-12-13).
- **S21** Contrats d’Interlune : programme Isotopes du DOE, 3 litres d’ici avril 2029 (2025-05-07) ; Maybell Quantum, des milliers de litres par an de 2029 à 2035 (2025-05-07) ; Bluefors, jusqu’à 10 000 litres par an de 2028 à 2037 (2025-09-16). https://www.interlune.space/press-release/interlune-announces-maybell-quantum-as-first-commercial-customer-to-buy-helium-3
- **S22b** Congressional Research Service (2011). The helium-3 shortage: supply, demand, and options for Congress, R41419 (imagerie pulmonaire, détecteurs de neutrons). https://www.everycrsreport.com/files/20111006_R41419_7303f1d7c70786db47dd2aa18ba24f7a85e9c23d.html
- **S23b** Accord sur la Lune (1979). Bureau des affaires spatiales des Nations unies. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/moon-agreement.html (environ 17 parties ; les États-Unis, la Chine et la Russie n’en font pas partie).
- **S24b** Caméra multispectrale d’Interlune sur le rover FLIP d’Astrolab, à bord de Griffin-1 d’Astrobotic (2025-08-05) : https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; charge utile d’Interlune financée par la NASA sur un atterrisseur commercial en 2028 (2026-05-04) : https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1 est prévu au plus tôt en janvier 2027 (NASA et Voyager, fin 2026, via Wikipédia, consulté le 2026-12-19) : https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S25b** Magna Petra et ispace : le spectromètre de masse MSOLO de la NASA sur un micro-rover d’ispace, pour mesurer l’hélium 3 (2025-10-03), https://ispace-inc.com/wp-content/uploads/2025/10/20251003-MagnaPetra_ispace.pdf ; transféré de la mission 3 à la mission 4 ou ultérieure, prévue pour 2029 (conférence de résultats d’ispace, 2026-08-12), https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S26b** Académie chinoise des sciences (2026-07-24), couverture de presse. Hélium 3 piégé dans des bulles du sol de Chang'e-5 ; l’étude est S13 dans la méthodologie. https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S27b** NASA (2011). NASA’s recommendations to space-faring entities: how to protect and preserve the historic and scientific value of U.S. government lunar artifacts. https://www.nasa.gov/pdf/617743main_NASA-USG_LUNAR_HISTORIC_SITES_RevA-508.pdf

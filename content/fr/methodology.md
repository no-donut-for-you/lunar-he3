---
id: methodology
title: "Comment la carte est faite"
lang: fr
status: draft
updated: 2026-12-20
model: "{{model}}"
---

# Comment la carte est faite

## En bref

Personne n’a mesuré l’hélium 3 sur toute la Lune. Les valeurs de laboratoire de 9 sites d’alunissage Apollo et Luna, tous sur la face tournée vers la Terre, servent à caler la carte. Les sols de Chang'e-5 et de Chang'e-6 ont eux aussi été mesurés, mais leurs valeurs ne figurent pas encore dans notre ajustement. Partout ailleurs, nous estimons.

Notre modèle, {{model}}, lit l’hélium 3 à partir d’un seul indice : le titane, cartographié depuis l’orbite. Les sols riches en ilménite, le minéral titanifère, retiennent le mieux l’hélium. La version précédente, {{prevModel}}, ajoutait un second indice, la quantité de vent solaire que reçoit un lieu, ce qui donnait plus d’hélium à la face cachée qu’à la face visible. Les échantillons ne l’ont jamais confirmé, et le seul sol de la face cachée mesuré à ce jour (Chang'e-6) contient de l’hélium en proportion de son ilménite : cette version n’est donc plus conservée que comme alternative, et à l’intérieur de la fourchette.

De combien peut-elle se tromper ? Aux {{fitN}} sites d’alunissage, exclus à tour de rôle de l’ajustement, la carte s’écarte d’environ {{looB1}} ppb. À Chang'e-6, le seul nouveau site que nous pouvons évaluer, elle s’écarte de {{e.ce6}} ppb (environ {{s.ce6.ratio}} fois la valeur mesurée). À Chang'e-5, deux mesures publiées divergent (3,7 et 11,2 ppb) : nous ne l’évaluons donc pas tant qu’une troisième mesure n’aura pas tranché.

Ce que signifie la fourchette : dans ce même test honnête, {{cov.cal}} sites d’alunissage sur {{cov.calN}} sont tombés dans leur fourchette (environ {{cov.calPct}} %), et Chang'e-6 en est sorti. Lisez la fourchette comme environ 3 chances sur 4, pas comme une certitude. Le bas de la fourchette ne descend jamais sous {{floor}} ppb, une valeur que nous supposons. Au-delà de 70° de latitude, la carte n’affiche rien.

## Description technique

### 1. Ce qui est cartographié

| Grandeur | Symbole | Unité |
|---|---|---|
| Concentration en ³He dans le régolithe supérieur brassé | C | ppb en masse (ng/g) |
| Bornes basse et haute de la fourchette | C_low, C_high | ppb en masse |
| Code qualité (source du titane) | Q | 0, 1 (vide au-delà de 70°) |
| Version alternative A, avec fluence du vent solaire | C_A | ppb en masse |
| ³He par unité de surface sur 3 m de profondeur | I | g/m² (1 g/m² = 1 t/km²) |
| Inventaire sur une région | M = Σ I · A_cell | tonnes |

### 2. Modèle {{model}}

LHA-1 est parti de la structure de Fa et Jin (2007) [S5] et de Johnson et al. (1999) [S7] : le ³He croît linéairement avec le TiO₂ et varie avec la fluence de vent solaire que reçoit un lieu. Les coefficients d’origine de Fa et Jin ne sont pas librement accessibles ; LHA-1 ajuste donc ses propres coefficients sur des valeurs de sites ouvertes et publiées [S23], avec le TiO₂ que la carte elle-même lit à chaque site d’échantillonnage : les statistiques ci-dessous décrivent donc la carte telle qu’elle est publiée. Depuis la version 1.2, la carte centrale est l’ajustement sans terme de fluence (B) ; la version avec fluence (A) est conservée comme alternative déclarée et comme composante de la fourchette (section 13).

**Étape 1. Titane, T (% en masse).** Un mélange du TiO₂ LROC WAC [S26], moyenné à 16 pixels par degré, et du TiO₂ du spectromètre gamma de Lunar Prospector (Prettyman et al. 2006) [S28]. Sous 2 % en masse, le produit WAC ne donne qu’une valeur de remplissage (ses producteurs indiquent que les variations sous ce seuil de détection ne correspondent pas à l’abondance réelle) ; le mélange utilise donc le WAC seul à partir de 2,5 % en masse, Lunar Prospector seul à 1,5 % en masse ou moins, et une combinaison linéaire entre les deux, avec un poids de mélange légèrement lissé pour qu’aucune couture n’apparaisse. Entre 68° et 70° de latitude, il bascule progressivement vers Lunar Prospector. Plancher : 0,3 % en masse. Chaque cellule conserve un code qualité : 0 = surtout WAC, 1 = surtout Lunar Prospector (WAC proche ou sous son seuil de détection). Au-delà de 70° de latitude, toutes les couches d’hélium 3, code qualité compris, sont vides.

**Étape 2. Fluence normalisée du vent solaire, Fn (de 0 à 1), utilisée par la seule alternative A.** Soit λ la latitude et p la distance angulaire en longitude au méridien subterrestre (de 0 à π, en radians). D’après Fa et Jin (2007), dans la formulation explicite de Shukla et al. (2020, éq. 4) [S5, S24], la part du flux pondéré par l’angle solaire d’une lunaison qui n’est pas perdue dans la queue magnétique vaut g(p)/2 :

```
g(p) = 2 + sin(p - fπ) - sin(p + fπ)    if p <= π(0.5 - f)
g(p) = 1 + sin(p - fπ)                  if π(0.5 - f) < p <= π(0.5 + f)
g(p) = 2                                if p > π(0.5 + f)
Fn   = cos(λ) · (2 - s · (2 - g(p))) / 2
```

- f = 4,5 / 29,53 = 0,152 : la Lune passe environ 4,5 jours de chaque lunaison dans la queue magnétique terrestre, autour de la pleine lune (Hapgood 2007) [S44]. Les durées de traversée publiées vont d’environ 4 à 6 jours (la NASA en donne environ six [S8]) ; 4,5 jours est la valeur de Hapgood, et Shukla et al. (2020) testent f de 0,14 à 0,27 [S24].
- s = 0,77 : la part du flux que la queue bloque pendant que la Lune s’y trouve (notre propre calcul, pas un chiffre de Hapgood). Dans la queue, la Lune rencontre encore le feuillet de plasma pendant environ 25 des quelque 108 heures (Hapgood 2007 donne de 10 à 40 heures par mois) [S44].
- Les jours retirés sont ceux où le Soleil est haut au-dessus du centre de la face visible : ils pèsent lourd dans un total pondéré par l’angle solaire. On obtient Fn = 0,65 au centre de la face visible et 1,00 à l’équateur de la face cachée.

Les échantillons ne permettent pas de contraindre cette protection. Un nouvel ajustement de A avec s de 0 (aucune protection) à 1 (protection totale) donne des erreurs leave-one-out de 2,68 à 3,67 ppb, la meilleure étant obtenue sans aucune protection, et B, sans terme de fluence, fait mieux encore ({{looB}} ppb). C’est pourquoi {{model}} utilise B comme carte centrale. A garde s = 0,77, parce que la physique de la queue magnétique impose une certaine protection. Le sol de Chang'e-6 est un deuxième indice contre ce surplus de fluence sur la face cachée : Zhang et al. (2026) y trouvent environ 2,5 fois moins d’hélium que dans le sol de Chang'e-5 mesuré par le même laboratoire, en accord avec son ilménite (environ 2,8 fois moins), et non avec le surplus de vent solaire que le modèle attribue à la face cachée (section 12) [S46, S49].

**Étape 3. Concentration (valeur centrale, calage B).**

```
C = {{fx.B0}} + {{fx.B1}} · T
```

B n’a aucun terme de latitude ni de fluence. Il suppose que la rétention de l’hélium 3 ne diminue pas avec la latitude entre 26° (Apollo 15, le site d’échantillonnage le plus haut) et 70°. Aucun échantillon ne le vérifie ; l’alternative A décroît avec cos(latitude), et entre 60° et 70°, B donne environ le double de A (section 8).

**Étape 4. Deux versions alternatives, utilisées pour la fourchette.**

| Version | Formule | Base |
|---|---|---|
| B, {{model}} (centrale) | {{fx.B0}} + {{fx.B1}}·T | Ajustée sur {{fitN}} valeurs de sites avec le TiO₂ de la carte [S23] |
| A, avec fluence (centrale de {{prevModel}}) | ({{fx.A0}} + {{fx.A1}}·T) · Fn / {{fx.fRef}} | Mêmes {{fitN}} sites ; {{fx.fRef}} est la valeur moyenne de Fn aux six sites Apollo. Publiée comme couche à part, he3_alt_a |
| C, Ding et al. 2023 | 1,379 + 1,072·T | Ajustement publié sur les sols d’Apollo 12, 14, 15, 16 et 17, R² = 0,81 [S25] |

**Étape 5. Fourchette.** Dans chaque cellule :

```
w      = {{w}} ppb + 1 ppb × L   (L = part de Lunar Prospector dans le mélange de TiO₂, de 0 à 1)
C_low  = min(A, max({{floor}}, min(A, B, C) - w))
C_high = max(A, B, C) + w
```

{{w}} ppb est la plus grande des deux erreurs quadratiques moyennes en validation croisée par exclusion d’un site (leave-one-out) aux {{fitN}} sites (A {{looA}} ppb, B {{looB}} ppb, section 5), pour que la fourchette ne rétrécisse pas du seul fait du changement de version centrale. Le ppb supplémentaire, entier là où seul Lunar Prospector est utilisé, reflète la résolution grossière (environ 60 km) du titane de Lunar Prospector. Le bas de la fourchette contient toujours A.

**Le plancher de {{floor}} ppb est une hypothèse.** Sans lui, le bas de la fourchette atteindrait 0 ppb sur la plupart des hautes terres, une valeur qu’aucun sol lunaire n’a montrée. {{floor}} ppb est la plus basse valeur de site du jeu de calage (Apollo 16, 1,4 ppb) multipliée par le plus faible rapport entre une analyse de sol brut isolée et la moyenne de son site que nous ayons trouvé (Chang'e-5, 2,53 contre 3,74 ppb, Li et al. 2023) [S23, S32]. Ce n’est pas une mesure. Le bas de la fourchette est au plancher sur {{floorArea}} % de la surface cartographiée, et le plancher représente {{floorShare}} % du total bas (section 4). Prendre plutôt la moyenne des deux études de Chang'e-5 donnerait {{floorAlt}} ppb, et le total bas passerait de {{t.low}} à {{t.lowFloorAlt}} t. Chang'e-6, l’un des sites de test, fait aussi partie des rapports comparés.

**Étape 6. Maturité.** Fa et Jin (2007) et Johnson et al. (1999) intègrent la maturité du sol. Faute de coefficient publié à notre disposition, {{model}} laisse la maturité de côté. La carte de maturité optique (OMAT) est affichée comme couche distincte, pour le contexte uniquement.

**Étape 7. Signalements.**
- Les valeurs supérieures à 18 ppb sont signalées comme extrapolations. La valeur la plus élevée que nous ayons trouvée sur un sol brut est de 17,9 ppb (une analyse du sol 10084 d’Apollo 11) [S22]. Les valeurs ne sont pas écrêtées. Seuls quelques petits points dépassent 18 ppb (environ {{over.share}} % de la surface cartographiée). Le plus élevé atteint environ {{over.max}} ppb, vers {{over.lat}}, {{over.lon}}. Les valeurs de titane WAC supérieures à 15 % en masse au-delà de 60° de latitude sont écartées comme artefacts, car les producteurs de la carte du titane mettent en garde contre les anomalies aux hautes latitudes.
- Au-delà de 70° de latitude, toutes les couches d’hélium 3 sont vides : dans les grilles, les GeoTIFF, les tuiles de la carte et les téléchargements. Il n’y a là aucun échantillon, la carte WAC du titane s’arrête à 70°, et personne ne sait si le sol polaire très froid retient davantage d’hélium (section 8). Les totaux portent sur la Lune en deçà de 70°.

### 3. Données d’entrée

La grille d’analyse est au pas de 0,25° (1 440 × 720 cellules), en projection cylindrique simple, sur la sphère lunaire de l’UAI de rayon 1 737,4 km, longitudes positives vers l’est de -180° à 180°. Une cellule mesure environ 7,6 km de côté à l’équateur. Les cartes affichées utilisent le même modèle à 16 pixels par degré (environ 1,9 km).

| Donnée | Jeu de données | Résolution native et couverture | Crédit |
|---|---|---|---|
| TiO₂ en % en masse (seul à partir de 2,5 %, mélangé entre 1,5 et 2,5 %) | TiO₂ LROC WAC (Sato et al. 2017) [S26]. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/ | 400 m, de 70° S à 70° N. Les valeurs supérieures à 15 % en masse sont signalées comme peu fiables par les producteurs | NASA/GSFC/Arizona State University |
| TiO₂ en % en masse (seul à 1,5 % ou moins, mélangé entre 1,5 et 2,5 %) | TiO₂ du spectromètre gamma de Lunar Prospector (Prettyman et al. 2006) [S28]. https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html | 2° (environ 60 km), globale | NASA/LANL, équipe GRS de Lunar Prospector |
| FeO et maturité (couches de contexte) | FeO et maturité optique du Multiband Imager de Kaguya (Lemelin et al.) [S27]. https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/ | 0,25°, de 50° S à 50° N | JAXA/SELENE ; hébergé par USGS Astrogeology |
| Fond de carte | Mosaïque globale LROC WAC, 64 pixels par degré [S30] | environ 474 m, globale | NASA/GSFC/Arizona State University |
| Altitude, pente | Enregistrement de données maillées LOLA LDEM_64 [S29] | environ 474 m, globale | NASA/GSFC, équipe scientifique LOLA |
| Ensoleillement, ombre permanente | Cartes LOLA de l’éclairement moyen et des régions d’ombre permanente (Mazarico et al. 2011) [S31]. https://imbrium.mit.edu/EXTRAS/ILLUMINATION/ | source à 240 m, moyennée à environ 950 m, au-delà de 65° de latitude | NASA/GSFC |
| Température | Maximum et minimum bolométriques de Diviner (Williams et al. 2017) [S45] | 0,5°, globale | NASA/GSFC/UCLA |
| Valeurs de calage | Valeurs de ³He des sites (section 5) | ponctuelle | voir la section 5 |

**Produit détaillé de la face visible (he3_fine).** Une seconde carte de l’hélium-3 utilise le même modèle ({{model}}, mêmes coefficients, sans nouvel ajustement) avec le titane WAC à son propre pixel d’environ 400 m (1/76°), au lieu de le moyenner à 0,25°. Elle couvre de 60° S à 60° N et de 90° O à 90° E, les mers de la face visible où regardent les entreprises lunaires. Le cadre n’a pas de masque des mers, donc les terres hautes qu’il contient sont aussi calculées. L’atlas l’affiche quand vous zoomez dans cette zone. Les rapports et la sélection de sites prennent toujours leurs chiffres dans la grille à 0,25°. Remoyennée sur des cellules de 0,25°, elle concorde avec la grille publiée à 0,25 ppb près dans 99,99 % des cellules. Elle se télécharge à part depuis la page des données (he3_fine et les couches de sa fourchette), hors du zip en raison de sa taille. Ses limites :

- L’incertitude n’est pas plus petite. La fourchette reste celle de {{model}} ({{w}} ppb plus l’écart entre les versions A, B et C, avec le plancher de {{floor}} ppb), ajustée sur {{fitN}} sites. Un pixel de 400 m n’a pas une erreur de 400 m.
- L’ajustement a utilisé le titane moyenné sur des cellules de 0,25°. L’appliquer à des pixels de 400 m suppose que l’hélium-3 suit le titane de la même façon aux deux échelles ; rien ne le vérifie encore.
- Sous 2 % en masse, le titane WAC est une valeur provisoire de 1 % fixée par les producteurs. Là où WAC domine le mélange, ces pixels valent donc 1 %.
- Il n’y a pas de terme de maturité, donc les cratères frais, qui retiennent moins d’hélium, ne sont pas pénalisés. À 400 m, cela compte plus qu’à 7,6 km.
- Les valeurs au-dessus de 18 ppb sont une extrapolation, comme sur la carte principale. Un pixel isolé très clair est plus probablement une erreur de la carte du titane qu’un sol riche.
- Les vérifications à Chang'e-5 et Chang'e-6 restent valables telles quelles (à Chang'e-6, la carte indique environ {{s.ce6.ratio}} fois la valeur mesurée).

### 4. De la concentration à l’inventaire

Les carottes forées par Apollo montrent des gaz implantés à des niveaux à peu près constants sur les 2 à 3 premiers mètres, car de petits impacts brassent sans cesse le sol [S1, S2]. Tous les projets d’exploitation publiés travaillent aussi sur 3 m [S22, S34]. Pour l’inventaire, l’atlas utilise :

```
I [g/m²] = C [ppb] × 1e-9 × ρ × d
ρ = 1,660 kg/m³ (Carrier et al. 1991, via Crawford 2015) [S33, S1]
d = 3 m
```

On obtient environ 5 mg/m² par ppb (5 kg par km² et par ppb). À la médiane de la mer de la Tranquillité ({{med.tranq}} ppb), cela fait environ {{kg.tranq}} kg par km² ; à 20 ppb, les estimations de modèle publiées les plus élevées [S1, S5], environ 100 kg par km².

**Résultats ({{model}}, 3 premiers mètres).**

| Zone | ³He médian (ppb) | Sol mesuré dans la zone (ppb) |
|---|---|---|
| Mer de la Tranquillité | {{med.tranq}} | Apollo 11 : 15,1 [S23] |
| Ouest de l’océan des Tempêtes | {{med.proc}} | Chang'e-5 : 3,7 et 11,2, deux études [S32, S49] |
| Hautes terres de la face cachée | {{med.far}} | aucun |

Total sur 3 m pour la Lune en deçà de 70° de latitude, somme des couches basse, centrale et haute : environ {{t.low}} t en bas de fourchette, {{t.central}} t en valeur centrale et {{t.high}} t en haut de fourchette. L’alternative A donne environ {{t.altA}} t. À titre de comparaison, Fa et Jin (2007) donnent environ 650 000 t pour toute la Lune [S5]. Au-delà de 70°, la carte n’a pas d’estimation et ne donne donc pas de total.

- Environ {{highland}} % du total central se trouve dans des cellules pauvres en titane (qualité 1, surtout des hautes terres). La valeur y repose surtout sur l’ordonnée à l’origine d’un ajustement sur {{fitN}} sites. Faire varier cette ordonnée sur sa plage en validation par exclusion d’un site donne de {{t.icptLow}} à {{t.icptHigh}} t.
- Le total bas dépend du plancher de {{floor}} ppb (section 2, étape 5) : il en représente {{floorShare}} %. Sans plancher, le total bas serait d’environ {{t.lowNoFloor}} t ; avec l’alternative de {{floorAlt}} ppb, d’environ {{t.lowFloorAlt}} t.

Choix qui modifient le total :
- Une masse volumique variant avec la profondeur (profil de Carrier) donne 5 440 kg par m² de colonne sur 3 m au lieu de 4 980, soit environ 9 % de plus [S33].
- Le régolithe complet est plus épais que 3 m : environ 4 à 8 m sur les mers (de 4,4 à 8,1 m) et environ 10 m dans les hautes terres [S23], ou environ 4 m et 6 m selon une carte de 2026 fondée sur les cratères [S39]. Compter toute l’épaisseur augmenterait les totaux, surtout dans les hautes terres.

C’est pourquoi les totaux mondiaux publiés varient d’un facteur quatre environ (section 7). L’atlas ne donne que des totaux sur 3 m, et le précise.

### 5. Calage et validation

**Données.** Pour chaque site Apollo et Luna, nous utilisons la valeur de ³He de sol brut « la plus représentative » compilée par Slyuta et al. (2007) [S23]. Slyuta et al. les présentent comme des valeurs de ³He fortement lié (implanté) ; il s’agit de leur sélection parmi des études de laboratoire antérieures, pas de nouvelles mesures. Le titane est la moyenne que lit la carte sur les 3 × 3 cellules fines (0,0625°, environ 6 km de côté au total) autour de chaque site d’alunissage, et les valeurs de la carte dans ce tableau et à la section 12 sont le modèle en ce point. Une cellule de 0,25° du fichier he3.tif téléchargeable couvre une zone plus large et peut s’en écarter d’environ 1 ppb au plus (Apollo 11 : {{a11.cell}} ppb dans sa cellule, {{s.a11.c}} ici). Les médianes par zone de la section 4 (mer de la Tranquillité {{med.tranq}} ppb) sont une troisième mesure, plus large encore.

**La carte face aux {{fitN}} sites ({{model}}, telle que publiée, ajustée sur les {{fitN}}).**

| Site | ³He mesuré (ppb) | Carte, valeur centrale (ppb) | Carte, fourchette (ppb) | TiO₂ de la carte (% en masse) | Dans la fourchette ? |
|---|---|---|---|---|---|
| Apollo 11 | 15,1 | {{s.a11.c}} | de {{s.a11.lo}} à {{s.a11.hi}} | {{s.a11.ti}} | oui, tout en haut |
| Apollo 12 | 7,1 | {{s.a12.c}} | de {{s.a12.lo}} à {{s.a12.hi}} | {{s.a12.ti}} | oui |
| Apollo 14 | 5,7 | {{s.a14.c}} | de {{s.a14.lo}} à {{s.a14.hi}} | {{s.a14.ti}} | oui |
| Apollo 15 | 4,4 | {{s.a15.c}} | de {{s.a15.lo}} à {{s.a15.hi}} | {{s.a15.ti}} | oui |
| Apollo 16 | 1,4 | {{s.a16.c}} | de {{s.a16.lo}} à {{s.a16.hi}} | {{s.a16.ti}} | oui |
| Apollo 17 | 8,0 | {{s.a17.c}} | de {{s.a17.lo}} à {{s.a17.hi}} | {{s.a17.ti}} | oui |
| Luna 16 | 7,9 | {{s.l16.c}} | de {{s.l16.lo}} à {{s.l16.hi}} | {{s.l16.ti}} | oui |
| Luna 20 | 3,1 | {{s.l20.c}} | de {{s.l20.lo}} à {{s.l20.hi}} | {{s.l20.ti}} | oui |
| Luna 24 | 3,4 | {{s.l24.c}} | de {{s.l24.lo}} à {{s.l24.hi}} | {{s.l24.ti}} | oui |

Dedans par construction : la fourchette est bâtie sur ces mêmes sites. Le test honnête est le test leave-one-out ci-dessous.

Apollo 11 : les 15,1 ppb de Slyuta dépassent la moyenne de 11 analyses du sol brut 10084 (11,8 ppb, de 9,2 à 17,9) [S22]. Face à 11,8, la carte serait plus proche.

**Statistiques d’ajustement (9 sites, TiO₂ de la carte).**

| Version | R² | RMSE | RMSE leave-one-out |
|---|---|---|---|
| B, {{model}} (centrale) | {{r2B}} | {{rmseB}} ppb | {{looB}} ppb |
| A, avec fluence (alternative) | {{r2A}} | {{rmseA}} ppb | {{looA}} ppb |
| C, Ding 2023 (non ajustée ici) | 0,65 | 2,26 ppb | |

**Test leave-one-out de la fourchette publiée.** Chaque site d’alunissage est prédit par un ajustement sur les huit autres, les coefficients et la largeur étant eux aussi réajustés ; Chang'e-5 et Chang'e-6 ne sont jamais ajustés. {{cov.cal}} sites d’alunissage sur {{cov.calN}} tombent dans leur fourchette. Parmi les sites indépendants, Chang'e-6 tombe hors de la fourchette et Chang'e-5 n’est pas évalué (section 12). Cette couverture, environ {{cov.calPct}} %, est ce que signifie la fourchette : ce n’est pas un intervalle à 90 %.

**Le critère de publication.** La règle écrite avant le calcul portait sur le score d’intervalle moyen (Gneiting et Raftery 2007, largeur plus 20 fois chaque écart hors fourchette, plus bas vaut mieux) sur 11 tests, avec Chang'e-5 pris comme l’intervalle de ses deux valeurs (de 3,7 à 11,2 ppb). C’était le décompte propre à ce critère, conservé ici tel qu’il a été calculé : {{score}} contre {{p.score}} pour {{prevModel}} ({{score12}} contre {{p.score12}} en comptant séparément les deux valeurs de Chang'e-5). {{model}} ne remplacerait {{prevModel}} que s’il n’obtenait pas un moins bon score et gardait les {{fitN}} sites dans sa fourchette publiée.

**Ce que cela signifie, simplement.**
- Exclus à tour de rôle de l’ajustement, les {{fitN}} sites d’alunissage donnent un écart d’environ {{looB1}} ppb. Chang'e-6, le seul nouveau site que nous pouvons évaluer, donne un écart de {{e.ce6}} ppb. La fourchette est élargie de {{w}} ppb, la plus grande erreur leave-one-out des deux versions ajustées.
- Aux {{fitN}} sites, la carte s’écarte en moyenne d’environ {{rmseB}} ppb. Elle est trop basse à Apollo 11 (la valeur mesurée tombe dans la fourchette affichée, tout en haut) et trop haute à Luna 24 (environ {{s.l24.ratio}} fois la valeur mesurée).
- À Chang'e-6, site indépendant, la carte indique environ {{s.ce6.ratio}} fois la valeur mesurée. Chang'e-5 n’est pas évalué : ses deux mesures publiées divergent (section 12).
- L’ajustement repose sur {{fitN}} points. Neuf points ne suffisent pas à fixer un modèle comportant autant de choix.
- Sur ces sites, le modèle avec terme de fluence (A) s’ajuste moins bien que le titane seul (B). Depuis {{model}}, la carte centrale est B ; A reste dans la fourchette et comme couche à part, parce que la physique de la queue magnétique indique toujours qu’une certaine protection doit exister.
- Les 9 sites sont tous sur la face visible, à des latitudes basses ou moyennes, et surtout sur des mers. Rien ne cale la face cachée ni les pôles.
- La carte compare une moyenne sur une cellule de 7,6 km avec quelques grammes prélevés en un point.
- Les valeurs de sol brut masquent de forts effets de granulométrie. L’essentiel de l’hélium se trouve dans les grains de moins de 100 µm. Dans un sol d’Apollo 17, le ³He passe de 8,8 ppb dans la fraction la plus fine à 1,0 ppb dans les grains grossiers [S24].
- Les échantillons ont pu perdre de l’hélium lors de la collecte et du stockage, peut-être jusqu’à 40 % [S1]. Toutes les valeurs, et le calage, seraient alors trop basses.

**Hors de l’ajustement.** Les sols de Chang'e-5 (océan des Tempêtes, 2020) et de Chang'e-6 (face cachée, 2024) ne font pas partie de l’ajustement et servent de vérification indépendante (section 12) [S32, S46, S49]. Ils sont toutefois intervenus dans un choix : le plancher de la fourchette (section 2, étape 5) vient d’un rapport entre analyses individuelles, dont la plus basse provient de Chang'e-5, et Chang'e-6 faisait partie des rapports comparés. Les ajouter à l’ajustement donnerait une nouvelle version du modèle.

### 6. Résolution

- Grille d’analyse : 0,25° (environ 7,6 km à l’équateur).
- Cartes affichées : 16 pixels par degré (environ 1,9 km), avec la même formule.
- Le détail réel est plus grossier que les pixels : là où le titane vient de Lunar Prospector (qualité 1), il est d’environ 60 km, et un modèle ajusté sur 9 sites ne peut pas résoudre les variations locales. Lisez la carte à l’échelle d’une plaine de lave, pas d’un cratère.

### 7. Incertitude

- La fourchette affichée est l’écart entre les versions A, B et C dans chaque cellule, élargi de {{w}} ppb de chaque côté, plus jusqu’à 1 ppb là où le titane vient de Lunar Prospector, avec un plancher de {{floor}} ppb (section 2, étape 5). C’est un écart entre modèles, pas un intervalle de confiance au sens statistique.
- **Quelle probabilité elle porte.** En excluant chaque site d’alunissage de l’ajustement à tour de rôle, {{cov.cal}} sur {{cov.calN}} sont tombés dans la fourchette (environ {{cov.calPct}} %), et Chang'e-6, le seul nouveau site que nous pouvons évaluer, en est sorti. Lisez donc la fourchette comme environ 3 chances sur 4 que la valeur du sol s’y trouve : ni 90 %, ni une certitude. Neuf sites et un seul nouveau site, c’est trop peu pour le dire plus précisément.
- La fourchette est élargie par l’erreur de validation (leave-one-out) des {{fitN}} sites de calage ; que la fourchette publiée les couvre sur les données mêmes de l’ajustement est donc attendu et ne constitue pas un test. À Chang'e-6, la valeur mesurée est sous la fourchette. Chang'e-5 n’est pas évalué (section 12).
- Le bas de la fourchette s’appuie sur le plancher de {{floor}} ppb, une hypothèse (section 2, étape 5).
- Elle n’inclut pas les erreurs des cartes du titane, l’hypothèse de latitude de B (section 2, étape 3), ni les pertes possibles lors de la manipulation des échantillons (de 0 % à +40 %). À titre d’appréciation grossière, et non d’intervalle calculé, les valeurs des mers peuvent être fausses de moitié environ, et celles des hautes terres d’un facteur deux ou plus.
- Les totaux mondiaux publiés varient d’un facteur quatre environ, surtout en raison des choix de profondeur et de densité : environ 650 000 à 660 000 t (Fa et Jin 2007 et 2010) [S5, S6], environ 1 million de t (Wittenberg et al. 1986) [S4], et environ 2,5 millions de t (Slyuta et al. 2007, dont 87 % dans l’épais sol des hautes terres, avec un régolithe de 4,4 à 10,1 m à 1 900 à 2 000 kg/m³) [S23]. Nos {{t.central}} t en valeur centrale ({{t.low}} t en bas, {{t.high}} t en haut de fourchette) ne comptent que les 3 premiers mètres en deçà de 70° de latitude et ne sont pas directement comparables aux totaux pour toute la Lune et sur toute l’épaisseur.

### 8. Limites

1. **Les pôles sont inconnus.** Certains auteurs avancent que le sol polaire très froid pourrait retenir deux fois plus d’hélium, voire davantage (jusqu’à environ 44 ppb selon une estimation théorique, faiblement lié et sans référence) [S23] ; Crawford (2015) écrit que ce point « is not currently known » (n’est pas connu à ce jour) [S1]. Nous avons cherché dans la littérature de 2015 à 2026 une valeur mesurée de l’hélium retenu dans un sol froid ou à l’ombre, et n’en avons trouvé aucune utilisable comme borne. Toutes les couches d’hélium 3 sont donc vides au-delà de 70°. Une couche polaire demande une mesure de l’hélium dans un sol polaire ou froid, par un atterrisseur qui chauffe le sol ou sur des échantillons polaires rapportés.
2. **La latitude n’est pas testée.** Les {{fitN}} sites de calage se trouvent tous à moins de 27° de l’équateur. La version B suppose que la rétention de l’hélium 3 ne change pas avec la latitude jusqu’à 70° ; la version A suppose qu’elle diminue avec l’angle du vent solaire. Entre 60° et 70°, les deux diffèrent d’un facteur deux environ, et toutes deux sont dans la fourchette.
3. **Les meilleurs endroits n’ont pas été échantillonnés.** Les valeurs centrales les plus élevées se trouvent là où il n’y a aucun échantillon.
4. **Le titane sert d’indicateur de l’ilménite.** Un sol vitreux riche en titane retient mal l’hélium : le verre orange d’Apollo 17 contient 8,6 % en masse de TiO₂, mais seulement 1,1 ppb dans sa fraction la plus fine [S24]. Les travaux sur Chang'e-5 ont montré de l’hélium retenu dans des bulles, dans les bordures vitreuses des grains d’ilménite [S13].
5. **Le titane des hautes terres est grossier.** Sous 2 % en masse, le titane vient de Lunar Prospector à environ 60 km : les valeurs des hautes terres sont des moyennes lissées.
6. **Pas de terme de maturité.** Les éjectas frais des cratères contiennent probablement moins d’hélium que ne l’indique la carte.
7. **Une concentration n’est pas une réserve.** La carte montre ce qui pourrait se trouver dans le sol, pas ce qui pourrait être récupéré ou vendu. Les outils de scénario (sections 9 et 10) sont des scénarios fondés sur des hypothèses.
8. **L’image est figée.** Le modèle ne simule pas la perte d’hélium au cours du temps.

### 9. Score de prospection

Le score de prospection classe les lieux selon des hypothèses explicites, de 0 à 100. Ce n’est pas une estimation de ressources : une ressource minérale classée exige un échantillonnage sur le terrain. Toutes les pondérations sont modifiables, et le lien les encode pour qu’une carte partagée puisse être reproduite.

**Non validé.** Le score classe les lieux selon les hypothèses du modèle. Aucune mesure n’a testé ce classement, et à Chang'e-6 la carte indique environ {{s.ce6.ratio}} fois le ³He mesuré (section 12). Les cellules d’analyse de 0,25° (environ 7,6 km) ne servent qu’à la reconnaissance.

**Critères éliminatoires.** Un lieu ne reçoit pas de score si l’une de ces conditions est remplie (quand la couche est disponible) : moins de 20 % du cercle est praticable (pente d’au plus 10° ; à défaut de cette part, pente moyenne supérieure à 15°), roches couvrant plus de 5 % de la surface, régolithe de moins de 1 m (ce critère ne s’applique jamais : l’épaisseur modélisée est d’au moins 2,5 m partout). Il n’y a pas non plus de score là où le ³He n’est pas estimé (au-delà de 70° de latitude) : les autres facteurs ne peuvent pas remplacer la teneur.

**Facteurs.** Chaque facteur devient un nombre de 0 à 1 par une rampe linéaire bornée, `s = clamp((x - x0) / (x1 - x0), 0, 1)`.

| Facteur | Donnée | Score 0 à | Score 1 à | Pondération par défaut | Pourquoi |
|---|---|---|---|---|---|
| Teneur | ³He central {{model}} (ppb) | 3 ppb | 18 ppb | 35 | La production croît avec la teneur ; 18 ppb est le sol brut mesuré le plus riche, et les valeurs au-delà sont des extrapolations |
| Profondeur exploitable | min(épaisseur du régolithe, 3 m), couche de régolithe modélisée (Rajšić et al. 2026) [S39] | 1 m | 3 m | 0 | Les projets excavent sur 3 m [S22, S34]. L’épaisseur modélisée est d’au moins 2,5 m partout : le facteur vaudrait 0,75 à 1 en tout lieu et ne distingue pas les lieux, d’où un poids de 0 |
| Terrain | le plus bas du score de terrain praticable (part du cercle dont la pente est d’au plus 10°, à partir des pixels LOLA de 237 m : 30 % donne 0, 90 % donne 1) et du score de roches (couverture rocheuse Diviner : 0,5 % ou moins donne 1, 2 % ou plus donne 0) [S29, S54] | | | 30 | Un lieu riche mais accidenté n’est pas une cible ; retenir le score le plus bas évite qu’un lieu plat mais rocheux obtienne une bonne note. Une moyenne de cellule au-dessus de 2 % de roches signale des éjectas récents quelque part dans la cellule |
| Mesures au sol à proximité | qualité de la donnée ³He (titane de la caméra 1, Lunar Prospector 0,5) × distance au site le plus proche où le ³He a été mesuré (1 à moins de 100 km, puis jusqu’à 0,3 à 1 500 km et au-delà) | | | 10 | Les lieux éloignés de tout sol mesuré, ou au titane grossier, sont décotés ; ce facteur n’augmente pas avec la teneur |
| Contact avec la Terre | longitude par rapport au point subterrestre : moins de 80° donne 1, de 80° à 100° donne 0,5, au-delà donne 0 | | | 10 | Une liaison radio directe avec la Terre évite un satellite relais |
| Ensoleillement | ensoleillement moyen, utilisé seulement au-delà de 60° de latitude | 40 % | 90 % | 5 | Près de l’équateur, l’ensoleillement est d’environ 50 % partout et ne départage pas les lieux |

**Données.** Depuis le 2026-12-20, Terrain utilise deux couches mesurées depuis l’orbite : la part des pixels LOLA de 237 m dont la pente est d’au plus 10°, et la couverture rocheuse Diviner (roches d’environ 1 m et plus) [S54]. Ce sont des moyennes sur des cellules de 0,25° (environ 7,6 km), et une base de pente de 474 m masque les blocs et les petits cratères : le terrain réel est plus accidenté. Là où la part praticable manque, Terrain utilise les cellules de pente moyenne. L’ensoleillement ne compte qu’au-delà de 60° de latitude (par construction, voir le tableau).

Hors des pôles, les poids du préréglage Équilibré se réduisent donc à Teneur 35, Terrain 30, Mesures au sol à proximité 10 et Contact avec la Terre 10, ramenés à 41 %, 35 %, 12 % et 12 %.

**Combinaison.** `Score = 100 × Σ(wᵢ · sᵢ) / Σwᵢ`, sur les facteurs dont la couche existe en ce lieu. Si une couche manque, le facteur correspondant est écarté, les pondérations sont recalculées, et la fiche du site indique le facteur manquant.

**Préréglages.**

| Préréglage | Teneur | Profondeur | Terrain | Mesures au sol à proximité | Contact avec la Terre | Ensoleillement |
|---|---|---|---|---|---|---|
| Équilibré (par défaut) | 35 | 0 | 30 | 10 | 10 | 5 |
| Teneur seule | 100 | 0 | 0 | 0 | 0 | 0 |
| Alunissage sûr | 25 | 0 | 50 | 10 | 10 | 0 |
| Récolteur équatorial | 40 | 0 | 35 | 0 | 15 | 0 |

Le modèle suivi est la méthode multicritère utilisée pour classer les régions d’alunissage d’Artemis III (Peña-Asensio et al. 2025) [S37]. Nous n’avons trouvé aucune méthode publiée qui combine la teneur en ³He et des facteurs d’ingénierie.

### 10. Scénario d’exploitation

Le calculateur répond à la question : « que produirait ici une machine, selon ces hypothèses ? ». C’est un scénario, pas une réserve, et jamais une prévision.

**Valeurs par défaut.**

| Donnée | Valeur par défaut | Source |
|---|---|---|
| Teneur C | valeur centrale LHA-1 au site | section 2 |
| Profondeur d’excavation d | 3 m | engins miniers Mark II et III du Wisconsin [S34, S35] |
| Masse volumique apparente ρ | 1,66 t/m³ | [S33] ; correspond à la tranchée du Mark II (1 258 t/h ÷ (11 m × 3 m × 23 m/h)) [S34] |
| Débit d’excavation R | 100 t/h | objectif de conception de l’excavatrice d’Interlune, non démontré [S40] |
| Heures par an H | 3 942 h (de jour seulement, chaleur solaire) | [S22, S35] |
| Tamisage des fines | activé : conserve 45 % de la masse et 90 % du ³He | [S22, S34] |
| Température de chauffe | 700 °C | [S22, S34] |
| Fraction libérée | selon la courbe ci-dessous ; 0,85 à 700 °C | [S22, S43] |
| Captage et séparation isotopique | 0,90 | hypothèse, choisie pour que la chaîne reproduise la production du Mark II |
| Récupération de chaleur | 85 % | [S22, S34] |
| Capacité thermique | 0,78 kJ/(kg·K) | déduite du réchauffeur du Wisconsin (82 MW pour 157 kg/s chauffés de 670 K) [S22] |
| Électricité | 0,28 kWh par tonne excavée | déduite du Mark III (350 kW pour 1 258 t/h) [S35] |
| Litres par kg | 7 430 L/kg | masse molaire 3,016 g/mol, 22,414 L/mol |

**Courbe de libération** (³He libéré cumulé, segments droits entre les points) : 0 à 20 °C, 0,50 à 500 °C, 0,70 à 600 °C (interpolé, non mesuré), 0,85 à 700 °C, 0,95 à 800 °C, 0,96 à 900 °C. Points mesurés : environ 50 % à 500 °C et environ 95 % à 800 °C pour le sol 10084 d’Apollo 11 (Pepin et al. 1970) [S42], et de 80 % à 90 % à 700 °C (Gibson 1971) [S43].

**Formules.**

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

Sous-produits k (kg libérés par kg de ³He, pour un sol d’Apollo 11 chauffé à 700 °C, à titre indicatif) [S22] : hydrogène 6 100 ; hélium 4 3 100 ; eau 3 300 ; monoxyde de carbone 1 900 ; dioxyde de carbone 1 700 ; méthane 1 600 ; azote 500.

**Cohérence.** Avec les données du Mark II (1 258 t/h, 3 942 h, 10 ppb), le calculateur donne environ 34 kg par an, environ 1 km² par an et environ 48 GWh de chaleur, proche des 33 kg par an publiés [S34, S35]. Il s’agit d’un calage, pas d’un test indépendant : le facteur de captage a été choisi pour s’y conformer.

**Ce que donne une machine de 100 t/h** (de jour seulement, valeurs par défaut) : environ 2,7 kg par an à 10 ppb et 5,4 kg par an à 20 ppb. À titre d’échelle, 10 000 litres par an, le plus gros achat annoncé, représentent environ 1,35 kg.

**Non pris en compte.** Coûts de lancement et d’acheminement, usure et réparation des machines, fonctionnement de nuit, poussière lunaire, ainsi que l’énergie et le coût du transport du produit vers la Terre. La libération mécanique (broyage ou agitation au lieu du chauffage) n’est pas modélisée : elle a fonctionné en laboratoire sur un simulant implanté en hélium, mais n’a pas été démontrée sur du vrai sol lunaire [S22].

### 11. Reproductibilité

- Le code du modèle (chaîne de traitement et scripts de calage) n’est pas encore public. Il sera publié avec le journal des décisions, et chaque version publiée recevra un DOI. D’ici là, chaque grille publiée indique dans son manifeste l’identifiant du modèle ({{model}}) et ses données d’entrée, et cette page donne les formules, les coefficients et les valeurs des sites nécessaires pour recalculer la carte centrale à partir des cartes d’entrée publiques.
- Avant le calcul de {{model}}, ses règles et le test qu’il devait réussir ont été écrits et datés ; le résultat a été consigné ensuite, quel qu’il soit. Les versions antérieures restent téléchargeables sans modification (section 13).
- Toute modification des coefficients, des données d’entrée ou de la table de calage donne lieu à une nouvelle version du modèle et à une note datée expliquant ce qui a changé et pourquoi.

### 12. Ce qui changerait cette carte

**Vérifications indépendantes.** Deux sols lunaires ont été laissés hors de l’ajustement et servent de test. Leur ³He découle des quantités de ⁴He et des rapports ³He/⁴He publiés.

| Site | ³He mesuré (ppb) | Valeur centrale de la carte (ppb) | Fourchette de la carte (ppb) | Dans la fourchette ? |
|---|---|---|---|---|
| Chang'e-5 (2020, océan des Tempêtes), Li et al. 2023 | 3,74 (2,53 à 4,56) | {{s.ce5.c}} | {{s.ce5.lo}} à {{s.ce5.hi}} | non évalué |
| Chang'e-5, Zhang et al. 2024 | 11,2 (environ 10,1 à 12,3) | {{s.ce5.c}} | {{s.ce5.lo}} à {{s.ce5.hi}} | non évalué |
| Chang'e-6 (2024, face cachée), Zhang et al. 2026 | 4,42 (2,69 à 5,99) | {{s.ce6.c}} | {{s.ce6.lo}} à {{s.ce6.hi}} | non |

À Chang'e-6, la carte indique environ {{s.ce6.ratio}} fois la valeur mesurée, hors de la fourchette affichée [S46]. À Chang'e-5, les deux mesures publiées divergent d’un facteur trois environ : 3,7 ppb (Li et al. 2023) et 11,2 ppb (Zhang et al. 2024), toutes deux sur du sol brut mesuré de la même façon, mais sur des prélèvements différents [S32, S49]. **Comment Chang'e-5 est compté, partout sur ce site.** Un site avec deux valeurs publiées. Nous le comptons une fois et ne l’évaluons pas, ni dedans ni dehors, tant qu’une troisième mesure n’aura pas tranché entre les deux valeurs. Les {{s.ce5.c}} ppb de la carte se situent entre les deux. Seule exception : le critère de publication de {{model}}, fixé à l’avance avec Chang'e-5 pris comme un intervalle (section 5) ; son score est donné tel qu’il a été calculé.

**Quelle part de l’écart vient du titane.** Nous avons refait tourner la carte à chaque site en remplaçant la valeur orbitale par le TiO₂ mesuré dans le sol rapporté, avec la même fluence et la même règle de fourchette [S51, S52]. À Chang'e-5 (carte {{s.ce5.ti}} % en masse, sol 5,0 %), la carte indiquerait {{s.ce5.cf}} ppb : le titane explique environ {{s.ce5.cfShare}} % de l’écart par rapport à Li et al. 2023, le reste venant probablement d’une moindre rétention de l’hélium dans un sol jeune et peu évolué. À Chang'e-6 (carte {{s.ce6.ti}} % en masse, sol 2,7 %, dilué par des éjectas venus de l’extérieur de la mer), elle indiquerait {{s.ce6.cf}} ppb, proche des 4,42 mesurés : le titane explique environ {{s.ce6.cfShare}} % de l’écart. La part de l’erreur due au titane en général n’est pas établie : elle dépend du titane de sol retenu à Apollo 17, où les seuls sols de mer donnent 8,4 % en masse.

**Vent solaire sur la face cachée.** Zhang et al. (2026) trouvent dans le sol de Chang'e-6 environ 2,5 fois moins d’hélium que dans celui de Chang'e-5 mesuré par le même laboratoire, avec environ 2,8 fois moins d’ilménite, et en concluent que l’hélium suit l’ilménite. Notre terme de fluence attribue au site de Chang'e-6 environ 1,3 fois le vent solaire de Chang'e-5, ce qui éloigne le rapport prédit du rapport mesuré. Une seule paire de sites ne suffit pas à trancher, mais c’est un indice contre le surplus de fluence de la face cachée dans la version A (et en faveur de la version B, qui n’en a pas) [S46, S49]. Avec la meilleure erreur leave-one-out de B, c’est la raison pour laquelle {{model}} utilise B comme carte centrale. Une règle de retour est fixée à l’avance : si trois nouveaux sols ou plus, jamais ajustés, donnent à A une erreur inférieure d’au moins 0,5 ppb à celle de B, A redevient la version centrale.

Ajouter la maturité du sol (OMAT de Kaguya) comme second indice n’a pas aidé : testée sur la version A dans {{prevModel}}, en terme linéaire, elle a porté l’erreur de validation de 3,34 à 4,30 ppb. Lisez les valeurs élevées des plaines de lave jeunes en gardant cela à l’esprit.

**Ce qui pourrait la changer ensuite.**

- Des instruments embarqués sur des atterrisseurs qui chauffent le sol et mesurent le gaz dégagé. Le spectromètre de masse MSOLO de la NASA, réservé par Magna Petra sur un atterrisseur d’ispace (désormais mission 4 ou ultérieure, prévue pour 2029), et la charge utile d’extraction d’Interlune, financée par la NASA, prévue sur un atterrisseur commercial en 2028 [S47, S53]. Des données sur sol chauffé testeraient aussi la courbe de libération et le facteur de captage (section 10).
- Des valeurs d’hélium 3 mesurées en laboratoire sur des échantillons rapportés : davantage de sol de Chang'e-5 et de Chang'e-6, et de futures missions de retour d’échantillons. Chang'e-7 et Chang'e-8 ne rapportent pas de sol.

Ce qui ne la testera pas : Griffin-1 (pas avant janvier 2027) se pose près du pôle Sud, dans la zone au-delà de 70° où la carte ne donne aucune estimation de l’hélium 3. Et les caméras, en orbite ou sur un rover comme celle d’Interlune sur Griffin-1, lisent le titane et la maturité du sol, les indices mêmes du modèle : leurs estimations ne peuvent pas vérifier une carte bâtie sur ces mêmes indices [S47].

Chaque nouvelle mesure est comparée à la carte publiée, et toute modification du modèle donne une nouvelle version (section 11).

### 13. Ce qui a changé dans {{model}}

{{model}} ({{modelDate}}) remplace {{prevModel}} ({{prevDate}}). Les règles ont été écrites et datées avant le calcul, de même que le test qu’il devait réussir (section 5). Ce qui a changé, et pourquoi :

- **Version centrale B, titane seul.** B avait la plus petite erreur leave-one-out ({{looB}} contre {{looA}} ppb), et le sol de Chang'e-6 contient de l’hélium en proportion de son ilménite, et non du surplus de vent solaire que A attribue à la face cachée (section 12). A reste disponible comme couche alternative (he3_alt_a) et à l’intérieur de la fourchette.
- **Règle de largeur.** La fourchette est élargie de la plus grande erreur leave-one-out de A et de B ({{w}} ppb), et non de celle de la version centrale : le passage à B n’a donc pas resserré la fourchette.
- **Plancher.** Le bas de la fourchette s’arrête à {{floor}} ppb au lieu de 0, une hypothèse expliquée à la section 2, étape 5. L’alternative, {{floorAlt}} ppb, donnerait un total bas de {{t.lowFloorAlt}} t au lieu de {{t.low}} t.
- **Rien au-delà de 70°.** Toutes les couches d’hélium 3 sont désormais vides au-delà de 70° de latitude, dans les grilles et les téléchargements aussi, et pas seulement sur les tuiles de la carte ; les totaux portent sur la Lune en deçà de 70°. Nous n’avons trouvé aucune mesure qui justifierait une estimation polaire.
- **Carte fine de la face visible.** La carte à 400 m de la face visible est recalculée avec la même règle.
- **Inchangé.** Les données d’entrée, les {{fitN}} sites de calage et les coefficients ajustés sont les mêmes que dans {{prevModel}}.

**Versions.**

| | {{model}} ({{modelDate}}) | {{prevModel}} ({{prevDate}}) |
|---|---|---|
| Version centrale | B, titane seul | A, titane et vent solaire |
| Largeur de la fourchette | {{w}} ppb + jusqu’à 1 ppb | {{p.w}} ppb + jusqu’à 1 ppb |
| Bas de la fourchette | plancher de {{floor}} ppb | 0 ppb |
| Au-delà de 70° de latitude | vide dans toutes les couches | masqué sur la carte, valeurs dans les fichiers |
| Erreur leave-one-out de la version centrale | {{looB}} ppb | {{looA}} ppb |
| Test de la fourchette, leave-one-out | {{cov.cal}} sites sur {{cov.calN}} ; Chang'e-6 dehors ; score du critère de publication {{score}} | {{p.cov.cal}} sites sur {{p.cov.calN}} ; Chang'e-6 dehors ; score du critère de publication {{p.score}} |
| Valeur centrale Chang'e-5 / Chang'e-6 | {{s.ce5.c}} / {{s.ce6.c}} ppb | {{p.s.ce5.c}} / {{p.s.ce6.c}} ppb |
| Médiane de la mer de la Tranquillité | {{med.tranq}} ppb | {{p.med.tranq}} ppb |
| Total, 3 premiers mètres, en deçà de 70° (bas, central, haut) | {{t.low}}, {{t.central}}, {{t.high}} t | {{p.t70.low}}, {{p.t70.central}}, {{p.t70.high}} t |
| Total, 3 premiers mètres, toute la Lune | pas d’estimation au-delà de 70° | {{p.t.low}}, {{p.t.central}}, {{p.t.high}} t |
| Fichiers | [downloads/lha-1.2](/downloads/lha-1.2/) | [downloads/lha-1.1](/downloads/lha-1.1/), conservés sans modification |

Le tableau des prédictions reste figé avec les valeurs de {{prevModel}} sous lesquelles il a été enregistré ; la carte actuelle n’est affichée à côté qu’à titre de comparaison.

## Sources

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 à 167. https://doi.org/10.1177/0309133314567585 (prépublication https://arxiv.org/abs/1410.6865)
- **S2** Fegley, B. et Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. Dans *Resources of Near-Earth Space*, University of Arizona Press. Cité via S1.
- **S4** Wittenberg, L. J., Santarius, J. F. et Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 à 178. https://doi.org/10.13182/FST86-A24972
- **S5** Fa, W. et Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 à 23. https://doi.org/10.1016/j.icarus.2007.03.014
- **S6** Fa, W. et Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 à 4009. https://doi.org/10.1007/s11434-010-4198-9
- **S7** Johnson, J. R., Swindle, T. D. et Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 à 388. https://doi.org/10.1029/1998GL900305
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth’s plasmasheet. *Annales Geophysicae* 25, 2037 à 2044. https://doi.org/10.5194/angeo-25-2037-2007
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. et Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 à 325. https://doi.org/10.1016/j.icarus.2016.08.012
- **S8** NASA Science (2008). The Moon and the magnetotail (« takes about six days to cross », soit environ six jours pour la traverser ; le modèle utilise les 4,5 jours de Hapgood, étape 2). https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail
- **S12** NASA JPL, PIA00302, Nearside of Earth’s Moon as seen by Clementine (les mers couvrent environ 16 % de la surface). https://www.jpl.nasa.gov/images/pia00302-nearside-of-earths-moon-as-seen-by-the-clementine-spacecraft
- **S13** Li et al. (2022). Taking advantage of glass: capturing and retaining the helium gas on the Moon. *Materials Futures* 1, 035101. https://doi.org/10.1088/2752-5724/ac74af. Bulles d’hélium dans l’ilménite de Chang'e-5. Couverture de presse : Académie chinoise des sciences (2026-07-24), https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S14** Contrat d’approvisionnement entre Maybell Quantum et Interlune. The Quantum Insider, 2025-05-08. https://thequantuminsider.com/2025/05/08/maybell-quantum-secures-helium-3-supply-from-interlune-for-scalable-cryogenics/. Chaque réfrigérateur à dilution contient environ 5 à 40 litres (PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. AIAA ASCEND 2021, NASA KSC. https://ntrs.nasa.gov/citations/20210022801 (cite Hintenberger et al. 1970 pour le sol 10084 et Pepin et al. 1970 pour la libération en fonction de la température)
- **S23** Slyuta, E. N., Abdrakhimov, A. M. et Galimov, E. M. (2007). The estimation of helium-3 probable reserves in lunar regolith. LPSC XXXVIII, résumé 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf
- **S24** Shukla, S., Tolpekin, V., Kumar, S. et Stein, A. (2020). *Remote Sensing* 12, 3350. https://doi.org/10.3390/rs12203350
- **S25** Ding, C. et al. (2023). *IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing* 16, 2764 à 2776. https://doi.org/10.1109/JSTARS.2023.3253499
- **S26** Sato, H. et al. (2017). Lunar mare TiO₂ abundances estimated from UV/Vis reflectance. *Icarus* 296, 216 à 238. https://doi.org/10.1016/j.icarus.2017.06.013
- **S27** Lemelin, M. et al. (2016). Cartes minéralogiques du Multiband Imager de Kaguya (FeO, maturité optique), 4 pixels par degré. LPSC 47, résumé 2994. Hébergées par USGS Astrogeology : https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/index.html. Article associé : Lemelin, M. et al. (2019), *Planetary and Space Science* 165, 230 à 243, https://doi.org/10.1016/j.pss.2018.10.003
- **S28** Prettyman, T. H. et al. (2006). Elemental composition of the lunar surface: analysis of gamma ray spectroscopy data from Lunar Prospector. *Journal of Geophysical Research* 111, E12007. https://doi.org/10.1029/2005JE002656. Données : PDS Geosciences Node (conversion SIG de l’USGS), https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html
- **S29** Smith, D. E. et al. (2010). LOLA gridded data records, LRO-L-LOLA-4-GDR-V1.0. PDS Geosciences Node. https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/
- **S30** Speyerer, E. J. et al. (2011). LROC WAC global morphology mosaic. PDS Imaging Node. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/BDR/WAC_GLOBAL/
- **S31** Mazarico, E. et al. (2011). Illumination conditions of the lunar polar regions using LOLA topography. *Icarus* 211, 1066 à 1081. https://doi.org/10.1016/j.icarus.2010.10.030. Données : https://pgda.gsfc.nasa.gov/products/69
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). Weak influence of the secondary surface processes on the regolith of Chang'E-5 landing site. *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. ³He/⁴He de (4,02 ± 0,11) × 10⁻⁴ ; ³He du sol brut de 3,74 ppb (2,53 à 4,56) à partir de trois sols bruts, notre calcul d’après ses Supplementary Data 1.
- **S33** Carrier, W. D., Olhoeft, G. R. et Mendell, W. (1991). Physical properties of the lunar surface. Dans *Lunar Sourcebook*, Cambridge University Press.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf
- **S35** Gajda, M. E. (2006). A lunar volatiles miner. Mémoire de master, UWFDM-1304, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/fdm1304.pdf
- **S37** Peña-Asensio, E., Neira-Acosta, A.-S. et Sánchez-Lozano, J. M. (2025). Evaluating potential landing sites for the Artemis III mission using a multi-criteria decision making approach. *Acta Astronautica* 226, 469 à 478. https://doi.org/10.1016/j.actaastro.2024.10.049 (prépublication https://arxiv.org/abs/2406.19863)
- **S39** Rajšić, A. et al. (2026). New constraints on the spatial and temporal evolution of the lunar surface regolith. *Planetary Science Journal* 7, 166. https://doi.org/10.3847/PSJ/ae7a6f. Code et données : https://github.com/mattjsquared/lunar-surface-regolith
- **S40** Prototype d’excavatrice grandeur nature d’Interlune et Vermeer, conçu pour 100 t de régolithe par heure (déclaration de l’entreprise, 2025). https://www.equipmentworld.com/technology/article/15746296/vermeer-helps-build-interlune-lunar-excavator-to-harvest-helium3
- **S42** Pepin, R. O. et al. (1970). Rare gases in Apollo 11 lunar material. Cité via S22.
- **S43** Gibson, E. K. (1971). Cité via S34.
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). Deeper solar wind penetration on the Moon's farside from noble gas records. *Nature Geoscience* 19, 887 à 892. https://doi.org/10.1038/s41561-026-02042-w. Régolithe de Chang'e-6 : ³He de 4,42 ppb (2,69 à 5,99), notre calcul à partir du ⁴He et du ³He/⁴He publiés. ⁴He environ 2,5 fois et ilménite environ 2,8 fois plus faibles qu’à Chang'e-5.
- **S47** Instruments d’Interlune : caméra multispectrale sur le rover FLIP d’Astrolab, à bord de Griffin-1 d’Astrobotic (Astrolab, 2025-08-05), https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; charge utile financée par la NASA sur un atterrisseur commercial en 2028 (Interlune, 2026-05-04), https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1 : pas avant janvier 2027 (NASA et Voyager, fin 2026, via Wikipédia, consulté le 2026-12-19 ; la dernière mise à jour d’Astrobotic, du 2025-10-24, donnait une fenêtre en juillet 2026), https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). Presence of non-solar derived krypton and xenon unveiled by Chang'e-5 lunar soils. *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. Neuf sous-échantillons de sol prélevé par Chang'e-5 : ³He de 11,2 ppb, notre calcul à partir du ⁴He (19,85 ± 2,1) × 10⁻² cm³ STP/g et du ³He/⁴He (4,20 ± 0,02) × 10⁻⁴.
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 à 7432. https://doi.org/10.1016/j.gca.2009.09.013. ³He/⁴He du vent solaire (4,64 ± 0,09) × 10⁻⁴.
- **S51** Li, C. et al. (2022). *National Science Review* 9, nwab188. https://doi.org/10.1093/nsr/nwab188. TiO₂ du sol brut de Chang'e-5 : environ 5,0 % en masse (XRF, tableau 1).
- **S52** Li, C. et al. (2024). *National Science Review* 11, nwae328. https://doi.org/10.1093/nsr/nwae328. Sols prélevés par Chang'e-6 : 2,7 % en masse de TiO₂ (tableau 2) ; basalte local 5,08 % en masse.
- **S53** Conférence de résultats du premier trimestre de l’exercice 2026 d’ispace (2026-08-12) : la charge utile de Magna Petra passe de la mission 3 (désormais 2028) à la mission 4 ou ultérieure (2029). https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Data: Diviner rock abundance, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, with the local-slope correction of Bandfield et al. (2016).

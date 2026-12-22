---
id: methodology
title: "Comment la carte est faite"
lang: fr
status: draft
updated: 2026-12-22
model: "{{model}}"
---

# Comment la carte est faite

## En bref

Personne n’a mesuré l’hélium 3 sur toute la Lune. Les valeurs de laboratoire de {{fitN}} sites d’alunissage Apollo et Luna, tous sur la face tournée vers la Terre, servent à tester la carte. Les sols de Chang'e-5 et de Chang'e-6 ont eux aussi été mesurés, et ils sont tenus hors de l’ajustement. Partout ailleurs, nous estimons.

Notre modèle, {{model}}, lit l’hélium 3 à partir d’un seul indice : le titane, cartographié depuis l’orbite. Les sols riches en ilménite, le minéral titanifère, retiennent le mieux l’hélium. Le lien entre titane et hélium 3 est ajusté sur {{fitSoils}} sols de {{fitSites}} sites Apollo. Le titane vient désormais de deux cartes réalisées avec la sonde japonaise Kaguya.

Ce qui sert de référence a changé avec {{model}}. Les versions précédentes étaient évaluées par rapport à des valeurs de sites compilées en 2007, qui sont, pour la plupart des sites Apollo, plus élevées que les sols mesurés sur place. {{model}} utilise la moyenne des mesures de sol publiées à chaque site. Sur ces valeurs, la carte précédente, {{prevModel}}, donne des valeurs trop hautes presque partout.

De combien peut-elle se tromper ? Aux {{fitN}} sites d’alunissage, exclus à tour de rôle de l’ajustement (les trois sites Luna n’en font jamais partie), l’erreur est d’environ {{looB1}} ppb. À Chang'e-6, le seul nouveau site que nous pouvons évaluer, elle est de {{e.ce6}} ppb. À Chang'e-5, deux mesures publiées divergent (3,7 et 11,2 ppb) : nous ne l’évaluons donc pas tant qu’une troisième mesure n’aura pas tranché.

Ce que signifie la fourchette : dans ce même test, chacun des {{fitN}} sites, ainsi que Chang'e-6, est tombé dans sa fourchette. Neuf sites ne suffisent pas à montrer à quelle fréquence une fourchette de ce type tient : lisez-la comme un intervalle probable, pas comme une certitude. Le bas de la fourchette ne descend jamais sous {{floor}} ppb, la plus basse moyenne de station mesurée, à Apollo 16. Au-delà de {{maxLat}}° de latitude, là où s’arrêtent les cartes du titane, la carte n’affiche rien.

## Description technique

### 1. Ce qui est cartographié

| Grandeur | Symbole | Unité |
|---|---|---|
| Concentration en ³He dans le régolithe supérieur brassé | C | ppb en masse (ng/g) |
| Bornes basse et haute de la fourchette | C_low, C_high | ppb en masse |
| Incertitude à un sigma de la valeur centrale | s | ppb en masse |
| Code qualité (source du titane) | Q | 0, 1 (vide au-delà de {{maxLat}}°) |
| Relation alternative déclarée (ajustement intra-site) | C_A | ppb en masse |
| ³He par unité de surface sur 3 m de profondeur | I | g/m² (1 g/m² = 1 t/km²) |
| Inventaire sur une région | M = Σ I · A_cell | tonnes |

### 2. Modèle {{model}}

LHA-1 est parti de la structure de Fa et Jin (2007) [S5] et de Johnson et al. (1999) [S7] : le ³He croît linéairement avec le TiO₂. Depuis la version 1.2, la carte centrale n’a plus de terme de fluence du vent solaire. {{model}} conserve cette forme et change trois choses : les valeurs auxquelles elle est comparée, la carte du titane et la manière d’ajuster la relation (section 13).

**Étape 1. Titane, T (% en masse).** La moyenne de deux cartes de TiO₂ du Multiband Imager de Kaguya, utilisées telles que publiées : Yang et al. (2023), dans la version figshare sans les sols de Chang'e-5, et Zhang et al. (2023) [S55, S56]. Toutes deux couvrent de 65° S à 65° N, et la carte de l’hélium 3 s’arrête là. Entre les orbites, les deux cartes ont d’étroites lacunes. Un ensemble de six produits de TiO₂ y prend le relais, avec sa propre incertitude, mais seulement là où la valeur de remplissage ne dépasse pas de plus de {{cut.step}} ppb d’hélium 3 la plus haute valeur des cellules Kaguya situées à moins de {{cut.window}}° en latitude et en longitude ; les autres cellules de ces lacunes restent vides. Le code qualité indique la source utilisée par une cellule : 0 = moyenne Kaguya, 1 = remplissage par l’ensemble. L’incertitude du titane utilisée dans la fourchette est de {{sigT}} % en masse à 0,25°. Au-delà de {{maxLat}}° de latitude, toutes les couches d’hélium 3, code qualité compris, sont vides.

Jusqu’à la version 1.3.1 des données, cet ensemble remplissait aussi la bande de 65° à 70° de latitude. Il y plaçait des valeurs faussement élevées sur des sols de hautes terres pauvres en titane : nous l’avons donc retiré (section 13).

Les deux cartes Kaguya ont été entraînées par leurs auteurs sur des sols Apollo et Luna rapportés, et celle de Zhang et al. (2023) aussi sur des sols de Chang'e-5. Aux {{fitN}} sites d’alunissage, le titane n’est donc pas une lecture indépendante. Chang'e-6 est le seul site où il l’est (section 5).

**Étape 2. La relation entre titane et hélium 3.** Elle est ajustée sur {{fitSoils}} sols bruts de {{fitSites}} sites Apollo, avec une ordonnée à l’origine par site (un modèle mixte). La pente vient des différences entre les moyennes de sites, l’échelle à laquelle travaille la carte (une pente inter-sites, dite de Mundlak) [S58] :

```
C = {{fx.c0}} + {{fx.c1}} · T
```

À l’intérieur d’un site, la pente est plus faible ({{fx.bw}}). La dispersion des moyennes de sites autour de la droite est τ = {{tau}} ppb. Les sites Luna ne font pas partie de l’ajustement, car le jeu de données n’a pour eux ni hélium de sol brut ni chimie du sol échantillon par échantillon ; ils sont évalués comme les sites Apollo (section 5).

**Étape 3. Relations alternatives.** Trois autres ajustements défendables des mêmes sols sont conservés :

| Relation | Formule | Usage |
|---|---|---|
| Inter-sites, {{model}} (centrale) | {{fx.c0}} + {{fx.c1}}·T | Carte centrale |
| Intra-site (ordonnée aléatoire, REML) | {{fx.r0}} + {{fx.r1}}·T | Alternative déclarée, couche he3_alt_a ; élargit la fourchette et donne le haut de la fourchette des totaux |
| Regroupée, une seule droite pour tous les sols | {{fx.p0}} + {{fx.p1}}·T | Sensibilité |
| Moyennes de sites seules | {{fx.o0}} + {{fx.o1}}·T | Sensibilité |

La relation centrale a été fixée avant le calcul et a la plus petite erreur aux sites d’alunissage exclus à tour de rôle ({{looB}} ppb, contre {{alt.reml.loo}} pour l’ajustement intra-site). L’ajustement intra-site a le meilleur score d’intervalle ({{alt.reml.score}} contre {{score}}), c’est pourquoi il fixe le haut de la fourchette des totaux (section 4).

**Étape 4. Fourchette.** Dans chaque cellule :

```
s²     = τ² + Var(a + b·T) + b²·σ_T² + s_struct²
C_low  = max({{floor}}, C - 1.645·s)
C_high = C + 1.645·s
```

Var(a + b·T) est l’incertitude de la droite ajustée pour cette valeur de titane, σ_T l’incertitude du titane, et s_struct = |C_A - C| / 1,645 ajoute l’écart avec la relation alternative là où les deux divergent. L’incertitude à un sigma s est publiée sous le nom he3_sigma.

**Le plancher, {{floor}} ppb,** est la plus basse moyenne de station mesurée sur un site d’alunissage (Apollo 16, station 11). Sans lui, le bas de la fourchette atteindrait 0 ppb sur la plupart des hautes terres, une valeur qu’aucun sol lunaire n’a montrée. Le bas de la fourchette est au plancher sur {{floorArea}} % de la surface cartographiée, et le plancher représente {{floorShare}} % du total bas (section 4).

**Étape 5. Maturité.** Fa et Jin (2007) et Johnson et al. (1999) intègrent la maturité du sol. Faute de coefficient publié à notre disposition, {{model}} laisse la maturité de côté. La carte de maturité optique (OMAT) est affichée comme couche distincte, pour le contexte uniquement.

**Étape 6. Signalements.**
- Les valeurs supérieures à 18 ppb seraient signalées comme extrapolations, et aucun sol brut mesuré ne dépasse ce seuil [S58]. Avec {{model}}, aucune cellule ne l’atteint.
- Au-delà de {{maxLat}}° de latitude, toutes les couches d’hélium 3 sont vides : dans les grilles, les GeoTIFF, les tuiles de la carte et les téléchargements. Les cartes Kaguya du titane s’arrêtent là, il n’y a aucun échantillon, et personne ne sait si le sol polaire très froid retient davantage d’hélium (section 8). Les totaux portent sur la Lune en deçà de {{maxLat}}°.

### 3. Données d’entrée

La grille d’analyse est au pas de 0,25° (1 440 × 720 cellules), en projection cylindrique simple, sur la sphère lunaire de l’UAI de rayon 1 737,4 km, longitudes positives vers l’est de -180° à 180°. Une cellule mesure environ 7,6 km de côté à l’équateur.

| Donnée | Jeu de données | Résolution native et couverture | Crédit |
|---|---|---|---|
| TiO₂ en % en masse (donnée de l’hélium 3) | TiO₂ du Multiband Imager de Kaguya, Yang et al. (2023), figshare 24081438 [S55] | 59 m, lu à 237 m, de 65° S à 65° N | Yang et al. ; JAXA/SELENE |
| TiO₂ en % en masse (donnée de l’hélium 3) | TiO₂ du Multiband Imager de Kaguya, Zhang et al. (2023), Zenodo 7264329 [S56] | 59 m, lu à 237 m, de 65° S à 65° N | Zhang et al. ; JAXA/SELENE |
| TiO₂ en % en masse (remplissage des lacunes entre orbites seulement) | Ensemble de six produits de TiO₂ : les deux ci-dessus, LROC WAC (Sato et al. 2017) [S26], Lunar Prospector (Prettyman et al. 2006) [S28], Clementine et le pic de Christiansen de Diviner | 0,25° | voir le README de la version |
| TiO₂ en % en masse (couche du titane affichée sur la carte) | TiO₂ LROC WAC (Sato et al. 2017) [S26]. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/ | 400 m, de 70° S à 70° N | NASA/GSFC/Arizona State University |
| FeO et maturité (couches de contexte) | FeO et maturité optique du Multiband Imager de Kaguya (Lemelin et al.) [S27]. https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/ | 0,25°, de 50° S à 50° N | JAXA/SELENE ; hébergé par USGS Astrogeology |
| Fond de carte | Mosaïque globale LROC WAC, 64 pixels par degré [S30] | environ 474 m, globale | NASA/GSFC/Arizona State University |
| Altitude, pente | Enregistrement de données maillées LOLA LDEM_64 [S29] | environ 474 m, globale | NASA/GSFC, équipe scientifique LOLA |
| Ensoleillement, ombre permanente | Cartes LOLA de l’éclairement moyen et des régions d’ombre permanente (Mazarico et al. 2011) [S31]. https://imbrium.mit.edu/EXTRAS/ILLUMINATION/ | source à 240 m, moyennée à environ 950 m, au-delà de 65° de latitude | NASA/GSFC |
| Température | Maximum et minimum bolométriques de Diviner (Williams et al. 2017) [S45] | 0,5°, globale | NASA/GSFC/UCLA |
| Valeurs de calage | Analyses publiées du ³He de sols bruts, station par station (section 5) [S58] | ponctuelle | voir la section 5 |

**Produit détaillé de la face visible (he3_fine).** Une seconde carte de l’hélium 3 utilise le même modèle ({{model}}, mêmes coefficients, sans nouvel ajustement) avec la moyenne du titane Kaguya à environ 400 m (1/76°) au lieu de 0,25°. Elle couvre de 60° S à 60° N et de 90° O à 90° E, les mers de la face visible où regardent les entreprises lunaires ; le cadre n’a pas de masque des mers, donc les hautes terres qu’il contient sont aussi calculées. L’atlas l’affiche quand vous zoomez dans cette zone. Les rapports et la sélection de sites prennent toujours leurs chiffres dans la grille à 0,25°. Sa moyenne est de {{fine.mean}} ppb. Remoyennée sur des cellules de 0,25°, elle concorde avec la grille publiée à 0,5 ppb près dans {{fine.share}} % des cellules. Elle se télécharge à part depuis la page des données (he3_fine et les couches de sa fourchette), hors du zip en raison de sa taille. Ses limites :

- L’incertitude n’est pas plus petite. La fourchette reste celle de {{model}}, avec le plancher de {{floor}} ppb ; l’incertitude du titane est de {{sigTFine}} % en masse à cette échelle. Un pixel de 400 m n’a pas une erreur de 400 m.
- L’ajustement a utilisé des moyennes de stations. L’appliquer à des pixels de 400 m suppose que l’hélium 3 suit le titane de la même façon aux deux échelles ; rien ne le vérifie encore.
- Il n’y a pas de terme de maturité, donc les cratères frais, qui retiennent moins d’hélium, ne sont pas pénalisés. À 400 m, cela compte plus qu’à 7,6 km.
- Les valeurs au-dessus de 18 ppb sont une extrapolation, comme sur la carte principale. Un pixel isolé très clair est plus probablement une erreur de la carte du titane qu’un sol riche.
- La vérification de la carte à 0,25° à Chang'e-6 reste valable telle quelle.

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
| Mer de la Tranquillité | {{med.tranq}} | Apollo 11 : {{s.a11.m}}, moyenne des sols bruts [S58] |
| Ouest de l’océan des Tempêtes | {{med.proc}} | Chang'e-5 : 3,7 et 11,2, deux études [S32, S49] |
| Hautes terres de la face cachée | {{med.far}} | aucun |

Total sur 3 m pour la Lune en deçà de {{maxLat}}° de latitude, somme des couches basse, centrale et haute : environ {{t.low}} t en bas de fourchette, {{t.central}} t en valeur centrale et {{t.high}} t en haut de fourchette. À titre de comparaison, Fa et Jin (2007) donnent environ 650 000 t pour toute la Lune [S5]. Au-delà de {{maxLat}}°, la carte n’a pas d’estimation et ne donne donc pas de total.

- **Le total central dépend de la relation.** Avec les relations défendables de la section 2, le total central va de {{t.rangeLo}} t (inter-sites, la carte centrale) à {{t.rangeHi}} t (intra-site) ; les moyennes de sites seules donnent {{t.siteOls}} t.
- **En excluant un site à la fois,** le total central va de {{t.lsoLo}} à {{t.lsoHi}} t avec la relation centrale, et de {{t.lsoRemlLo}} à {{t.lsoRemlHi}} t avec la relation intra-site. Six sites Apollo ne fixent pas le total de toute la Lune plus précisément que cela, et ces écarts n’incluent pas les erreurs des cartes du titane.
- **Les totaux bas et haut sont des sommes des bornes de chaque cellule,** ce n’est donc pas la fourchette du total : ils placent toutes les cellules à leur borne de 5 % ou de 95 % en même temps.
- Environ {{highland}} % du total central se trouve dans des cellules pauvres en titane (TiO₂ sous 2 % en masse, surtout des hautes terres). La valeur y repose surtout sur l’ordonnée à l’origine de l’ajustement.
- Le total bas dépend du plancher de {{floor}} ppb (section 2, étape 4) : il en représente {{floorShare}} %. Sans plancher, le total bas serait d’environ {{t.lowNoFloor}} t.

Choix qui modifient le total :
- Une masse volumique variant avec la profondeur (profil de Carrier) donne 5 440 kg par m² de colonne sur 3 m au lieu de 4 980, soit environ 9 % de plus [S33].
- Le régolithe complet est plus épais que 3 m : environ 4 à 8 m sur les mers (de 4,4 à 8,1 m) et environ 10 m dans les hautes terres [S23], ou environ 4 m et 6 m selon une carte de 2026 fondée sur les cratères [S39]. Compter toute l’épaisseur augmenterait les totaux, surtout dans les hautes terres.

C’est pourquoi les totaux publiés pour toute la Lune varient d’un facteur quatre environ (section 7). L’atlas ne donne que des totaux sur 3 m, et le précise.

### 5. Calage et validation

**Données.** Pour chaque site Apollo, la valeur mesurée est la moyenne des analyses brutes publiées des sols de surface et de tranchée, station par station, puis moyennée sur les stations (nous l’appelons T\*v2) [S58]. Les carottes, les fractions granulométriques, les séparations minérales et les lignes de moyennes sont écartées, de même qu’une analyse d’Apollo 11 publiée sans correction de discrimination. Luna 20 utilise la seule analyse brute publiée (Eugster et al. 1975) [S57]. Luna 16 et Luna 24 gardent les valeurs compilées par Slyuta et al. (2007), faute d’autre valeur de sol brut [S23]. Chaque site porte sa propre incertitude de mesure, σ_truth. La valeur de la carte à un site est le modèle moyenné sur les mêmes stations : carte et mesure couvrent donc le même terrain. Une cellule de 0,25° du fichier he3.tif téléchargeable couvre une zone plus large et peut s’en écarter (Apollo 11 : {{a11.cell}} ppb dans sa cellule, {{s.a11.c}} ici).

**Pourquoi les valeurs mesurées ont changé.** Les versions précédentes étaient évaluées par rapport à Slyuta et al. (2007), une sélection compilée à partir d’études antérieures. Pour six sites Apollo et pour Luna 20, ce ne sont pas des moyennes de sols bruts ; à Apollo 11, la valeur de 15,1 ppb dépasse 10 des 11 analyses brutes du sol 10084.

| Site | Ancienne valeur (Slyuta 2007) | Moyenne des sols bruts, T\*v2 (ppb) | σ_truth (ppb) |
|---|---|---|---|
| Apollo 11 | {{s.a11.old}} | {{s.a11.m}} | {{s.a11.sig}} |
| Apollo 12 | {{s.a12.old}} | {{s.a12.m}} | {{s.a12.sig}} |
| Apollo 14 | {{s.a14.old}} | {{s.a14.m}} | {{s.a14.sig}} |
| Apollo 15 | {{s.a15.old}} | {{s.a15.m}} | {{s.a15.sig}} |
| Apollo 16 | {{s.a16.old}} | {{s.a16.m}} | {{s.a16.sig}} |
| Apollo 17 | {{s.a17.old}} | {{s.a17.m}} | {{s.a17.sig}} |
| Luna 16 | {{s.l16.old}} | {{s.l16.m}} (Slyuta, inchangée) | {{s.l16.sig}} |
| Luna 20 | {{s.l20.old}} | {{s.l20.m}} (Eugster et al. 1975, une analyse) | {{s.l20.sig}} |
| Luna 24 | {{s.l24.old}} | {{s.l24.m}} (Slyuta, inchangée) | {{s.l24.sig}} |
| Chang'e-6 (test, jamais ajusté) | {{s.ce6.old}} | {{s.ce6.m}} | {{s.ce6.sig}} |

Apollo 12, 14 et 15 reposent sur peu de sols ou sur un seul laboratoire.

**La carte face aux {{fitN}} sites ({{model}}, telle que publiée).**

| Site | ³He mesuré (ppb) | Carte, valeur centrale (ppb) | Carte, fourchette (ppb) | TiO₂ de la carte (% en masse) | Dans la fourchette ? |
|---|---|---|---|---|---|
| Apollo 11 | {{s.a11.m}} | {{s.a11.c}} | de {{s.a11.lo}} à {{s.a11.hi}} | {{s.a11.ti}} | oui |
| Apollo 12 | {{s.a12.m}} | {{s.a12.c}} | de {{s.a12.lo}} à {{s.a12.hi}} | {{s.a12.ti}} | oui |
| Apollo 14 | {{s.a14.m}} | {{s.a14.c}} | de {{s.a14.lo}} à {{s.a14.hi}} | {{s.a14.ti}} | oui |
| Apollo 15 | {{s.a15.m}} | {{s.a15.c}} | de {{s.a15.lo}} à {{s.a15.hi}} | {{s.a15.ti}} | oui |
| Apollo 16 | {{s.a16.m}} | {{s.a16.c}} | de {{s.a16.lo}} à {{s.a16.hi}} | {{s.a16.ti}} | oui |
| Apollo 17 | {{s.a17.m}} | {{s.a17.c}} | de {{s.a17.lo}} à {{s.a17.hi}} | {{s.a17.ti}} | oui |
| Luna 16 | {{s.l16.m}} | {{s.l16.c}} | de {{s.l16.lo}} à {{s.l16.hi}} | {{s.l16.ti}} | oui |
| Luna 20 | {{s.l20.m}} | {{s.l20.c}} | de {{s.l20.lo}} à {{s.l20.hi}} | {{s.l20.ti}} | oui |
| Luna 24 | {{s.l24.m}} | {{s.l24.c}} | de {{s.l24.lo}} à {{s.l24.hi}} | {{s.l24.ti}} | oui |

Les sites Apollo font partie de l’ajustement : ce n’est donc pas le test honnête. Le test honnête est celui par exclusion d’un site, ci-dessous.

**{{prevModel}}, évalué sur les nouvelles valeurs.** La valeur de la carte est celle de {{prevModel}} telle que publiée : seule la valeur mesurée change. {{prevModel}} avait été ajusté sur les anciennes valeurs, trop élevées aux sites de mers ; face aux moyennes de sols bruts, il donne des valeurs trop hautes presque partout. Dans cette section, les erreurs signées sont la valeur de la carte moins la valeur mesurée ; le tableau des prévisions utilise la valeur mesurée moins celle de la carte.

| Site | Carte {{prevModel}} (ppb) | Écart à l’ancienne valeur | Écart à la nouvelle valeur |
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

**Exclusion d’un site.** Chacun des {{fitN}} sites d’alunissage est prédit par un ajustement fait sans lui, toutes les largeurs étant réajustées ; Chang'e-5 et Chang'e-6 ne sont jamais ajustés. Le score est le score d’intervalle moyen au niveau de 90 % (Gneiting et Raftery 2007 : largeur plus 20 fois tout écart hors fourchette, plus bas vaut mieux) sur les {{fitN}} sites et Chang'e-6, chaque fourchette étant élargie du σ_truth du site pour qu’une valeur mesurée bruitée ne compte pas comme un raté. Les règles et le test ont été enregistrés avant le calcul.

| Modèle, produit à 0,25° | Erreur, exclusion d’un site | Score d’intervalle, 10 tests | Idem, sans Chang'e-6 | Erreur à Chang'e-6, carte moins mesure |
|---|---|---|---|---|
| {{model}} | {{looB}} ppb | {{score}} | {{score9}} | {{ce6.err}} ppb |
| {{prevModel}}, tel que publié | {{p.loo}} ppb | {{p.score}} | {{p.score9}} | {{p.ce6.err}} ppb |
| Formule de {{prevModel}} réajustée sur les nouvelles valeurs | {{rf.loo}} ppb | {{rf.score}} | {{rf.score9}} | hors de sa fourchette |

Sur le produit à 400 m de la face visible, le score d’intervalle est de {{scoreFine}} ({{score9Fine}} sans Chang'e-6).

**À quel point sommes-nous sûrs.**
- **Le gain sur {{prevModel}} est net.** Évalué de la même façon sur les nouvelles valeurs, {{model}} fait mieux sur chaque indicateur : une erreur plus faible quand chaque site est exclu ({{looB}} contre {{p.loo}} ppb), un meilleur score d’intervalle ({{score}} contre {{p.score}}) et une erreur à Chang'e-6 bien plus petite ({{ce6.err}} contre {{p.ce6.err}} ppb).
- **Le gain sur un réajustement de {{prevModel}} repose sur Chang'e-6.** Sur les seuls {{fitN}} sites Apollo et Luna, le réajustement obtient un meilleur score que {{model}} à 0,25° ({{rf.score9}} contre {{score9}}). {{model}} passe devant ({{score}} contre {{rf.score}}, une marge de {{margin}}) uniquement parce que la fourchette du réajustement à Chang'e-6 manque la mesure. Le produit à 400 m de la face visible de {{model}} obtient {{scoreFine}} avec Chang'e-6 et {{score9Fine}} sans, devant les scores du réajustement à 0,25° ({{rf.score}} et {{rf.score9}}).
- **Les cartes du titane ont appris sur ces sites.** Les deux cartes Kaguya ont été entraînées sur des sols Apollo et Luna rapportés : les tests aux {{fitN}} sites ne sont donc pas indépendants pour le titane, et les scores ci-dessus flattent le modèle. Chang'e-6 est le seul test propre, et c’est un seul point.
- **Neuf sites ne peuvent pas montrer qu’une fourchette à 90 % est bien à 90 %.** Sans l’incertitude de mesure, la fourchette contient {{cov.ns}} sites sur {{cov.nsN}} à 0,25° et {{cov.fineNs}} sur {{cov.fineNsN}} sur le détail à 400 m. Neuf sur neuf est compatible avec toute fourchette qui tient réellement entre environ 66 % et 100 % du temps. La dispersion d’un site à l’autre, τ, repose sur {{fitSites}} sites.
- **La fourchette de Chang'e-6 existe en deux versions.** La carte y publie de {{s.ce6.lo}} à {{s.ce6.hi}} ppb. Pour l’évaluation, nous l’élargissons de l’incertitude propre à la mesure ({{ce6.sig}} ppb), ce qui donne de {{ce6.sLo}} à {{ce6.sHi}} ppb. L’intervalle élargi ne sert qu’à l’évaluation.
- **Sans le verre orange d’Apollo 17.** Un nouvel ajustement sans le sol de verre volcanique orange 74220 donne le même choix et le même résultat : score d’intervalle {{shorty.score}}, total central {{t.shorty}} t (de {{t.shorty}} à {{t.shortyHi}} t selon les relations).

**Ce que cela signifie, simplement.**
- Exclus à tour de rôle de l’ajustement, les {{fitN}} sites d’alunissage donnent un écart d’environ {{looB1}} ppb. Chang'e-6, le seul nouveau site que nous pouvons évaluer, donne un écart de {{e.ce6}} ppb.
- Les {{fitN}} sites sont tous sur la face visible, à des latitudes basses ou moyennes, et surtout sur des mers. Rien ne cale la face cachée ni les pôles.
- La carte compare une moyenne sur les stations d’un site d’alunissage avec quelques grammes prélevés à chaque station.
- Les valeurs de sol brut masquent de forts effets de granulométrie. L’essentiel de l’hélium se trouve dans les grains de moins de 100 µm. Dans un sol d’Apollo 17, le ³He passe de 8,8 ppb dans la fraction la plus fine à 1,0 ppb dans les grains grossiers [S24].
- Un géologue du programme Apollo a avancé que les échantillons avaient perdu de l’hélium lors de la collecte et du stockage, si bien que les valeurs de laboratoire seraient trop basses ; l’écart pourrait atteindre 40 % [S1]. Personne n’a mesuré cette perte. Si elle est réelle, le calage et toutes les valeurs de la carte sont trop bas eux aussi.

**Hors de l’ajustement.** Les sols de Chang'e-5 (océan des Tempêtes, 2020) et de Chang'e-6 (face cachée, 2024) ne font pas partie de l’ajustement et servent de vérification indépendante (section 12) [S32, S46, S49]. Chang'e-5 n’est pas non plus évalué, car Zhang et al. (2023) ont entraîné leur carte du titane sur ce site. Ajouter l’un ou l’autre à l’ajustement donnerait une nouvelle version du modèle.

### 6. Résolution

- Grille d’analyse : 0,25° (environ 7,6 km à l’équateur).
- Détail de la face visible : environ 400 m, avec la même formule (section 3).
- Le détail réel est plus grossier que les pixels : un modèle ajusté sur des moyennes de stations à {{fitSites}} sites ne peut pas résoudre les variations locales. Lisez la carte à l’échelle d’une plaine de lave, pas d’un cratère.

### 7. Incertitude

- La fourchette affichée est, dans chaque cellule, la valeur centrale plus ou moins 1,645 fois s, où s combine la dispersion des moyennes de sites, l’incertitude de la droite ajustée, l’incertitude du titane et l’écart avec la relation alternative, avec un plancher de {{floor}} ppb (section 2, étape 4).
- **Quelle probabilité elle porte.** Elle est construite comme une fourchette à 90 %. En excluant chaque site d’alunissage de l’ajustement à tour de rôle, {{cov.cal}} sur {{cov.calN}} sont tombés dedans, et Chang'e-6 aussi. Neuf sites et un seul nouveau site, c’est trop peu pour dire si elle tient 90 % du temps.
- Elle n’inclut ni la perte possible d’hélium des échantillons (des valeurs de laboratoire trop basses, avec un écart qui pourrait atteindre 40 %), ni les erreurs des cartes du titane que leur entraînement masque. À titre d’appréciation grossière, et non d’intervalle calculé, les valeurs des mers peuvent être fausses de moitié environ, et celles des hautes terres d’un facteur deux ou plus.
- Les totaux publiés pour toute la Lune varient d’un facteur quatre environ, surtout en raison des choix de profondeur et de masse volumique : environ 650 000 à 660 000 t (Fa et Jin 2007 et 2010) [S5, S6], environ 1 million de t (Wittenberg et al. 1986) [S4], et environ 2,5 millions de t (Slyuta et al. 2007, dont 87 % dans l’épais sol des hautes terres, avec 4,4 à 10,1 m de régolithe, à une masse volumique de 1 900 à 2 000 kg/m³) [S23]. Nos {{t.central}} t en valeur centrale (de {{t.rangeLo}} à {{t.rangeHi}} t selon les relations ; {{t.low}} t en bas, {{t.high}} t en haut de fourchette) ne comptent que les 3 premiers mètres en deçà de {{maxLat}}° de latitude et ne sont pas directement comparables aux totaux pour toute la Lune et sur toute l’épaisseur.

### 8. Limites

1. **Les pôles sont inconnus.** Certains auteurs avancent que le sol polaire très froid pourrait retenir deux fois plus d’hélium, voire davantage (jusqu’à environ 44 ppb d’hélium faiblement lié, selon une estimation théorique donnée sans référence) [S23] ; Crawford (2015) écrit que ce point « is not currently known » (n’est pas connu à ce jour) [S1]. Nous avons cherché dans la littérature de 2015 à 2026 une valeur mesurée de l’hélium retenu dans un sol froid ou à l’ombre, et n’en avons trouvé aucune utilisable comme borne. Les cartes du titane que nous utilisons s’arrêtent aussi à {{maxLat}}°. Toutes les couches d’hélium 3 sont donc vides au-delà de {{maxLat}}°. Une couche polaire demande une mesure de l’hélium dans un sol polaire ou froid, par un atterrisseur qui chauffe le sol ou sur des échantillons polaires rapportés.
2. **La latitude est à peine testée.** Les {{fitN}} sites d’alunissage se trouvent tous à moins de 27° de l’équateur. Chang'e-6, à 41,6° S, tombe dans la fourchette. Le modèle suppose que la rétention de l’hélium 3 ne change pas avec la latitude jusqu’à {{maxLat}}°. Aucun échantillon que nous puissions évaluer ne le vérifie au-delà d’environ 42°.
3. **Les meilleurs endroits n’ont pas été échantillonnés.** Les valeurs centrales les plus élevées se trouvent là où il n’y a aucun échantillon.
4. **Le titane sert d’indicateur de l’ilménite.** Un sol vitreux riche en titane peut contenir peu d’hélium : le sol orange d’Apollo 17, un verre volcanique presque sans grains d’ilménite libres et très peu exposé [S63], contient 8,6 % en masse de TiO₂, mais seulement 1,1 ppb dans sa fraction la plus fine [S24]. Les travaux sur Chang'e-5 ont montré de l’hélium retenu dans des bulles, dans les bordures vitreuses des grains d’ilménite [S13].
5. **Les cartes du titane sont entraînées sur les mêmes sols.** Leurs erreurs aux sites d’alunissage sont plus faibles qu’ailleurs : les tests de la section 5 sont donc optimistes.
6. **Pas de terme de maturité.** Les éjectas frais des cratères contiennent probablement moins d’hélium que ne l’indique la carte.
7. **Une concentration n’est pas une réserve.** La carte montre ce qui pourrait se trouver dans le sol, pas ce qui pourrait être récupéré ou vendu. Les outils de scénario (sections 9 et 10) sont des scénarios fondés sur des hypothèses.
8. **L’image est figée.** Le modèle ne simule pas la perte d’hélium au cours du temps.
9. **La carte porte de légères stries.** Les cartes Kaguya du titane présentent de légères stries orientées du nord au sud, espacées d’environ 1,1°, soit la distance entre une orbite et la suivante. Notre carte les conserve. Dans les plaines de l’ouest, elles décalent l’estimation d’environ 0,3 ppb au plus, vers le haut ou vers le bas, bien moins que sa fourchette.

### 9. Score de prospection

Le score de prospection classe les lieux selon des hypothèses explicites, de 0 à 100. Ce n’est pas une estimation de ressources : une ressource minérale classée exige un échantillonnage sur le terrain. Toutes les pondérations sont modifiables, et le lien les encode pour qu’une carte partagée puisse être reproduite.

**Non validé.** Le score classe les lieux selon les hypothèses du modèle. Aucune mesure n’a testé ce classement. Les cellules d’analyse de 0,25° (environ 7,6 km) ne servent qu’à la reconnaissance.

**Critères éliminatoires.** Un lieu ne reçoit pas de score si l’une de ces conditions est remplie (quand la couche est disponible) : moins de 20 % du cercle est praticable (pente d’au plus 10° ; si cette part n’est pas disponible, pente moyenne supérieure à 15°), roches couvrant plus de 5 % de la surface, régolithe de moins de 1 m (ce critère ne s’applique jamais : l’épaisseur modélisée est d’au moins 2,5 m partout). Il n’y a pas non plus de score là où le ³He n’est pas estimé (au-delà de {{maxLat}}° de latitude, et dans les cellules des lacunes laissées vides) : les autres facteurs ne peuvent pas remplacer la teneur.

**Facteurs.** Chaque facteur devient un nombre de 0 à 1 par une rampe linéaire bornée, `s = clamp((x - x0) / (x1 - x0), 0, 1)`.

| Facteur | Donnée | Score 0 à | Score 1 à | Pondération par défaut | Pourquoi |
|---|---|---|---|---|---|
| Teneur | ³He central {{model}} (ppb) | 3 ppb | 18 ppb | 35 | La production croît avec la teneur ; 18 ppb dépasse tous les sols bruts mesurés, et les valeurs au-delà sont des extrapolations |
| Profondeur exploitable | min(épaisseur du régolithe, 3 m), couche de régolithe modélisée (Rajšić et al. 2026) [S39] | 1 m | 3 m | 0 | Les projets excavent sur 3 m [S22, S34]. L’épaisseur modélisée est d’au moins 2,5 m partout : le facteur vaudrait 0,75 à 1 en tout lieu et ne distingue pas les lieux, d’où un poids de 0 |
| Terrain | le plus bas du score de terrain praticable (part du cercle dont la pente est d’au plus 10°, à partir des pixels LOLA de 237 m : 30 % donne 0, 90 % donne 1) et du score de roches (couverture rocheuse Diviner : 0,5 % ou moins donne 1, 2 % ou plus donne 0) [S29, S54] | | | 30 | Un lieu riche mais accidenté n’est pas une cible ; retenir le score le plus bas évite qu’un lieu plat mais rocheux obtienne une bonne note. Une moyenne de cellule au-dessus de 2 % de roches signale des éjectas récents quelque part dans la cellule |
| Mesures au sol à proximité | qualité de la donnée ³He (titane Kaguya 1, remplissage par l’ensemble 0,5) × distance au site le plus proche où le ³He a été mesuré (1 à moins de 100 km, puis jusqu’à 0,3 à 1 500 km et au-delà) | | | 10 | Les lieux éloignés de tout sol mesuré, ou sur le remplissage plus grossier, sont décotés ; ce facteur n’augmente pas avec la teneur |
| Contact avec la Terre | longitude par rapport au point subterrestre : moins de 80° donne 1, de 80° à 100° donne 0,5, au-delà donne 0 | | | 10 | Une liaison radio directe avec la Terre évite un satellite relais |
| Ensoleillement | ensoleillement moyen, utilisé seulement au-delà de 60° de latitude | 40 % | 90 % | 5 | Près de l’équateur, l’ensoleillement est d’environ 50 % partout et ne départage pas les lieux |

**Données.** Depuis le 2026-12-20, Terrain utilise deux couches mesurées depuis l’orbite : la part des pixels LOLA de 237 m dont la pente est d’au plus 10°, et la couverture rocheuse Diviner (roches d’environ 1 m et plus) [S54]. Ce sont des moyennes sur des cellules de 0,25° (environ 7,6 km), et une base de pente de 474 m masque les blocs et les petits cratères : le terrain réel est plus accidenté. Là où la part praticable manque, Terrain utilise les cellules de pente moyenne. L’ensoleillement ne compte qu’au-delà de 60° de latitude (par construction, voir le tableau).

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
| Teneur C | valeur centrale {{model}} au site | section 2 |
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

**Ce que donne une machine de 100 t/h** (de jour seulement, valeurs par défaut) : environ 2,0 kg par an à {{med.tranq}} ppb, la médiane de la mer de la Tranquillité, 2,7 kg à 10 ppb et 5,4 kg à 20 ppb. Pour donner un ordre de grandeur, 10 000 litres par an, le plus gros achat annoncé, représentent environ 1,35 kg.

**Non pris en compte.** Coûts de lancement et d’acheminement, usure et réparation des machines, fonctionnement de nuit, poussière lunaire, ainsi que l’énergie et le coût du transport du produit vers la Terre. La libération mécanique (broyage ou agitation au lieu du chauffage) n’est pas modélisée : elle a fonctionné en laboratoire sur un simulant implanté en hélium, mais n’a pas été démontrée sur du vrai sol lunaire [S22].

### 11. Reproductibilité

- Le code (chaîne de traitement, jeu de données de calage et scripts) et les notes de recherche sur lesquelles repose chaque version sont publics sur https://github.com/no-donut-for-you/lunar-he3 . Chaque grille publiée indique dans son manifeste l’identifiant du modèle ({{model}}) et ses données d’entrée, et cette page donne les formules, les coefficients et les valeurs des sites nécessaires pour recalculer la carte centrale à partir des cartes d’entrée publiques.
- Avant le calcul de {{model}}, ses règles et le test qu’il devait réussir ont été écrits et enregistrés ; le résultat a été consigné ensuite, quel qu’il soit. Les versions antérieures restent téléchargeables sans modification (section 13).
- Toute modification des coefficients, des données d’entrée ou de la table de calage donne lieu à une nouvelle version du modèle et à une note datée expliquant ce qui a changé et pourquoi. Une modification des seuls fichiers de données, par exemple des cellules laissées vides, donne une nouvelle version des données (actuellement {{dataset}}) du même modèle.

### 12. Ce qui changerait cette carte

**Vérifications indépendantes.** Deux sols lunaires ont été laissés hors de l’ajustement et servent de test. Leur ³He découle des quantités de ⁴He et des rapports ³He/⁴He publiés.

| Site | ³He mesuré (ppb) | Valeur centrale de la carte (ppb) | Fourchette de la carte (ppb) | Dans la fourchette ? |
|---|---|---|---|---|
| Chang'e-5 (2020, océan des Tempêtes), Li et al. 2023 | 3,74 (2,53 à 4,56) | {{s.ce5.c}} | {{s.ce5.lo}} à {{s.ce5.hi}} | non évalué |
| Chang'e-5, Zhang et al. 2024 | 11,2 (environ 10,1 à 12,3) | {{s.ce5.c}} | {{s.ce5.lo}} à {{s.ce5.hi}} | non évalué |
| Chang'e-6 (2024, face cachée), Zhang et al. 2026 | {{s.ce6.m}} (σ_truth {{ce6.sig}}) | {{s.ce6.c}} | {{s.ce6.lo}} à {{s.ce6.hi}} | oui |

À Chang'e-6, la carte indique {{s.ce6.c}} ppb pour {{s.ce6.m}} mesurés, dans la fourchette affichée [S46] ; {{prevModel}} y indiquait {{p.s.ce6.c}} ppb. À Chang'e-5, les deux mesures publiées divergent d’un facteur trois environ : 3,7 ppb (Li et al. 2023) et 11,2 ppb (Zhang et al. 2024), toutes deux sur du sol brut mesuré de la même façon, mais sur des prélèvements différents [S32, S49]. **Comment Chang'e-5 est compté, partout sur ce site.** Un site avec deux valeurs publiées. Nous le comptons une fois et ne l’évaluons pas, ni dedans ni dehors, tant qu’une troisième mesure n’aura pas tranché entre les deux valeurs. Ce n’est pas non plus un test propre de {{model}}, car Zhang et al. (2023) ont entraîné leur carte du titane sur des sols de Chang'e-5. Les {{s.ce5.c}} ppb de la carte se situent entre les deux valeurs.

**Vent solaire sur la face cachée.** Zhang et al. (2026) trouvent dans le sol de Chang'e-6 environ 2,5 fois moins d’hélium que dans celui de Chang'e-5 mesuré par le même laboratoire, avec environ 2,8 fois moins d’ilménite, et rapportent que l’ilménite joue un rôle crucial dans la quantité d’hélium que contient le sol [S46, S49]. L’absence de supplément d’hélium sur la face cachée, malgré son surplus de vent solaire, est notre lecture de ces chiffres ; c’est pourquoi la carte n’a plus de terme de vent solaire propre à la face cachée depuis {{prevModel}}.

**Un test où la carte s’en sort mal.** Mesuré dans un même laboratoire, le sol de Chang'e-5 contient environ {{ce56.lab}} fois plus d’hélium que celui de Chang'e-6. Notre carte donne un rapport d’environ {{ce56.map}} ({{s.ce5.c}} contre {{s.ce6.c}} ppb). Elle montre moins de contraste entre ces deux sols que les mesures.

Ajouter la maturité du sol (OMAT de Kaguya) comme second indice n’a pas aidé lorsque cela a été testé sur une version antérieure : en terme linéaire, elle a augmenté l’erreur de validation par exclusion. Lisez les valeurs élevées des plaines de lave jeunes en gardant cela à l’esprit.

**Ce qui pourrait la changer ensuite.**

- Des instruments embarqués sur des atterrisseurs qui chauffent le sol et mesurent le gaz dégagé. Le spectromètre de masse MSOLO de la NASA, réservé par Magna Petra sur un atterrisseur d’ispace (désormais mission 4 ou ultérieure, prévue pour 2029), et la charge utile d’extraction d’Interlune, financée par la NASA, prévue sur un atterrisseur commercial en 2028 [S47, S53]. Des données sur sol chauffé testeraient aussi la courbe de libération et le facteur de captage (section 10).
- Des valeurs d’hélium 3 mesurées en laboratoire sur des échantillons rapportés : davantage de sol de Chang'e-5 et de Chang'e-6, et de futures missions de retour d’échantillons. Chang'e-7 et Chang'e-8 ne rapportent pas de sol.
- Davantage d’analyses de sols bruts à Apollo 12, 14 et 15, ainsi qu’à Luna 16 et 24, où la valeur mesurée repose sur peu de sols.

Ce qui ne la testera pas : Griffin-1 (pas avant janvier 2027) se pose près du pôle Sud, dans la zone au-delà de {{maxLat}}° où la carte ne donne aucune estimation de l’hélium 3. Et les caméras, en orbite ou sur un rover, comme celle d’Interlune sur Griffin-1, lisent le titane, l’indice même du modèle, et la maturité du sol : leurs estimations ne peuvent pas vérifier une carte bâtie sur le titane [S47].

Chaque nouvelle mesure est comparée à la carte publiée, et toute modification du modèle donne une nouvelle version (section 11).

### 13. Ce qui a changé dans {{model}}

{{model}} ({{modelDate}}) remplace {{prevModel}} ({{prevDate}}). Les règles ont été écrites et enregistrées avant le calcul, de même que le test qu’il devait réussir face à {{prevModel}} et face à un réajustement de {{prevModel}} sur les nouvelles valeurs (section 5). Ce qui a changé, et pourquoi :

- **Les valeurs mesurées servant de référence.** Des moyennes de sols bruts par site (T\*v2) remplacent les valeurs compilées par Slyuta et al. (2007), qui, à six sites Apollo et à Luna 20, ne sont pas des moyennes de sols bruts. Luna 16 et Luna 24 gardent les valeurs de Slyuta. Chaque site porte désormais sa propre incertitude de mesure, et les erreurs de {{prevModel}} sont recalculées sur les nouvelles valeurs (section 5).
- **Une relation ajustée entre sites.** He-3 = {{fx.c0}} + {{fx.c1}} × TiO₂, ajustée sur {{fitSoils}} sols bruts de {{fitSites}} sites Apollo pour que la pente vienne des différences entre sites. L’ajustement intra-site ({{fx.r0}} + {{fx.r1}} × TiO₂) est l’alternative déclarée et élargit la fourchette là où les deux divergent.
- **Une nouvelle carte du titane.** La moyenne de deux cartes du Multiband Imager de Kaguya (Yang et al. 2023 ; Zhang et al. 2023), à la place du mélange LROC WAC et Lunar Prospector. Toutes deux ont été entraînées sur des sols Apollo et Luna : les tests aux sites sont donc optimistes (section 5).
- **Valeurs plus basses dans les mers, plus élevées sur les hautes terres de la face cachée.** La médiane des hautes terres de la face cachée passe de {{p.med.far}} à {{med.far}} ppb. À Chang'e-6, la valeur centrale passe de {{p.s.ce6.c}} à {{s.ce6.c2}} ppb ({{s.ce6.m}} mesurés), et la fourchette y va de {{s.ce6.lo}} à {{s.ce6.hi}} ppb : elle contient désormais la mesure. Les fourchettes sont globalement plus étroites.
- **Le total reste à peu près le même.** {{t.central}} t en valeur centrale, contre {{p.t.central}} t pour {{prevModel}} sur la même zone, publié avec sa fourchette selon les relations, de {{t.rangeLo}} à {{t.rangeHi}} t. Le total haut passe de {{p.t.high}} à {{t.high}} t.
- **Le plancher** est désormais la plus basse moyenne de station mesurée sur un site d’alunissage ({{floor}} ppb, Apollo 16, station 11), et non plus une hypothèse.
- **Détail de la face visible.** La carte à 400 m utilise elle aussi la nouvelle formule, et ses valeurs ont donc changé avec elle.
- **Inchangé.** Ni terme de maturité, ni terme de vent solaire.

**Version {{dataset}} des données (22 décembre 2026) : le même modèle sur une carte plus petite.** La formule, les tests, les scores et toutes les valeurs lues sur les cartes Kaguya sont inchangés. Deux groupes de cellules de remplissage sont désormais vides :

- **La bande de 65° à 70° de latitude.** Les cartes Kaguya du titane s’arrêtent à {{maxLat}}°. Au-delà, les fichiers précédents utilisaient l’ensemble de produits de TiO₂, sans aucune carte Kaguya. Les valeurs les plus élevées de toute la carte s’y trouvaient, sur des sols de hautes terres pauvres en titane, et aucun sol rapporté ne peut les tester. Elles apparaissaient comme des points brillants près des pôles.
- **{{cut.cells}} cellules en deçà de {{maxLat}}°.** Dans les lacunes entre les orbites de Kaguya, une valeur de remplissage n’est désormais conservée que si elle ne dépasse pas de plus de {{cut.step}} ppb la plus haute valeur des cellules Kaguya situées à moins de {{cut.window}}° en latitude et en longitude. Les cellules retirées indiquaient jusqu’à {{cut.top}} ppb, alors qu’aucune cellule Kaguya à l’intérieur de cette distance n’indique plus de {{cut.around}}. Sur {{cut.filled}} cellules de remplissage, les {{cut.kept}} autres restent, signalées par le code qualité 1.

La partie retirée contenait environ {{cut.t}} t : le total central passe donc de {{cut.before}} à {{t.central}} t. La carte à 400 m de la face visible suit la même règle. À partir de cette version, le modèle ne change que si une nouvelle mesure ou une relecture externe le justifie.

**Versions.**

| | {{model}} ({{modelDate}}) | {{prevModel}} ({{prevDate}}) |
|---|---|---|
| Valeurs mesurées servant de référence | moyennes de sols bruts par site (T\*v2) | Slyuta et al. (2007) |
| Relation centrale | inter-sites, {{fx.c0}} + {{fx.c1}} × TiO₂ | titane seul, ajustée sur 9 valeurs de sites |
| Titane utilisé | moyenne du Multiband Imager de Kaguya | mélange LROC WAC et Lunar Prospector |
| Fourchette | centrale ± 1,645 s, plancher de {{floor}} ppb | écart entre trois versions élargi d’une largeur fixe, plancher de {{p.floor}} ppb |
| Au-delà de {{maxLat}}° de latitude | vide dans toutes les couches | valeurs jusqu’à 70°, vide au-delà |
| Erreur, exclusion d’un site, nouvelles valeurs | {{looB}} ppb | {{p.loo}} ppb |
| Score d’intervalle, 10 tests, nouvelles valeurs | {{score}} | {{p.score}} |
| Valeur centrale à Chang'e-6 ({{s.ce6.m}} mesurés) | {{s.ce6.c2}} ppb, fourchette de {{s.ce6.lo}} à {{s.ce6.hi}} | {{p.s.ce6.c}} ppb, fourchette de {{p.s.ce6.lo}} à {{p.s.ce6.hi}} |
| Médiane de la mer de la Tranquillité | {{med.tranq}} ppb | {{p.med.tranq}} ppb |
| Total, 3 premiers mètres, en deçà de {{maxLat}}° (bas, central, haut) | {{t.low}}, {{t.central}}, {{t.high}} t | {{p.t.low}}, {{p.t.central}}, {{p.t.high}} t |
| Fichiers | [downloads/lha-1.3.2](/downloads/lha-1.3.2/SHA256SUMS) ; versions précédentes des données [1.3.1](/downloads/lha-1.3.1/SHA256SUMS) et [1.3](/downloads/lha-1.3/SHA256SUMS), conservées sans modification | [downloads/lha-1.2](/downloads/lha-1.2/SHA256SUMS) et [downloads/lha-1.1](/downloads/lha-1.1/SHA256SUMS), conservés sans modification |

Le tableau des prévisions conserve toutes les valeurs avec lesquelles il a été enregistré. Les valeurs de {{model}} ont été enregistrées comme seconde série le 22 décembre 2026, à côté de la première, issue d’un modèle antérieur. Chaque série est évaluée comme une prévision de son propre modèle, et les valeurs des autres versions ne sont affichées qu’à titre de comparaison.

## Sources

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 à 167. https://doi.org/10.1177/0309133314567585 (prépublication https://arxiv.org/abs/1410.6865)
- **S2** Fegley, B. et Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. Dans *Resources of Near-Earth Space*, University of Arizona Press. Cité via S1.
- **S4** Wittenberg, L. J., Santarius, J. F. et Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 à 178. https://doi.org/10.13182/FST86-A24972
- **S5** Fa, W. et Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 à 23. https://doi.org/10.1016/j.icarus.2007.03.014
- **S6** Fa, W. et Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 à 4009. https://doi.org/10.1007/s11434-010-4198-9
- **S7** Johnson, J. R., Swindle, T. D. et Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 à 388. https://doi.org/10.1029/1998GL900305
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth’s plasmasheet. *Annales Geophysicae* 25, 2037 à 2044. https://doi.org/10.5194/angeo-25-2037-2007
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. et Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 à 325. https://doi.org/10.1016/j.icarus.2016.08.012
- **S8** NASA Science (2008). The Moon and the magnetotail (« takes about six days to cross », soit environ six jours pour la traverser). https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail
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
- **S47** Instruments d’Interlune : caméra multispectrale sur le rover FLIP d’Astrolab, à bord de Griffin-1 d’Astrobotic (Astrolab, 2025-08-05), https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; charge utile financée par la NASA sur un atterrisseur commercial en 2028 (Interlune, 2026-05-04), https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1 : pas avant janvier 2027 (NASA et Voyager, fin 2026, via Wikipédia, consulté le 2026-12-19 ; la dernière mise à jour d’Astrobotic, du 2025-10-24, donnait une fenêtre en juillet 2026), https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). Presence of non-solar derived krypton and xenon unveiled by Chang'e-5 lunar soils. *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. Neuf sous-échantillons de sol prélevé par Chang'e-5 : ³He de 11,2 ppb, notre calcul à partir du ⁴He (19,85 ± 2,1) × 10⁻² cm³ STP/g et du ³He/⁴He (4,20 ± 0,02) × 10⁻⁴.
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 à 7432. https://doi.org/10.1016/j.gca.2009.09.013. ³He/⁴He du vent solaire (4,64 ± 0,09) × 10⁻⁴.
- **S51** Li, C. et al. (2022). *National Science Review* 9, nwab188. https://doi.org/10.1093/nsr/nwab188. TiO₂ du sol brut de Chang'e-5 : environ 5,0 % en masse (XRF, tableau 1).
- **S52** Li, C. et al. (2024). *National Science Review* 11, nwae328. https://doi.org/10.1093/nsr/nwae328. Sols prélevés par Chang'e-6 : 2,7 % en masse de TiO₂ (tableau 2) ; basalte local 5,08 % en masse.
- **S53** Conférence de résultats du premier trimestre de l’exercice 2026 d’ispace (2026-08-12) : la charge utile de Magna Petra passe de la mission 3 (désormais 2028) à la mission 4 ou ultérieure (2029). https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Data: Diviner rock abundance, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, with the local-slope correction of Bandfield et al. (2016).
- **S55** Yang, C. et al. (2023). *Nature Communications* 14, 7554. Cartes d’éléments du Multiband Imager de Kaguya par apprentissage profond. https://doi.org/10.1038/s41467-023-43358-0. Carte de TiO₂ utilisée : la version sans les sols de Chang'e-5, figshare https://doi.org/10.6084/m9.figshare.24081438
- **S56** Zhang, L. et al. (2023). *Icarus* 397, 115505. https://doi.org/10.1016/j.icarus.2023.115505. Carte de TiO₂ du Multiband Imager de Kaguya, calée sur des sols d’Apollo, de Luna et de Chang'e-5. Données : https://doi.org/10.5281/zenodo.7264329
- **S57** Eugster, O. et al. (1975). Proceedings of the 6th Lunar Science Conference, 1989 à 2007. Sol brut de Luna 20, une seule aliquote : 2,33 ppb de ³He.
- **S58** Jeu de données de calage par échantillon d’Helunar (2026) : 685 analyses d’hélium publiées sur 106 échantillons, issues de 32 articles, avec stations, transcription et corrections, dans data/calibration/ de https://github.com/no-donut-for-you/lunar-he3 . Chimie des sols d’après le Handbook of Lunar Soils (Morris et al. 1983, JSC 19069), https://www.lpi.usra.edu/lunar/samples/LunarSoils.pdf
- **S63** NASA Lunar Sample Compendium (Meyer, 2010), échantillon 74220, le sol orange d’Apollo 17 : de 66 à 84 % de verre orange, de 7 à 29 % de verre noir, au plus 0,3 % de grains d’ilménite, et un indice d’exposition (Is/FeO) de 1, soit un sol extrêmement immature. https://curator.jsc.nasa.gov/lunar/lsc/74220.pdf

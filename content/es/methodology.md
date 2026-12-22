---
id: methodology
title: "Cómo se hace el mapa"
lang: es
status: draft
updated: 2026-12-22
model: "{{model}}"
---

# Cómo se hace el mapa

## La versión corta

Nadie ha medido el helio-3 en toda la Luna. Para poner a prueba el mapa se usan valores de laboratorio de {{fitN}} lugares de alunizaje de las misiones Apolo y Luna, todos en la cara que mira hacia la Tierra. También se han medido suelos del Chang'e-5 y del Chang'e-6, y quedan fuera del ajuste. En el resto de la Luna, estimamos.

Nuestro modelo, {{model}}, lee el helio-3 a partir de una sola pista: el titanio, cartografiado desde la órbita. Los suelos ricos en ilmenita, el mineral de titanio, son los que mejor retienen el helio. La relación entre titanio y helio-3 se ajusta con {{fitSoils}} suelos de {{fitSites}} lugares del Apolo. El titanio ahora proviene de dos mapas hechos con la nave japonesa Kaguya.

En {{model}} cambió aquello con lo que comparamos. Las versiones anteriores se evaluaban frente a valores por lugar recopilados en 2007, que en la mayoría de los lugares del Apolo son más altos que los suelos medidos allí. {{model}} usa la media de las mediciones de suelo publicadas en cada lugar. Con esos valores, el mapa anterior, {{prevModel}}, marca demasiado alto casi en todas partes.

¿Cuánto puede equivocarse? En los {{fitN}} lugares de alunizaje, dejando fuera del ajuste un lugar cada vez (los tres de las misiones Luna nunca entran en él), el mapa se desvía unos {{looB1}} ppb. En el Chang'e-6, el único lugar nuevo que podemos evaluar, se desvía {{e.ce6}} ppb. En el Chang'e-5 dos mediciones publicadas no coinciden (3,7 y 11,2 ppb), así que no lo evaluamos hasta que una tercera lo resuelva.

Qué significa el rango: en la misma prueba, cada uno de los {{fitN}} lugares y el Chang'e-6 quedaron dentro de su rango. Nueve lugares no bastan para saber con qué frecuencia acierta un rango de este tipo, así que léelo como un intervalo probable, no como una certeza. El extremo inferior del rango nunca baja de {{floor}} ppb, la media por estación más baja medida, en el Apolo 16. Por encima de {{maxLat}}° de latitud, donde terminan los mapas de titanio, el mapa no muestra nada.

## Descripción técnica

### 1. Qué se cartografía

| Magnitud | Símbolo | Unidad |
|---|---|---|
| Concentración de ³He en el regolito superior mezclado | C | ppb en masa (ng/g) |
| Extremo inferior y superior del rango | C_low, C_high | ppb en masa |
| Incertidumbre de una sigma del valor central | s | ppb en masa |
| Código de calidad (qué fuente de titanio) | Q | 0, 1 (vacío por encima de {{maxLat}}°) |
| Relación alternativa declarada (ajuste dentro de cada lugar) | C_A | ppb en masa |
| ³He por unidad de área hasta 3 m de profundidad | I | g/m² (1 g/m² = 1 t/km²) |
| Inventario en una región | M = Σ I · A_cell | toneladas |

### 2. Modelo {{model}}

LHA-1 partió de la estructura de Fa y Jin (2007) [S5] y de Johnson et al. (1999) [S7]: el ³He aumenta linealmente con el TiO₂. Desde la versión 1.2, el mapa central no tiene término de fluencia de viento solar. {{model}} mantiene esa forma y cambia tres cosas: los valores con los que se evalúa, el mapa de titanio y la manera de ajustar la relación (sección 13).

**Paso 1. Titanio, T (% en peso).** La media de dos mapas de TiO₂ del Multiband Imager de Kaguya, usados tal como se publicaron: Yang et al. (2023), la versión de figshare sin suelos del Chang'e-5, y Zhang et al. (2023) [S55, S56]. Ambos cubren de 65° S a 65° N, y el mapa de helio-3 termina ahí. Entre una órbita y otra, los dos mapas tienen huecos estrechos. Esos huecos se rellenan con un conjunto de seis productos de TiO₂, con su propia incertidumbre, pero solo donde el valor de relleno no supera en más de {{cut.step}} ppb de helio-3 a la celda de Kaguya con el valor más alto situada a {{cut.window}}° o menos en latitud y longitud; las demás celdas de los huecos quedan vacías. El código de calidad indica qué fuente usa cada celda: 0 = media de Kaguya, 1 = relleno con el conjunto. La incertidumbre del titanio que se usa en el rango es de {{sigT}} % en peso a 0,25°. Por encima de {{maxLat}}° de latitud, todas las capas de helio-3, incluido el código de calidad, están vacías.

Hasta la versión de datos 1.3.1, el conjunto también rellenaba la franja de 65° a 70° de latitud. Daba valores altos falsos en suelo de tierras altas pobre en titanio, así que la quitamos (sección 13).

Sus autores entrenaron los dos mapas de Kaguya con suelos de las misiones Apolo y Luna traídos a la Tierra, y Zhang et al. (2023) también con suelos del Chang'e-5. Así que en los {{fitN}} lugares de alunizaje el titanio no es una lectura independiente. El Chang'e-6 es el único lugar donde sí lo es (sección 5).

**Paso 2. La relación entre titanio y helio-3.** Se ajusta con {{fitSoils}} suelos totales de {{fitSites}} lugares del Apolo, con un intercepto por lugar (un modelo mixto). La pendiente sale de las diferencias entre las medias de los lugares, que es la escala a la que trabaja el mapa (una pendiente entre lugares, o de Mundlak) [S58]:

```
C = {{fx.c0}} + {{fx.c1}} · T
```

Dentro de un mismo lugar la pendiente es menor ({{fx.bw}}). La dispersión de las medias de los lugares alrededor de la recta es τ = {{tau}} ppb. Los lugares de Luna no entran en el ajuste, porque el conjunto de datos no tiene para ellos helio total ni química del suelo muestra por muestra; se evalúan igual que los del Apolo (sección 5).

**Paso 3. Relaciones alternativas.** Se conservan otros tres ajustes defendibles a los mismos suelos:

| Relación | Fórmula | Uso |
|---|---|---|
| Entre lugares, {{model}} (central) | {{fx.c0}} + {{fx.c1}}·T | Mapa central |
| Dentro de cada lugar (intercepto aleatorio, REML) | {{fx.r0}} + {{fx.r1}}·T | Alternativa declarada, capa he3_alt_a; amplía el rango y da el extremo superior del rango de totales |
| Combinado, una sola recta para todos los suelos | {{fx.p0}} + {{fx.p1}}·T | Sensibilidad |
| Solo medias por lugar | {{fx.o0}} + {{fx.o1}}·T | Sensibilidad |

La relación central se fijó antes de la corrida y tiene el menor error cuando se deja fuera un lugar de alunizaje cada vez ({{looB}} ppb, frente a {{alt.reml.loo}} del ajuste dentro de cada lugar). El ajuste dentro de cada lugar tiene la mejor puntuación de intervalo ({{alt.reml.score}} frente a {{score}}), y por eso fija el extremo superior del rango de totales (sección 4).

**Paso 4. Rango.** En cada celda:

```
s²     = τ² + Var(a + b·T) + b²·σ_T² + s_struct²
C_low  = max({{floor}}, C - 1.645·s)
C_high = C + 1.645·s
```

Var(a + b·T) es la incertidumbre de la recta ajustada en ese valor de titanio, σ_T la incertidumbre del titanio, y s_struct = |C_A - C| / 1,645 añade la diferencia con la relación alternativa donde las dos no coinciden. La s de una sigma se publica como he3_sigma.

**El piso, {{floor}} ppb,** es la media por estación más baja medida en un lugar de alunizaje (Apolo 16, estación 11). Sin él, el extremo inferior llegaría a 0 ppb en la mayor parte de las tierras altas, un valor que ningún suelo lunar ha mostrado. El extremo inferior queda en el piso en el {{floorArea}} % del área cartografiada, y el piso aporta el {{floorShare}} % del total bajo (sección 4).

**Paso 5. Madurez.** Fa y Jin (2007) y Johnson et al. (1999) incluyen la madurez del suelo. No teníamos ningún coeficiente publicado, así que {{model}} deja fuera la madurez. El mapa de madurez óptica (OMAT) se muestra como una capa aparte, solo como contexto.

**Paso 6. Indicadores.**
- Los valores por encima de 18 ppb se marcarían como extrapolación, y ningún suelo total medido lo supera [S58]. Con {{model}} ninguna celda llega a ese valor.
- Por encima de {{maxLat}}° de latitud todas las capas de helio-3 están vacías: en las cuadrículas, los GeoTIFF, las teselas del mapa y las descargas. Ahí terminan los mapas de titanio de Kaguya, no hay muestras y nadie sabe si el suelo polar muy frío retiene helio adicional (sección 8). Los totales corresponden a la Luna por debajo de {{maxLat}}°.

### 3. Datos de entrada

La cuadrícula de análisis es de 0,25° (1440 × 720 celdas), en proyección cilíndrica simple, sobre la esfera lunar de la IAU de 1737,4 km de radio, con longitud positiva hacia el este de -180° a 180°. Una celda mide unos 7,6 km en el ecuador.

| Dato | Conjunto de datos | Resolución nativa y cobertura | Crédito |
|---|---|---|---|
| TiO₂ % en peso (dato para el He-3) | TiO₂ del Multiband Imager de Kaguya, Yang et al. (2023), figshare 24081438 [S55] | 59 m, leído a 237 m, de 65° S a 65° N | Yang et al.; JAXA/SELENE |
| TiO₂ % en peso (dato para el He-3) | TiO₂ del Multiband Imager de Kaguya, Zhang et al. (2023), Zenodo 7264329 [S56] | 59 m, leído a 237 m, de 65° S a 65° N | Zhang et al.; JAXA/SELENE |
| TiO₂ % en peso (solo relleno en los huecos entre órbitas) | Conjunto de seis productos de TiO₂: los dos anteriores, LROC WAC (Sato et al. 2017) [S26], Lunar Prospector (Prettyman et al. 2006) [S28], Clementine y el rasgo de Christiansen de Diviner | 0,25° | ver el README de la versión |
| TiO₂ % en peso (capa de titanio que se muestra en el mapa) | LROC WAC TiO₂ (Sato et al. 2017) [S26]. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/ | 400 m, de 70° S a 70° N | NASA/GSFC/Arizona State University |
| FeO y madurez (capas de contexto) | FeO y madurez óptica del Multiband Imager de Kaguya (Lemelin et al.) [S27]. https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/ | 0,25°, de 50° S a 50° N | JAXA/SELENE; alojado por USGS Astrogeology |
| Mapa base | Mosaico global LROC WAC, 64 píxeles por grado [S30] | unos 474 m, global | NASA/GSFC/Arizona State University |
| Altura, pendiente | Registro de datos en cuadrícula LOLA LDEM_64 [S29] | unos 474 m, global | Equipo científico LOLA, NASA/GSFC |
| Luz solar, sombra permanente | Mapas LOLA de iluminación media y de regiones en sombra permanente (Mazarico et al. 2011) [S31]. https://imbrium.mit.edu/EXTRAS/ILLUMINATION/ | fuente de 240 m, promediada a unos 950 m, a partir de 65° hacia los polos | NASA/GSFC |
| Temperatura | Máximas y mínimas bolométricas de Diviner (Williams et al. 2017) [S45] | 0,5°, global | NASA/GSFC/UCLA |
| Valores de calibración | Análisis de ³He publicados en suelo total, estación por estación (sección 5) [S58] | puntual | ver sección 5 |

**Producto de detalle de la cara visible (he3_fine).** Un segundo mapa de helio-3 usa el mismo modelo ({{model}}, los mismos coeficientes, sin reajustar) con la media del titanio de Kaguya a unos 400 m (1/76°) en vez de 0,25°. Cubre de 60° S a 60° N y de 90° O a 90° E, los mares de la cara visible donde miran las empresas lunares. El recuadro no tiene máscara de mares, así que también se calculan las tierras altas que contiene. El atlas lo dibuja cuando acercas el mapa ahí. Los informes y la selección de lugares siguen tomando sus cifras de la cuadrícula de 0,25°. Su media es de {{fine.mean}} ppb. Promediado de nuevo a celdas de 0,25°, coincide con la cuadrícula publicada con menos de 0,5 ppb de diferencia en el {{fine.share}} % de las celdas. Se puede descargar aparte en la página de datos (he3_fine y sus capas de rango), fuera del zip por su tamaño. Sus límites:

- La incertidumbre no es menor. El rango sigue siendo el de {{model}}, con el piso de {{floor}} ppb; la incertidumbre del titanio es de {{sigTFine}} % en peso a esta escala. Un píxel de 400 m no tiene un error de 400 m.
- El ajuste usó medias por estación. Aplicarlo a píxeles de 400 m supone que el helio-3 sigue al titanio igual en las dos escalas; nada lo comprueba todavía.
- No hay término de madurez, así que los cráteres recientes, que guardan menos helio, no se penalizan. A 400 m esto pesa más que a 7,6 km.
- Los valores por encima de 18 ppb son extrapolación, como en el mapa principal. Un píxel suelto muy brillante es más probablemente un error del mapa de titanio que un suelo rico.
- La comprobación del mapa de 0,25° en el Chang'e-6 sigue valiendo igual.

### 4. De la concentración al inventario

Los núcleos de perforación del Apolo muestran gases implantados en niveles más o menos constantes en los 2 a 3 m superiores, porque los pequeños impactos remueven el suelo sin cesar [S1, S2]. Todos los diseños de minería publicados también trabajan hasta 3 m [S22, S34]. Para el inventario, el atlas usa:

```
I [g/m²] = C [ppb] × 1e-9 × ρ × d
ρ = 1,660 kg/m³ (Carrier et al. 1991, via Crawford 2015) [S33, S1]
d = 3 m
```

Esto da unos 5 mg/m² por ppb (5 kg por km² por ppb). Con la mediana de Mare Tranquillitatis ({{med.tranq}} ppb) son unos {{kg.tranq}} kg por km²; con 20 ppb, las estimaciones de modelos publicadas más altas [S1, S5], son unos 100 kg por km².

**Resultados ({{model}}, 3 m superiores).**

| Zona | Mediana de ³He (ppb) | Suelo medido en la zona (ppb) |
|---|---|---|
| Mare Tranquillitatis | {{med.tranq}} | Apolo 11: {{s.a11.m}}, media de suelos totales [S58] |
| Oeste de Oceanus Procellarum | {{med.proc}} | Chang'e-5: 3,7 y 11,2, dos estudios [S32, S49] |
| Tierras altas de la cara oculta | {{med.far}} | ninguno |

Total hasta 3 m para la Luna por debajo de {{maxLat}}° de latitud, sumado en las capas baja, central y alta: unas {{t.low}} t en la baja, {{t.central}} t en la central y {{t.high}} t en la alta. Como comparación, Fa y Jin (2007) dan unas 650.000 t para toda la Luna [S5]. Por encima de {{maxLat}}° el mapa no tiene estimación, así que no da ningún total allí.

- **El total central depende de la relación.** Con las relaciones defendibles de la sección 2, el total central va de {{t.rangeLo}} t (entre lugares, el mapa central) a {{t.rangeHi}} t (dentro de cada lugar); las medias por lugar solas dan {{t.siteOls}} t.
- **Dejando fuera un lugar a la vez,** el total central va de {{t.lsoLo}} a {{t.lsoHi}} t con la relación central y de {{t.lsoRemlLo}} a {{t.lsoRemlHi}} t con la de dentro de cada lugar. Seis lugares del Apolo no fijan un total global con más precisión que eso, y estas dispersiones no incluyen los errores de los mapas de titanio.
- **La baja y la alta son sumas del extremo propio de cada celda,** así que no son el rango del total: ponen todas las celdas a la vez en su extremo del 5 % o del 95 %.
- Alrededor del {{highland}} % del total central está en celdas con poco titanio (TiO₂ por debajo del 2 % en peso, sobre todo tierras altas). Allí el valor depende sobre todo del intercepto del ajuste.
- El total bajo depende del piso de {{floor}} ppb (sección 2, paso 4): aporta el {{floorShare}} % de él. Sin piso, el total bajo sería de unas {{t.lowNoFloor}} t.

Decisiones que cambian el total:
- Una densidad que varía con la profundidad (perfil de Carrier) da 5440 kg por m² de columna hasta 3 m en lugar de 4980, alrededor de un 9 % más [S33].
- El regolito completo tiene más de 3 m de espesor: unos 4 a 8 m en los mares (4,4 a 8,1 m) y unos 10 m en las tierras altas [S23], o unos 4 m y 6 m en un mapa de 2026 basado en cráteres [S39]. Contar toda la profundidad aumentaría los totales, sobre todo en las tierras altas.

Por eso los totales globales publicados difieren unas cuatro veces (sección 7). El atlas da totales solo hasta 3 m, y lo indica.

### 5. Calibración y validación

**Datos.** Para cada lugar del Apolo, el valor medido es la media de los análisis totales publicados de suelos de superficie y de zanja, estación por estación, promediada luego entre las estaciones (lo llamamos T\*v2) [S58]. Se dejan fuera los núcleos, las fracciones por tamaño, los separados minerales y las filas de promedios, y también un análisis del Apolo 11 publicado sin la corrección de discriminación. Luna 20 usa el único análisis total publicado (Eugster et al. 1975) [S57]. Luna 16 y Luna 24 conservan los valores recopilados por Slyuta et al. (2007), porque no hay otro valor total disponible [S23]. Cada lugar lleva su propia incertidumbre de medición, σ_truth. El valor del mapa en un lugar es el modelo promediado sobre las mismas estaciones, de modo que el mapa y la medición cubren el mismo terreno. Una celda de 0,25° del he3.tif descargable cubre un área más amplia y puede diferir (Apolo 11: {{a11.cell}} ppb en su celda, {{s.a11.c}} aquí).

**Por qué cambiaron los valores medidos.** Las versiones anteriores se evaluaban frente a Slyuta et al. (2007), una selección recopilada de estudios anteriores. En seis lugares del Apolo y en Luna 20 esos valores no son medias de suelo total; en el Apolo 11, el valor de 15,1 ppb está por encima de 10 de los 11 análisis totales del suelo 10084.

| Lugar | Valor anterior (Slyuta 2007) | Media de suelo total, T\*v2 (ppb) | σ_truth (ppb) |
|---|---|---|---|
| Apolo 11 | {{s.a11.old}} | {{s.a11.m}} | {{s.a11.sig}} |
| Apolo 12 | {{s.a12.old}} | {{s.a12.m}} | {{s.a12.sig}} |
| Apolo 14 | {{s.a14.old}} | {{s.a14.m}} | {{s.a14.sig}} |
| Apolo 15 | {{s.a15.old}} | {{s.a15.m}} | {{s.a15.sig}} |
| Apolo 16 | {{s.a16.old}} | {{s.a16.m}} | {{s.a16.sig}} |
| Apolo 17 | {{s.a17.old}} | {{s.a17.m}} | {{s.a17.sig}} |
| Luna 16 | {{s.l16.old}} | {{s.l16.m}} (Slyuta, sin cambios) | {{s.l16.sig}} |
| Luna 20 | {{s.l20.old}} | {{s.l20.m}} (Eugster et al. 1975, un análisis) | {{s.l20.sig}} |
| Luna 24 | {{s.l24.old}} | {{s.l24.m}} (Slyuta, sin cambios) | {{s.l24.sig}} |
| Chang'e-6 (prueba, nunca ajustado) | {{s.ce6.old}} | {{s.ce6.m}} | {{s.ce6.sig}} |

Apolo 12, 14 y 15 se basan en pocos suelos o en un solo laboratorio.

**El mapa frente a los {{fitN}} lugares ({{model}}, tal como se publica).**

| Lugar | ³He medido (ppb) | Valor central del mapa (ppb) | Rango del mapa (ppb) | TiO₂ del mapa (% en peso) | ¿Dentro del rango? |
|---|---|---|---|---|---|
| Apolo 11 | {{s.a11.m}} | {{s.a11.c}} | {{s.a11.lo}} a {{s.a11.hi}} | {{s.a11.ti}} | sí |
| Apolo 12 | {{s.a12.m}} | {{s.a12.c}} | {{s.a12.lo}} a {{s.a12.hi}} | {{s.a12.ti}} | sí |
| Apolo 14 | {{s.a14.m}} | {{s.a14.c}} | {{s.a14.lo}} a {{s.a14.hi}} | {{s.a14.ti}} | sí |
| Apolo 15 | {{s.a15.m}} | {{s.a15.c}} | {{s.a15.lo}} a {{s.a15.hi}} | {{s.a15.ti}} | sí |
| Apolo 16 | {{s.a16.m}} | {{s.a16.c}} | {{s.a16.lo}} a {{s.a16.hi}} | {{s.a16.ti}} | sí |
| Apolo 17 | {{s.a17.m}} | {{s.a17.c}} | {{s.a17.lo}} a {{s.a17.hi}} | {{s.a17.ti}} | sí |
| Luna 16 | {{s.l16.m}} | {{s.l16.c}} | {{s.l16.lo}} a {{s.l16.hi}} | {{s.l16.ti}} | sí |
| Luna 20 | {{s.l20.m}} | {{s.l20.c}} | {{s.l20.lo}} a {{s.l20.hi}} | {{s.l20.ti}} | sí |
| Luna 24 | {{s.l24.m}} | {{s.l24.c}} | {{s.l24.lo}} a {{s.l24.hi}} | {{s.l24.ti}} | sí |

Los lugares del Apolo están en el ajuste, así que esta no es la prueba justa. La prueba justa es la de dejar un lugar fuera, más abajo.

**{{prevModel}}, evaluado con los valores nuevos.** El valor del mapa es el de {{prevModel}} tal como se publicó, así que solo cambia el valor medido. {{prevModel}} se ajustó con los valores anteriores, que eran demasiado altos en los lugares situados en mares; frente a las medias de suelo total, marca de más casi en todas partes. En esta sección, los errores con signo son el valor del mapa menos el medido; el marcador de predicciones usa el valor medido menos el del mapa.

| Lugar | Mapa {{prevModel}} (ppb) | Error frente al valor anterior | Error frente al valor nuevo |
|---|---|---|---|
| Apolo 11 | {{p.s.a11.c}} | {{p.eOld.a11}} | {{p.e.a11}} |
| Apolo 12 | {{p.s.a12.c}} | {{p.eOld.a12}} | {{p.e.a12}} |
| Apolo 14 | {{p.s.a14.c}} | {{p.eOld.a14}} | {{p.e.a14}} |
| Apolo 15 | {{p.s.a15.c}} | {{p.eOld.a15}} | {{p.e.a15}} |
| Apolo 16 | {{p.s.a16.c}} | {{p.eOld.a16}} | {{p.e.a16}} |
| Apolo 17 | {{p.s.a17.c}} | {{p.eOld.a17}} | {{p.e.a17}} |
| Luna 16 | {{p.s.l16.c}} | {{p.eOld.l16}} | {{p.e.l16}} |
| Luna 20 | {{p.s.l20.c}} | {{p.eOld.l20}} | {{p.e.l20}} |
| Luna 24 | {{p.s.l24.c}} | {{p.eOld.l24}} | {{p.e.l24}} |
| Chang'e-6 | {{p.s.ce6.c}} | {{p.eOld.ce6}} | {{p.e.ce6}} |

**Dejar un lugar fuera.** Cada uno de los {{fitN}} lugares de alunizaje se predice con un ajuste sin él, reajustando todos los anchos; el Chang'e-5 y el Chang'e-6 nunca se ajustan. La puntuación es la puntuación de intervalo media al nivel del 90 % (Gneiting y Raftery 2007: el ancho más 20 veces cualquier fallo; cuanto más baja, mejor) en los {{fitN}} lugares y el Chang'e-6, con cada rango ampliado por la σ_truth del lugar para que un valor medido con ruido no cuente como fallo. Las reglas y la prueba se registraron antes de la corrida.

| Modelo, producto de 0,25° | Error, dejando un lugar fuera | Puntuación de intervalo, 10 pruebas | Igual, sin el Chang'e-6 | Error en el Chang'e-6, mapa menos medición |
|---|---|---|---|---|
| {{model}} | {{looB}} ppb | {{score}} | {{score9}} | {{ce6.err}} ppb |
| {{prevModel}}, tal como se publicó | {{p.loo}} ppb | {{p.score}} | {{p.score9}} | {{p.ce6.err}} ppb |
| Fórmula de {{prevModel}} reajustada con los valores nuevos | {{rf.loo}} ppb | {{rf.score}} | {{rf.score9}} | fuera de su rango |

En el producto de 400 m de la cara visible, la puntuación de intervalo es {{scoreFine}} ({{score9Fine}} sin el Chang'e-6).

**Qué tan seguros estamos.**
- **La mejora frente a {{prevModel}} es clara.** Evaluado del mismo modo con los valores nuevos, {{model}} es mejor en todos los resúmenes: un error menor al dejar fuera cada lugar ({{looB}} frente a {{p.loo}} ppb), una mejor puntuación de intervalo ({{score}} frente a {{p.score}}) y un error mucho menor en el Chang'e-6 ({{ce6.err}} frente a {{p.ce6.err}} ppb).
- **La mejora frente a un reajuste de {{prevModel}} depende del Chang'e-6.** Solo en los {{fitN}} lugares de Apolo y Luna, el reajuste puntúa mejor que {{model}} a 0,25° ({{rf.score9}} frente a {{score9}}). {{model}} queda por delante ({{score}} frente a {{rf.score}}, una diferencia de {{margin}}) solo porque el rango del reajuste en el Chang'e-6 no contiene la medición. El producto de 400 m de la cara visible de {{model}} obtiene {{scoreFine}} con el Chang'e-6 y {{score9Fine}} sin él, por delante de las puntuaciones del reajuste a 0,25° ({{rf.score}} y {{rf.score9}}).
- **Los mapas de titanio aprendieron de estos lugares.** Los dos mapas de Kaguya se entrenaron con suelos de Apolo y Luna traídos a la Tierra, así que las pruebas en los {{fitN}} lugares no son independientes en cuanto al titanio, y las puntuaciones de arriba favorecen al modelo. El Chang'e-6 es la única prueba limpia, y es un solo punto.
- **Nueve lugares no pueden mostrar que un rango del 90 % sea de verdad del 90 %.** Sin la incertidumbre de medición, el rango contiene {{cov.ns}} de {{cov.nsN}} lugares a 0,25° y {{cov.fineNs}} de {{cov.fineNsN}} en el detalle de 400 m. Nueve de nueve es compatible con cualquier rango que en realidad acierte desde alrededor del 66 % hasta el 100 % de las veces. La dispersión entre lugares τ se basa en {{fitSites}} lugares.
- **El rango del Chang'e-6 tiene dos versiones.** El mapa publica allí de {{s.ce6.lo}} a {{s.ce6.hi}} ppb. Para la evaluación lo ampliamos con la propia incertidumbre de la medición ({{ce6.sig}} ppb), lo que da de {{ce6.sLo}} a {{ce6.sHi}} ppb. El intervalo más amplio se usa solo para evaluar.
- **Sin el vidrio naranja del Apolo 17.** Reajustar sin el suelo de vidrio volcánico naranja 74220 da la misma elección y el mismo resultado: puntuación de intervalo {{shorty.score}}, total central {{t.shorty}} t (de {{t.shorty}} a {{t.shortyHi}} t según la relación).

**Qué significa esto, en palabras simples.**
- Dejándolos fuera del ajuste, el mapa se desvía unos {{looB1}} ppb en los {{fitN}} lugares de alunizaje. En el Chang'e-6, el único lugar nuevo que podemos evaluar, se desvía {{e.ce6}} ppb.
- Los {{fitN}} lugares están en la cara visible, en latitudes bajas a medias, y casi todos en mares. Nada calibra la cara oculta ni los polos.
- El mapa compara un promedio sobre las estaciones de un lugar de alunizaje con unos pocos gramos de cada estación.
- Los valores de suelo total ocultan fuertes efectos del tamaño de grano. La mayor parte del helio está en granos de menos de 100 µm. En un suelo del Apolo 17, el ³He baja de 8,8 ppb en la fracción más fina a 1,0 ppb en los granos gruesos [S24].
- Un geólogo del programa Apolo ha sostenido que las muestras perdieron helio durante la recolección y el almacenamiento, así que los valores de laboratorio serían demasiado bajos, quizá hasta en un 40 % [S1]. Nadie ha medido esa pérdida. Si es real, la calibración y todos los valores del mapa también son demasiado bajos.

**Fuera del ajuste.** Los suelos del Chang'e-5 (Oceanus Procellarum, 2020) y del Chang'e-6 (cara oculta, 2024) no entran en el ajuste y sirven como comprobación independiente (sección 12) [S32, S46, S49]. El Chang'e-5 tampoco se evalúa, porque Zhang et al. (2023) entrenaron su mapa de titanio con él. Incluir cualquiera de los dos en el ajuste daría una nueva versión del modelo.

### 6. Resolución

- Cuadrícula de análisis: 0,25° (unos 7,6 km en el ecuador).
- Detalle de la cara visible: unos 400 m, con la misma fórmula (sección 3).
- El detalle real es más grueso que los píxeles: un modelo ajustado con medias por estación en {{fitSites}} lugares no puede resolver la variación local. Lee el mapa a la escala de una llanura de lava, no de un cráter.

### 7. Incertidumbre

- El rango mostrado es el valor central más y menos 1,645 veces s en cada celda, donde s combina la dispersión de las medias por lugar, la incertidumbre de la recta ajustada, la incertidumbre del titanio y la diferencia con la relación alternativa, con un piso de {{floor}} ppb (sección 2, paso 4).
- **Qué probabilidad tiene.** Se construye como un rango del 90 %. Dejando fuera del ajuste un lugar de alunizaje cada vez, {{cov.cal}} de {{cov.calN}} quedaron dentro, y también el Chang'e-6. Nueve lugares y un lugar nuevo son muy pocos para saber si acierta el 90 % de las veces.
- No incluye la posible pérdida de helio de las muestras (valores de laboratorio demasiado bajos, quizá hasta en un 40 %) ni los errores de los mapas de titanio que su entrenamiento oculta. Como juicio aproximado, no como intervalo calculado, los valores de los mares podrían tener un error de cerca de la mitad, y los de las tierras altas, de un factor de dos o más.
- Los totales globales publicados difieren en un factor de cerca de cuatro, sobre todo por la profundidad y la densidad que elige cada estudio: unas 650.000 a 660.000 t (Fa y Jin 2007 y 2010) [S5, S6], alrededor de 1 millón de t (Wittenberg et al. 1986) [S4] y unos 2,5 millones de t (Slyuta et al. 2007, con el 87 % en la gruesa capa de suelo de las tierras altas, contando de 4,4 a 10,1 m de regolito con una densidad de 1900 a 2000 kg/m³) [S23]. Nuestro total central, {{t.central}} t (de {{t.rangeLo}} a {{t.rangeHi}} t según la relación; baja de {{t.low}} t, alta de {{t.high}} t), cuenta solo los 3 m superiores por debajo de {{maxLat}}° de latitud y no es directamente comparable con los totales de toda la Luna a profundidad completa.

### 8. Limitaciones

1. **Los polos son desconocidos.** Algunos autores sostienen que el suelo polar muy frío podría retener el doble de helio o más (hasta unos 44 ppb en una estimación teórica, de helio débilmente ligado y sin referencia) [S23]; Crawford (2015) afirma que esto "is not currently known" (no se sabe actualmente) [S1]. Buscamos en la literatura de 2015 a 2026 un valor medido del helio retenido en suelo frío o en sombra y no encontramos ninguno que pudiéramos usar como límite. Además, los mapas de titanio que usamos terminan en {{maxLat}}°. Por eso todas las capas de helio-3 están vacías por encima de {{maxLat}}°. Una capa polar necesita una medición de helio en suelo polar o frío, de un módulo de aterrizaje que caliente el suelo o de muestras polares traídas a la Tierra.
2. **El efecto de la latitud apenas se ha comprobado.** Los {{fitN}} lugares de alunizaje están a menos de 27° del ecuador. El Chang'e-6, a 41,6° S, queda dentro del rango. El modelo supone que la retención de helio-3 no cambia con la latitud hasta {{maxLat}}°. Ninguna muestra que podamos evaluar lo comprueba más allá de unos 42°.
3. **Los mejores lugares no tienen muestras.** Los valores centrales más altos están en lugares sin muestras.
4. **El titanio es solo un indicador de la ilmenita.** El suelo vítreo y rico en titanio puede contener poco helio: el suelo naranja del Apolo 17, vidrio volcánico casi sin ilmenita suelta y con muy poca exposición [S63], tiene 8,6 % en peso de TiO₂, pero solo 1,1 ppb en su fracción más fina [S24]. Los estudios del Chang'e-5 encontraron helio retenido en burbujas en los bordes vítreos de los granos de ilmenita [S13].
5. **Los mapas de titanio se entrenaron con los mismos suelos.** Sus errores en los lugares de alunizaje son menores que en otras partes, así que las pruebas de la sección 5 son optimistas.
6. **No hay término de madurez.** Es probable que la eyecta reciente de los cráteres contenga menos helio del que muestra el mapa.
7. **Concentración no es reserva.** El mapa muestra lo que puede haber en el suelo, no lo que podría recuperarse o venderse. Las herramientas de escenarios (secciones 9 y 10) son escenarios bajo supuestos.
8. **La imagen es estática.** El modelo no simula la pérdida de helio a lo largo del tiempo.
9. **El mapa tiene rayas tenues.** Los mapas de titanio de Kaguya tienen unas rayas tenues de norte a sur, separadas por unos 1,1°, la distancia entre una órbita y la siguiente. Nuestro mapa las conserva. En las llanuras del oeste mueven la estimación unos 0,3 ppb como máximo, hacia arriba o hacia abajo, mucho menos que su rango.

### 9. Puntuación de prospección

La puntuación de prospección clasifica lugares bajo supuestos explícitos, de 0 a 100. No es una estimación de recursos; un recurso mineral clasificado requiere muestreo sobre el terreno. Todos los pesos son editables, y el enlace los codifica para que un mapa compartido pueda reproducirse.

**Sin validar.** La puntuación clasifica lugares según los supuestos del modelo. Ninguna medición ha puesto a prueba esa clasificación. Las celdas de análisis de 0,25° (unos 7,6 km) sirven solo para reconocimiento.

**Filtros.** Un lugar no recibe puntuación si se cumple alguna de estas condiciones (cuando la capa está disponible): menos del 20 % del círculo es trabajable (pendiente de 10° como máximo; donde esa fracción no está disponible, pendiente media superior a 15°), rocas que cubren más del 5 % de la superficie, regolito de menos de 1 m de espesor (este filtro nunca se activa: el espesor modelado es de al menos 2,5 m en todas partes). Tampoco hay puntuación donde no se estima el ³He (por encima de {{maxLat}}° de latitud y en las celdas de los huecos que quedaron vacías): los demás factores no pueden sustituir a la ley.

**Factores.** Cada factor se convierte en un número de 0 a 1 mediante una rampa lineal acotada, `s = clamp((x - x0) / (x1 - x0), 0, 1)`.

| Factor | Dato | Puntuación 0 en | Puntuación 1 en | Peso por defecto | Por qué |
|---|---|---|---|---|---|
| Ley | ³He central de {{model}} (ppb) | 3 ppb | 18 ppb | 35 | La producción aumenta en proporción a la ley; 18 ppb está por encima de todos los suelos totales medidos, y los valores por encima son extrapolación |
| Profundidad explotable | mín(espesor del regolito, 3 m), capa modelada de regolito (Rajšić et al. 2026) [S39] | 1 m | 3 m | 0 | Los diseños excavan hasta 3 m [S22, S34]. El espesor modelado es de al menos 2,5 m en todas partes, así que el factor daría entre 0,75 y 1 en cualquier lugar y no distingue lugares: peso 0 |
| Terreno | la menor entre la puntuación de terreno trabajable (fracción del círculo con pendiente de 10° como máximo, a partir de píxeles de 237 m de LOLA: 30 % da 0, 90 % da 1) y la de rocas (cobertura de rocas de Diviner: 0,5 % o menos da 1, 2 % o más da 0) [S29, S54] | | | 30 | Un lugar rico pero accidentado no es un prospecto; tomar la menor evita que un lugar plano pero rocoso puntúe bien. Una media de celda por encima del 2 % de rocas indica material eyectado reciente en algún punto de la celda |
| Muestra medida cerca | calidad del dato de ³He (titanio de Kaguya 1, relleno con el conjunto 0,5) × distancia al lugar más cercano con ³He medido (1 hasta 100 km, bajando a 0,3 a 1500 km o más) | | | 10 | Se penalizan los lugares lejos de cualquier suelo medido o con el relleno más grueso; el factor no sube con la ley |
| Contacto con la Tierra | longitud desde el punto subterrestre: hasta 80° da 1, de 80° a 100° da 0,5, más allá da 0 | | | 10 | El contacto de radio directo con la Tierra evita un satélite de retransmisión |
| Luz solar | luz solar media, usada solo por encima de 60° de latitud | 40 % | 90 % | 5 | Cerca del ecuador la luz solar ronda el 50 % en todas partes, así que no distingue lugares |

**Entradas.** Desde el 2026-12-20, Terreno usa dos capas medidas desde órbita: la fracción de píxeles de 237 m de LOLA con 10° de pendiente como máximo y la cobertura de rocas de Diviner (rocas de alrededor de 1 m o más) [S54]. Ambas son medias sobre celdas de 0,25° (unos 7,6 km), y una base de pendiente de 474 m oculta bloques y cráteres pequeños, así que el terreno real es más irregular. Donde falta la fracción trabajable, Terreno usa las celdas de pendiente media. La luz solar solo se usa por encima de 60° de latitud (por diseño, ver la tabla).

Lejos de los polos, los pesos de la configuración Equilibrado quedan así en Ley 35, Terreno 30, Muestra medida cerca 10 y Contacto con la Tierra 10, reescalados a 41 %, 35 %, 12 % y 12 %.

**Combinación.** `Score = 100 × Σ(wᵢ · sᵢ) / Σwᵢ`, sobre los factores cuya capa de datos existe en ese lugar. Si falta una capa, ese factor se omite, los pesos se reescalan y el informe del lugar indica qué factor falta.

**Configuraciones.**

| Configuración | Ley | Profundidad | Terreno | Muestra medida cerca | Contacto con la Tierra | Luz solar |
|---|---|---|---|---|---|---|
| Equilibrada (por defecto) | 35 | 0 | 30 | 10 | 10 | 5 |
| Solo ley | 100 | 0 | 0 | 0 | 0 | 0 |
| Alunizaje seguro | 25 | 0 | 50 | 10 | 10 | 0 |
| Cosechadora ecuatorial | 40 | 0 | 35 | 0 | 15 | 0 |

La plantilla es el método multicriterio que se usó para clasificar las regiones de alunizaje de Artemis III (Peña-Asensio et al. 2025) [S37]. No encontramos ningún método publicado que combine la ley de ³He con factores de ingeniería.

### 10. Escenario de minería

La calculadora responde a "¿qué produciría aquí una máquina con estos supuestos?". Es un escenario, no una reserva, y nunca un pronóstico.

**Valores por defecto.**

| Dato | Por defecto | Fuente |
|---|---|---|
| Ley C | valor central de {{model}} en el lugar | sección 2 |
| Profundidad de excavación d | 3 m | excavadoras Mark II y III de Wisconsin [S34, S35] |
| Densidad aparente ρ | 1,66 t/m³ | [S33]; coincide con la zanja de la Mark II (1258 t/h ÷ (11 m × 3 m × 23 m/h)) [S34] |
| Ritmo de excavación R | 100 t/h | objetivo de diseño de la excavadora de Interlune, no demostrado [S40] |
| Horas por año H | 3942 h (solo de día, calor solar) | [S22, S35] |
| Tamizado de finos | activado: conserva el 45 % de la masa y el 90 % del ³He | [S22, S34] |
| Temperatura de calentamiento | 700 °C | [S22, S34] |
| Fracción liberada | según la curva de abajo; 0,85 a 700 °C | [S22, S43] |
| Captura y separación isotópica | 0,90 | supuesto, elegido para que la cadena reproduzca la producción de la Mark II |
| Recuperación de calor | 85 % | [S22, S34] |
| Capacidad calorífica | 0,78 kJ/(kg·K) | derivada del calentador de Wisconsin (82 MW para 157 kg/s calentados 670 K) [S22] |
| Electricidad | 0,28 kWh por tonelada excavada | derivada de la Mark III (350 kW para 1258 t/h) [S35] |
| Litros por kg | 7430 L/kg | masa molar 3,016 g/mol, 22,414 L/mol |

**Curva de liberación** (³He liberado acumulado, líneas rectas entre puntos): 0 a 20 °C, 0,50 a 500 °C, 0,70 a 600 °C (interpolado, no medido), 0,85 a 700 °C, 0,95 a 800 °C, 0,96 a 900 °C. Puntos medidos: alrededor del 50 % hasta los 500 °C y alrededor del 95 % hasta los 800 °C en el suelo 10084 del Apolo 11 (Pepin et al. 1970) [S42], y del 80 % al 90 % a 700 °C (Gibson 1971) [S43].

**Fórmulas.**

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

Subproductos k (kg liberados por kg de ³He, un suelo del Apolo 11 calentado a 700 °C, solo orientativo) [S22]: hidrógeno 6100; helio-4 3100; agua 3300; monóxido de carbono 1900; dióxido de carbono 1700; metano 1600; nitrógeno 500.

**Coherencia.** Con los datos de la Mark II (1258 t/h, 3942 h, 10 ppb), la calculadora da unos 34 kg al año, alrededor de 1 km² al año y unos 48 GWh de calor, cerca de los 33 kg al año publicados [S34, S35]. Es una calibración, no una prueba independiente: el factor de captura se eligió para que coincidiera.

**Lo que da una máquina de 100 t/h** (solo de día, valores por defecto): unos 2,0 kg al año con {{med.tranq}} ppb, la mediana de Mare Tranquillitatis, 2,7 kg con 10 ppb y 5,4 kg con 20 ppb. Como referencia, 10.000 litros al año, la mayor compra anunciada, son unos 1,35 kg.

**No incluido.** El costo de lanzamiento y entrega, el desgaste y la reparación de las máquinas, la operación nocturna, el polvo lunar, y la energía y el costo de enviar el producto a la Tierra. La liberación mecánica (triturar o agitar en lugar de calentar) no está modelada: funcionó en el laboratorio con simulante implantado con helio, pero no se ha demostrado en suelo lunar real [S22].

### 11. Reproducibilidad

- El código (el flujo de procesamiento, el conjunto de datos de calibración y los scripts) y las notas de investigación de cada versión son públicos en https://github.com/no-donut-for-you/lunar-he3 . Cada cuadrícula publicada lleva en su manifiesto el id del modelo ({{model}}) y sus datos de entrada, y esta página da las fórmulas, los coeficientes y los valores de los lugares necesarios para recalcular el mapa central a partir de los mapas de entrada públicos.
- Antes de calcular {{model}}, sus reglas y la prueba que debía superar se pusieron por escrito y se registraron; el resultado se anotó después, fuera cual fuera. Las versiones anteriores siguen disponibles para descargar sin cambios (sección 13).
- Cualquier cambio en los coeficientes, los datos de entrada o la tabla de calibración genera una nueva versión del modelo y una nota fechada que explica qué cambió y por qué. Un cambio solo en los archivos de datos, como dejar celdas vacías, genera una nueva versión de datos (ahora {{dataset}}) del mismo modelo.

### 12. Qué cambiaría este mapa

**Comprobaciones independientes.** Dos suelos lunares quedaron fuera del ajuste y sirven de prueba. Su ³He se obtiene de las cantidades de ⁴He y las relaciones ³He/⁴He publicadas.

| Lugar | ³He medido (ppb) | Central del mapa (ppb) | Rango del mapa (ppb) | ¿Dentro del rango? |
|---|---|---|---|---|
| Chang'e-5 (2020, Oceanus Procellarum), Li et al. 2023 | 3,74 (2,53 a 4,56) | {{s.ce5.c}} | {{s.ce5.lo}} a {{s.ce5.hi}} | sin evaluar |
| Chang'e-5, Zhang et al. 2024 | 11,2 (unos 10,1 a 12,3) | {{s.ce5.c}} | {{s.ce5.lo}} a {{s.ce5.hi}} | sin evaluar |
| Chang'e-6 (2024, cara oculta), Zhang et al. 2026 | {{s.ce6.m}} (σ_truth {{ce6.sig}}) | {{s.ce6.c}} | {{s.ce6.lo}} a {{s.ce6.hi}} | sí |

En el Chang'e-6 el mapa marca {{s.ce6.c}} ppb frente a {{s.ce6.m}} medidos, dentro del rango mostrado [S46]; {{prevModel}} marcaba allí {{p.s.ce6.c}} ppb. En el Chang'e-5 las dos mediciones publicadas difieren en unas tres veces: 3,7 ppb (Li et al. 2023) y 11,2 ppb (Zhang et al. 2024), ambas en suelo total medido del mismo modo, en porciones distintas recogidas con la pala [S32, S49]. **Cómo se cuenta el Chang'e-5 en todo este sitio.** Un lugar con dos valores publicados. Lo contamos una vez y no lo evaluamos, ni dentro ni fuera, hasta que una tercera medición resuelva qué valor se sostiene. Tampoco es una prueba limpia de {{model}}, porque Zhang et al. (2023) entrenaron su mapa de titanio con suelos del Chang'e-5. Los {{s.ce5.c}} ppb del mapa quedan entre los dos valores.

**Viento solar en la cara oculta.** Zhang et al. (2026) encuentran en el Chang'e-6 unas 2,5 veces menos helio que en el suelo del Chang'e-5 medido en el mismo laboratorio, con unas 2,8 veces menos ilmenita, e informan que la ilmenita desempeña un papel crucial en la cantidad de helio que guarda el suelo [S46, S49]. Que la cara oculta no muestre un aporte extra por su viento solar adicional es nuestra lectura de esas cifras, y por eso el mapa no tiene término de viento solar para la cara oculta desde {{prevModel}}.

**Una prueba que el mapa no supera bien.** Medido en un mismo laboratorio, el suelo del Chang'e-5 contiene unas {{ce56.lab}} veces el helio del suelo del Chang'e-6. Nuestro mapa da unas {{ce56.map}} veces ({{s.ce5.c}} frente a {{s.ce6.c}} ppb). El mapa muestra menos contraste entre estos dos suelos que las mediciones.

Añadir la madurez del suelo (OMAT de Kaguya) como segunda pista no ayudó cuando se probó sobre una versión anterior: como término lineal subió el error dejando uno fuera. Lee los valores altos en llanuras de lava jóvenes teniendo esto en cuenta.

**Qué podría cambiarlo a continuación.**

- Instrumentos en módulos de aterrizaje que calientan el suelo y miden el gas que libera. El espectrómetro de masas MSOLO de la NASA, reservado por Magna Petra en un módulo de ispace (ahora en la Misión 4 o posterior, prevista para 2029), y la carga útil de extracción de Interlune, financiada por la NASA, prevista en un módulo de aterrizaje comercial en 2028 [S47, S53]. Los datos de suelo calentado también pondrían a prueba la curva de liberación y el factor de captura (sección 10).
- Valores de helio-3 medidos en laboratorio en muestras traídas a la Tierra: más suelo del Chang'e-5 y del Chang'e-6, y futuras misiones de retorno de muestras. Chang'e-7 y Chang'e-8 no traen suelo de vuelta.
- Más análisis totales en el Apolo 12, 14 y 15, y en Luna 16 y 24, donde el valor medido se basa en pocos suelos.

Lo que no lo pondrá a prueba: Griffin-1 (no antes de enero de 2027) aluniza cerca del polo sur, dentro de la zona por encima de {{maxLat}}° donde el mapa no da ninguna estimación de helio-3. Y las cámaras, en órbita o en un róver, como la de Interlune en Griffin-1, leen la madurez del suelo y el titanio, la misma pista que usa el modelo, así que sus estimaciones no pueden comprobar un mapa construido a partir del titanio [S47].

Cada nueva medición se compara con el mapa publicado, y cualquier cambio del modelo da una nueva versión (sección 11).

### 13. Qué cambió en {{model}}

{{model}} ({{modelDate}}) reemplaza a {{prevModel}} ({{prevDate}}). Las reglas se pusieron por escrito y se registraron antes de la corrida, y también la prueba que debía superar frente a {{prevModel}} y frente a un reajuste de {{prevModel}} con los valores nuevos (sección 5). Qué cambió, y por qué:

- **Los valores medidos con los que comparamos.** Medias de suelo total por lugar (T\*v2) en lugar de los valores recopilados por Slyuta et al. (2007), que en seis lugares del Apolo y en Luna 20 no son medias de suelo total. Luna 16 y Luna 24 conservan los valores de Slyuta. Cada lugar lleva ahora su propia incertidumbre de medición, y los errores de {{prevModel}} se recalculan con los valores nuevos (sección 5).
- **Una relación ajustada entre lugares.** He-3 = {{fx.c0}} + {{fx.c1}} × TiO₂, ajustada con {{fitSoils}} suelos totales de {{fitSites}} lugares del Apolo para que la pendiente salga de las diferencias entre lugares. El ajuste dentro de cada lugar ({{fx.r0}} + {{fx.r1}} × TiO₂) es la alternativa declarada y amplía el rango donde los dos no coinciden.
- **Un nuevo mapa de titanio.** La media de dos mapas del Multiband Imager de Kaguya (Yang et al. 2023; Zhang et al. 2023), en lugar de la mezcla de LROC WAC y Lunar Prospector. Los dos se entrenaron con suelos de Apolo y Luna, así que las pruebas en los lugares son optimistas (sección 5).
- **Menos en los mares, más en las tierras altas de la cara oculta.** La mediana de las tierras altas de la cara oculta pasa de {{p.med.far}} a {{med.far}} ppb. En el Chang'e-6 el valor central baja de {{p.s.ce6.c}} a {{s.ce6.c2}} ppb ({{s.ce6.m}} medidos), y el rango allí, de {{s.ce6.lo}} a {{s.ce6.hi}} ppb, ahora contiene la medición. En general, los rangos son más estrechos.
- **El total se mantiene más o menos igual.** El total central es de {{t.central}} t, frente a {{p.t.central}} t de {{prevModel}} en la misma área, y se publica con su rango según la relación, de {{t.rangeLo}} a {{t.rangeHi}} t. El total alto baja de {{p.t.high}} a {{t.high}} t.
- **El piso** es ahora la media por estación más baja medida en un lugar de alunizaje ({{floor}} ppb, Apolo 16, estación 11), no una suposición.
- **Detalle de la cara visible.** El mapa de 400 m también usa la fórmula nueva, así que sus valores cambiaron con ella.
- **Sin cambios.** Ningún término de madurez ni de viento solar.

**Versión de datos {{dataset}} (22 de diciembre de 2026): el mismo modelo en un mapa más pequeño.** La fórmula, las pruebas, las puntuaciones y todos los valores leídos de los mapas de Kaguya siguen igual. Dos grupos de celdas de relleno están ahora vacíos:

- **La franja de 65° a 70° de latitud.** Los mapas de titanio de Kaguya terminan en {{maxLat}}°. Más allá, los archivos anteriores usaban el conjunto de productos de TiO₂ sin ningún mapa de Kaguya en él. Allí estaban los valores más altos de todo el mapa, en suelo de tierras altas pobre en titanio, y ningún suelo traído a la Tierra puede ponerlos a prueba. Se veían como puntos brillantes cerca de los polos.
- **{{cut.cells}} celdas por debajo de {{maxLat}}°.** En los huecos entre las órbitas de Kaguya, un valor de relleno ahora se conserva solo si no supera en más de {{cut.step}} ppb a la celda de Kaguya con el valor más alto situada a {{cut.window}}° o menos en latitud y longitud. Las celdas quitadas marcaban hasta {{cut.top}} ppb, mientras que ninguna celda de Kaguya dentro de esa distancia marca más de {{cut.around}}. Las otras {{cut.kept}} de las {{cut.filled}} celdas de relleno se conservan, marcadas con el código de calidad 1.

La parte que quedó fuera contenía unas {{cut.t}} t, así que el total central pasa de {{cut.before}} a {{t.central}} t. El mapa de 400 m de la cara visible sigue la misma regla. A partir de esta versión, el modelo solo cambiará cuando una medición nueva o una revisión externa dé un motivo.

**Versiones.**

| | {{model}} ({{modelDate}}) | {{prevModel}} ({{prevDate}}) |
|---|---|---|
| Valores medidos con los que se compara | medias de suelo total por lugar (T\*v2) | Slyuta et al. (2007) |
| Relación central | entre lugares, {{fx.c0}} + {{fx.c1}} × TiO₂ | solo titanio, ajustada con 9 valores por lugar |
| Dato de titanio | media del Multiband Imager de Kaguya | mezcla de LROC WAC y Lunar Prospector |
| Rango | central ± 1,645 s, piso de {{floor}} ppb | dispersión de tres versiones ampliada en un ancho fijo, piso de {{p.floor}} ppb |
| Por encima de {{maxLat}}° de latitud | vacío en todas las capas | valores hasta 70°, vacío por encima |
| Error dejando un lugar fuera, valores nuevos | {{looB}} ppb | {{p.loo}} ppb |
| Puntuación de intervalo, 10 pruebas, valores nuevos | {{score}} | {{p.score}} |
| Central en el Chang'e-6 (medido {{s.ce6.m}}) | {{s.ce6.c2}} ppb, rango de {{s.ce6.lo}} a {{s.ce6.hi}} | {{p.s.ce6.c}} ppb, rango de {{p.s.ce6.lo}} a {{p.s.ce6.hi}} |
| Mediana de Mare Tranquillitatis | {{med.tranq}} ppb | {{p.med.tranq}} ppb |
| Total, 3 m superiores, por debajo de {{maxLat}}° (baja, central, alta) | {{t.low}}, {{t.central}}, {{t.high}} t | {{p.t.low}}, {{p.t.central}}, {{p.t.high}} t |
| Archivos | [downloads/lha-1.3.2](/downloads/lha-1.3.2/SHA256SUMS); versiones de datos anteriores [1.3.1](/downloads/lha-1.3.1/SHA256SUMS) y [1.3](/downloads/lha-1.3/SHA256SUMS), sin cambios | [downloads/lha-1.2](/downloads/lha-1.2/SHA256SUMS) y [downloads/lha-1.1](/downloads/lha-1.1/SHA256SUMS), sin cambios |

El marcador de predicciones conserva todos los valores con los que se registró. Los valores de {{model}} se registraron como un segundo conjunto el 22 de diciembre de 2026, junto al primero, hecho con un modelo anterior. Cada conjunto se evalúa como predicción de su propio modelo, y los valores de otras versiones se muestran solo como comparación.

## Fuentes

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 a 167. https://doi.org/10.1177/0309133314567585 (preprint https://arxiv.org/abs/1410.6865)
- **S2** Fegley, B. y Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. En *Resources of Near-Earth Space*, University of Arizona Press. Citado a través de S1.
- **S4** Wittenberg, L. J., Santarius, J. F. y Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 a 178. https://doi.org/10.13182/FST86-A24972
- **S5** Fa, W. y Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 a 23. https://doi.org/10.1016/j.icarus.2007.03.014
- **S6** Fa, W. y Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 a 4009. https://doi.org/10.1007/s11434-010-4198-9
- **S7** Johnson, J. R., Swindle, T. D. y Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 a 388. https://doi.org/10.1029/1998GL900305
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth's plasmasheet. *Annales Geophysicae* 25, 2037 a 2044. https://doi.org/10.5194/angeo-25-2037-2007
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. y Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 a 325. https://doi.org/10.1016/j.icarus.2016.08.012
- **S8** NASA Science (2008). The Moon and the magnetotail ("takes about six days to cross", tarda unos seis días en cruzarla). https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail
- **S12** NASA JPL, PIA00302, Nearside of Earth's Moon as seen by Clementine (los mares cubren alrededor del 16 % de la superficie). https://www.jpl.nasa.gov/images/pia00302-nearside-of-earths-moon-as-seen-by-the-clementine-spacecraft
- **S13** Li et al. (2022). Taking advantage of glass: capturing and retaining the helium gas on the Moon. *Materials Futures* 1, 035101. https://doi.org/10.1088/2752-5724/ac74af. Burbujas de helio en la ilmenita del Chang'e-5. Cobertura de prensa: Academia China de Ciencias (2026-07-24), https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S14** Acuerdo de suministro de Maybell Quantum con Interlune. The Quantum Insider, 2025-05-08. https://thequantuminsider.com/2025/05/08/maybell-quantum-secures-helium-3-supply-from-interlune-for-scalable-cryogenics/. Cada refrigerador de dilución contiene unos 5 a 40 litros (PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. AIAA ASCEND 2021, NASA KSC. https://ntrs.nasa.gov/citations/20210022801 (cita a Hintenberger et al. 1970 para el suelo 10084 y a Pepin et al. 1970 para la liberación según la temperatura)
- **S23** Slyuta, E. N., Abdrakhimov, A. M. y Galimov, E. M. (2007). The estimation of helium-3 probable reserves in lunar regolith. LPSC XXXVIII, resumen 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf
- **S24** Shukla, S., Tolpekin, V., Kumar, S. y Stein, A. (2020). *Remote Sensing* 12, 3350. https://doi.org/10.3390/rs12203350
- **S25** Ding, C. et al. (2023). *IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing* 16, 2764 a 2776. https://doi.org/10.1109/JSTARS.2023.3253499
- **S26** Sato, H. et al. (2017). Lunar mare TiO₂ abundances estimated from UV/Vis reflectance. *Icarus* 296, 216 a 238. https://doi.org/10.1016/j.icarus.2017.06.013
- **S27** Lemelin, M. et al. (2016). Mapas minerales del Multiband Imager de Kaguya (FeO, madurez óptica), 4 píxeles por grado. LPSC 47, resumen 2994. Alojados por USGS Astrogeology: https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/index.html. Artículo complementario: Lemelin, M. et al. (2019), *Planetary and Space Science* 165, 230 a 243, https://doi.org/10.1016/j.pss.2018.10.003
- **S28** Prettyman, T. H. et al. (2006). Elemental composition of the lunar surface: analysis of gamma ray spectroscopy data from Lunar Prospector. *Journal of Geophysical Research* 111, E12007. https://doi.org/10.1029/2005JE002656. Datos: PDS Geosciences Node (conversión SIG del USGS), https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html
- **S29** Smith, D. E. et al. (2010). LOLA gridded data records, LRO-L-LOLA-4-GDR-V1.0. PDS Geosciences Node. https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/
- **S30** Speyerer, E. J. et al. (2011). LROC WAC global morphology mosaic. PDS Imaging Node. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/BDR/WAC_GLOBAL/
- **S31** Mazarico, E. et al. (2011). Illumination conditions of the lunar polar regions using LOLA topography. *Icarus* 211, 1066 a 1081. https://doi.org/10.1016/j.icarus.2010.10.030. Datos: https://pgda.gsfc.nasa.gov/products/69
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). Weak influence of the secondary surface processes on the regolith of Chang'E-5 landing site. *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. ³He/⁴He de (4,02 ± 0,11) × 10⁻⁴; ³He en suelo total de 3,74 ppb (2,53 a 4,56), a partir de tres suelos totales, cálculo propio con sus Supplementary Data 1.
- **S33** Carrier, W. D., Olhoeft, G. R. y Mendell, W. (1991). Physical properties of the lunar surface. En *Lunar Sourcebook*, Cambridge University Press.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf
- **S35** Gajda, M. E. (2006). A lunar volatiles miner. Tesis de maestría, UWFDM-1304, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/fdm1304.pdf
- **S37** Peña-Asensio, E., Neira-Acosta, A.-S. y Sánchez-Lozano, J. M. (2025). Evaluating potential landing sites for the Artemis III mission using a multi-criteria decision making approach. *Acta Astronautica* 226, 469 a 478. https://doi.org/10.1016/j.actaastro.2024.10.049 (preprint https://arxiv.org/abs/2406.19863)
- **S39** Rajšić, A. et al. (2026). New constraints on the spatial and temporal evolution of the lunar surface regolith. *Planetary Science Journal* 7, 166. https://doi.org/10.3847/PSJ/ae7a6f. Código y datos: https://github.com/mattjsquared/lunar-surface-regolith
- **S40** Prototipo de excavadora a escala real de Interlune y Vermeer, diseñado para 100 t de regolito por hora (declaración de la empresa, 2025). https://www.equipmentworld.com/technology/article/15746296/vermeer-helps-build-interlune-lunar-excavator-to-harvest-helium3
- **S42** Pepin, R. O. et al. (1970). Rare gases in Apollo 11 lunar material. Citado a través de S22.
- **S43** Gibson, E. K. (1971). Citado a través de S34.
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). Deeper solar wind penetration on the Moon's farside from noble gas records. *Nature Geoscience* 19, 887 a 892. https://doi.org/10.1038/s41561-026-02042-w. Regolito del Chang'e-6: ³He de 4,42 ppb (2,69 a 5,99), cálculo propio a partir del ⁴He y el ³He/⁴He publicados. ⁴He unas 2,5 veces e ilmenita unas 2,8 veces menores que en el Chang'e-5.
- **S47** Instrumentos de Interlune: cámara multiespectral en el rover FLIP de Astrolab, a bordo del Griffin-1 de Astrobotic (Astrolab, 2025-08-05), https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; carga útil financiada por la NASA en un módulo de aterrizaje comercial en 2028 (Interlune, 2026-05-04), https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1: no antes de enero de 2027 (NASA y Voyager, finales de 2026, vía Wikipedia, consultada el 2026-12-19; la última actualización de Astrobotic, del 2025-10-24, daba una ventana en julio de 2026), https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). Presence of non-solar derived krypton and xenon unveiled by Chang'e-5 lunar soils. *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. Nueve submuestras de suelo recogido con la pala del Chang'e-5: ³He de 11,2 ppb, cálculo propio a partir del ⁴He (19,85 ± 2,1) × 10⁻² cm³ STP/g y del ³He/⁴He (4,20 ± 0,02) × 10⁻⁴.
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 a 7432. https://doi.org/10.1016/j.gca.2009.09.013. ³He/⁴He del viento solar de (4,64 ± 0,09) × 10⁻⁴.
- **S51** Li, C. et al. (2022). *National Science Review* 9, nwab188. https://doi.org/10.1093/nsr/nwab188. TiO₂ del suelo en bruto del Chang'e-5 de unos 5,0 % en peso (XRF, tabla 1).
- **S52** Li, C. et al. (2024). *National Science Review* 11, nwae328. https://doi.org/10.1093/nsr/nwae328. Suelos recogidos con la pala del Chang'e-6 con 2,7 % en peso de TiO₂ (tabla 2); basalto local con 5,08 % en peso.
- **S53** Conferencia de resultados del primer trimestre del año fiscal 2026 de ispace (2026-08-12): la carga útil de Magna Petra pasó de la Misión 3 (ahora en 2028) a la Misión 4 o posterior (2029). https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Datos: abundancia de rocas de Diviner, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, con la corrección por pendiente local de Bandfield et al. (2016).
- **S55** Yang, C. et al. (2023). *Nature Communications* 14, 7554. Mapas de elementos del Multiband Imager de Kaguya obtenidos con aprendizaje profundo. https://doi.org/10.1038/s41467-023-43358-0. Mapa de TiO₂ usado: la versión sin suelos del Chang'e-5, figshare https://doi.org/10.6084/m9.figshare.24081438
- **S56** Zhang, L. et al. (2023). *Icarus* 397, 115505. https://doi.org/10.1016/j.icarus.2023.115505. Mapa de TiO₂ del Multiband Imager de Kaguya, calibrado con suelos de Apolo, Luna y Chang'e-5. Datos: https://doi.org/10.5281/zenodo.7264329
- **S57** Eugster, O. et al. (1975). Proceedings of the 6th Lunar Science Conference, 1989 a 2007. Suelo total de Luna 20, una alícuota: 2,33 ppb de ³He.
- **S58** Conjunto de datos de calibración por muestra de Helunar (2026): 685 análisis de helio publicados de 106 muestras, tomados de 32 artículos, con estaciones, transcripción y correcciones, en data/calibration/ de https://github.com/no-donut-for-you/lunar-he3 . Química del suelo del Handbook of Lunar Soils (Morris et al. 1983, JSC 19069), https://www.lpi.usra.edu/lunar/samples/LunarSoils.pdf
- **S63** NASA Lunar Sample Compendium (Meyer, 2010), muestra 74220, el suelo naranja del Apolo 17: de 66 a 84 % de vidrio naranja, de 7 a 29 % de vidrio negro, como máximo 0,3 % de granos de ilmenita y un índice de exposición (Is/FeO) de 1, extremadamente inmaduro. https://curator.jsc.nasa.gov/lunar/lsc/74220.pdf

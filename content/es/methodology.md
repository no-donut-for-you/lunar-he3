---
id: methodology
title: "Cómo se hace el mapa"
lang: es
status: draft
updated: 2026-12-20
model: "LHA-1.1"
---

# Cómo se hace el mapa

## La versión corta

Nadie ha medido el helio-3 en toda la Luna. Para ajustar el mapa se usan valores de laboratorio de 9 lugares de alunizaje de las misiones Apolo y Luna, todos en la cara que mira hacia la Tierra. También se han medido suelos del Chang'e-5 y del Chang'e-6, pero sus valores todavía no están en nuestro ajuste. En el resto de la Luna, estimamos.

Nuestro modelo, LHA-1.1, usa dos pistas. La primera es el titanio, cartografiado desde la órbita: los suelos ricos en ilmenita, el mineral de titanio, son los que mejor retienen el helio. La segunda es cuánto viento solar recibe un lugar. En nuestro modelo, el centro de la cara visible recibe alrededor del 65 % de lo que recibe la cara oculta, porque la cola magnética de la Tierra le hace sombra durante unos días cada mes. Las muestras no pueden confirmarlo, y el único suelo de la cara oculta medido hasta ahora (Chang'e-6) sugiere que el helio sigue a la ilmenita, no al viento solar adicional.

En un lugar con el que no se ajustó el modelo, cuenta con un error de unos 3,3 ppb. En el Chang'e-6, cuyo suelo se midió pero quedó fuera del ajuste, el mapa marca unas 2,2 veces el valor medido. En el Chang'e-5 dos mediciones publicadas no coinciden (3,7 y 11,2 ppb), y los 8,3 ppb del mapa quedan entre ellas. El rango mostrado se construye a partir de los 9 lugares de calibración. La prueba justa: 7 de 9 lugares de alunizaje dentro del rango (leave-one-out), 1 de 3 valores independientes. Por encima de 70° de latitud no afirmamos nada.

## Descripción técnica

### 1. Qué se cartografía

| Magnitud | Símbolo | Unidad |
|---|---|---|
| Concentración de ³He en el regolito superior mezclado | C | ppb en masa (ng/g) |
| Extremo inferior y superior del rango | C_low, C_high | ppb en masa |
| Código de calidad (qué fuente de titanio, acotado o no) | Q | 0, 1, 2 |
| ³He por unidad de área hasta 3 m de profundidad | I | g/m² (1 g/m² = 1 t/km²) |
| Inventario en una región | M = Σ I · A_cell | toneladas |

### 2. Modelo LHA-1.1

LHA-1 sigue la estructura de Fa y Jin (2007) [S5] y de Johnson et al. (1999) [S7]: el ³He aumenta linealmente con el TiO₂ y escala con la fluencia de viento solar que recibe un lugar. Los coeficientes originales de Fa y Jin no están disponibles abiertamente, así que LHA-1 ajusta sus propios coeficientes con valores por lugar publicados y abiertos [S23]. La versión 1.1 los ajusta con el TiO₂ que el propio mapa lee en cada lugar de muestreo, de modo que las estadísticas de abajo describen el mapa tal como se publica.

**Paso 1. Titanio, T (% en peso).** Una mezcla del TiO₂ de LROC WAC [S26], promediado a 16 píxeles por grado, y el TiO₂ de rayos gamma de Lunar Prospector (Prettyman et al. 2006) [S28]. Por debajo del 2 % en peso el producto WAC solo da un valor de relleno (sus autores indican que las variaciones por debajo de este límite de detección no corresponden a la abundancia real), así que la mezcla usa solo WAC a partir del 2,5 % en peso, solo Lunar Prospector con 1,5 % en peso o menos y una combinación lineal entre ambos valores, con el peso de la mezcla ligeramente suavizado para que no se vea ninguna costura. Entre 68° y 70° de latitud pasa gradualmente a Lunar Prospector, que se usa solo por encima de 70°. Mínimo de 0,3 % en peso. Cada celda guarda un código de calidad: 0 = sobre todo WAC, 1 = sobre todo Lunar Prospector (WAC cerca o por debajo de su límite de detección), 2 = por encima de 70° de latitud.

**Paso 2. Fluencia normalizada del viento solar, Fn (de 0 a 1).** Sea λ la latitud y p la distancia angular en longitud desde el meridiano subterrestre (de 0 a π, en radianes). Siguiendo a Fa y Jin (2007) en la forma desarrollada por Shukla et al. (2020, ec. 4) [S5, S24], la fracción del flujo de una lunación, ponderado por el ángulo del Sol, que no se pierde dentro de la cola magnética es g(p)/2:

```
g(p) = 2 + sin(p - fπ) - sin(p + fπ)    if p <= π(0.5 - f)
g(p) = 1 + sin(p - fπ)                  if π(0.5 - f) < p <= π(0.5 + f)
g(p) = 2                                if p > π(0.5 + f)
Fn   = cos(λ) · (2 - s · (2 - g(p))) / 2
```

- f = 4.5 / 29.53 = 0.152: la Luna pasa unos 4,5 días de cada lunación dentro de la cola magnética de la Tierra, alrededor de la luna llena (Hapgood 2007) [S44]. Los tiempos de cruce publicados van de unos 4 a 6 días (la NASA habla de unos seis [S8]); 4,5 días es el valor de Hapgood, y Shukla et al. (2020) prueban f de 0,14 a 0,27 [S24].
- s = 0.77: la fracción del flujo que bloquea la cola mientras la Luna está dentro (derivación nuestra, no una cifra de Hapgood). Dentro de la cola, la Luna sigue atravesando la lámina de plasma durante unas 25 de las aproximadamente 108 horas (Hapgood 2007 da de 10 a 40 horas al mes) [S44].
- Los días eliminados son aquellos en que el Sol está alto sobre el centro de la cara visible, así que pesan mucho en un total ponderado por el ángulo del Sol. El resultado es Fn = 0,65 en el centro de la cara visible y 1,00 en el ecuador de la cara oculta.

Las muestras no permiten acotar este apantallamiento. Si se reajusta con s desde 0 (sin apantallamiento) hasta 1 (apantallamiento total), los errores dejando uno fuera van de 2,68 a 3,67 ppb, y el mejor resultado es sin ningún apantallamiento. Mantenemos s = 0,77 porque la física de la cola magnética exige cierto apantallamiento, y porque la versión sin fluencia (B) forma parte del rango. El suelo del Chang'e-6 es un segundo indicio en contra de la fluencia adicional en la cara oculta: Zhang et al. (2026) encuentran en él unas 2,5 veces menos helio que en el suelo del Chang'e-5 medido en el mismo laboratorio, en línea con su ilmenita (unas 2,8 veces menos), y no con el viento solar adicional que el modelo da a la cara oculta (sección 12) [S46, S49].

**Paso 3. Concentración (valor central, calibración A).**

```
C = (0.641 + 1.300 · T) · Fn / 0.649
```

0,649 es la Fn media de los seis lugares del Apolo, de modo que el paréntesis es la concentración con una exposición igual al promedio del Apolo.

**Paso 4. Dos versiones alternativas, usadas para el rango.**

| Versión | Fórmula | Base |
|---|---|---|
| A, LHA-1.1 (central) | (0.641 + 1.300·T) · Fn / 0.649 | Ajustada con 9 valores por lugar y el TiO₂ del mapa [S23] |
| B, solo TiO₂ | 0.825 + 1.430·T | Los mismos 9 lugares, sin término de fluencia |
| C, Ding et al. 2023 | 1.379 + 1.072·T | Ajuste publicado con suelos de Apolo 12, 14, 15, 16 y 17, R² = 0,81 [S25] |

**Paso 5. Rango.** En cada celda:

```
w      = 3.34 ppb + 1 ppb × L   (L = proporción de Lunar Prospector en la mezcla de TiO₂, de 0 a 1)
C_low  = max(0, min(A, B, C) - w)
C_high = max(A, B, C) + w
```

3,34 ppb es la raíz del error cuadrático medio dejando uno fuera de la calibración A en los 9 lugares (sección 5). El ppb adicional, completo donde solo se usa Lunar Prospector, refleja la baja resolución (unos 60 km) del titanio de Lunar Prospector.

**Paso 6. Madurez.** Fa y Jin (2007) y Johnson et al. (1999) incluyen la madurez del suelo. No teníamos ningún coeficiente publicado, así que LHA-1.1 deja fuera la madurez. El mapa de madurez óptica (OMAT) se muestra como una capa aparte, solo como contexto.

**Paso 7. Indicadores.**
- Los valores por encima de 18 ppb se marcan como extrapolación. El valor más alto en suelo total que encontramos es de 17,9 ppb (un análisis del suelo 10084 del Apolo 11) [S22]. Los valores no se recortan. Solo unos pocos puntos pequeños superan 18 ppb (alrededor del 0,002 % del área cartografiada). El más alto ronda los 22 ppb, cerca de 6° N, 9° O. Los valores de titanio de WAC por encima del 15 % en peso hacia los polos desde 60° se descartan como artefactos, porque los autores del mapa de titanio advierten que no hay que fiarse de las anomalías de latitudes altas.
- Por encima de 70° de latitud (calidad 2), el atlas muestra el modelo como no acotado. Allí no hay muestras, el mapa de titanio WAC termina en 70° y nadie sabe si el suelo polar muy frío retiene helio adicional (sección 8).

### 3. Datos de entrada

La cuadrícula de análisis es de 0,25° (1440 × 720 celdas), en proyección cilíndrica simple, sobre la esfera lunar de la IAU de 1737,4 km de radio, con longitud positiva hacia el este de -180° a 180°. Una celda mide unos 7,6 km en el ecuador. Los mapas que se muestran usan el mismo modelo a 16 píxeles por grado (unos 1,9 km).

| Dato | Conjunto de datos | Resolución nativa y cobertura | Crédito |
|---|---|---|---|
| TiO₂ % en peso (solo a partir del 2,5 % en peso, mezclado entre 1,5 y 2,5 %) | LROC WAC TiO₂ (Sato et al. 2017) [S26]. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/ | 400 m, de 70° S a 70° N. Los autores marcan como poco fiables los valores por encima del 15 % en peso | NASA/GSFC/Arizona State University |
| TiO₂ % en peso (solo con 1,5 % en peso o menos y por encima de 70°, mezclado entre 1,5 y 2,5 %) | TiO₂ del espectrómetro de rayos gamma de Lunar Prospector (Prettyman et al. 2006) [S28]. https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html | 2° (unos 60 km), global | Equipo GRS de Lunar Prospector, NASA/LANL |
| FeO y madurez (capas de contexto) | FeO y madurez óptica del Multiband Imager de Kaguya (Lemelin et al.) [S27]. https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/ | 0,25°, de 50° S a 50° N | JAXA/SELENE; alojado por USGS Astrogeology |
| Mapa base | Mosaico global LROC WAC, 64 píxeles por grado [S30] | unos 474 m, global | NASA/GSFC/Arizona State University |
| Altura, pendiente | Registro de datos en cuadrícula LOLA LDEM_64 [S29] | unos 474 m, global | Equipo científico LOLA, NASA/GSFC |
| Luz solar, sombra permanente | Mapas LOLA de iluminación media y de regiones en sombra permanente (Mazarico et al. 2011) [S31]. https://imbrium.mit.edu/EXTRAS/ILLUMINATION/ | fuente de 240 m, promediada a unos 950 m, a partir de 65° hacia los polos | NASA/GSFC |
| Temperatura | Máximas y mínimas bolométricas de Diviner (Williams et al. 2017) [S45] | 0,5°, global | NASA/GSFC/UCLA |
| Valores de calibración | Valores de ³He por lugar (sección 5) | puntual | ver sección 5 |

**Producto de detalle de la cara visible (he3_fine).** Un segundo mapa de helio-3 usa el mismo modelo (LHA-1.1, los mismos coeficientes, sin reajustar) con el titanio de WAC en su propio píxel de unos 400 m (1/76°) en vez de promediarlo a 0,25°. Cubre de 60° S a 60° N y de 90° O a 90° E, los mares de la cara visible donde miran las empresas lunares. El recuadro no tiene máscara de mares, así que también se calculan las tierras altas que contiene. El atlas lo dibuja cuando acercas el mapa ahí. Los informes y la selección de lugares siguen tomando sus cifras de la cuadrícula de 0,25°. Promediado de nuevo a celdas de 0,25°, coincide con la cuadrícula publicada con menos de 0,25 ppb de diferencia en el 99,99 % de las celdas. No forma parte de los archivos de la versión publicada. Sus límites:

- La incertidumbre no es menor. El rango sigue siendo el de LHA-1.1 (error leave-one-out de 3,34 ppb más la dispersión de las versiones A, B y C), ajustado con 9 lugares. Un píxel de 400 m no tiene un error de 400 m.
- El ajuste usó titanio promediado en celdas de 0,25°. Aplicarlo a píxeles de 400 m supone que el helio-3 sigue al titanio igual en las dos escalas; nada lo comprueba todavía.
- El titanio de WAC por debajo del 2 % en peso es un valor provisional del 1 % fijado por los productores, así que donde WAC domina la mezcla esos píxeles marcan 1 %.
- No hay término de madurez, así que los cráteres recientes, que guardan menos helio, no se penalizan. A 400 m esto pesa más que a 7,6 km.
- Los valores por encima de 18 ppb son extrapolación, como en el mapa principal. Un píxel suelto muy brillante es más probablemente un error del mapa de titanio que un suelo rico.
- Las comprobaciones en Chang'e-5 y Chang'e-6 siguen valiendo igual (en Chang'e-6 el mapa marca unas 2,2 veces el valor medido).

### 4. De la concentración al inventario

Los núcleos de perforación del Apolo muestran gases implantados en niveles más o menos constantes en los 2 a 3 m superiores, porque los pequeños impactos remueven el suelo sin cesar [S1, S2]. Todos los diseños de minería publicados también trabajan hasta 3 m [S22, S34]. Para el inventario, el atlas usa:

```
I [g/m²] = C [ppb] × 1e-9 × ρ × d
ρ = 1,660 kg/m³ (Carrier et al. 1991, via Crawford 2015) [S33, S1]
d = 3 m
```

Esto da unos 5 mg/m² por ppb (5 kg por km² por ppb). Con la mediana de Mare Tranquillitatis (11,3 ppb) son unos 56 kg por km²; con 20 ppb, las estimaciones de modelos publicadas más altas [S1, S5], son unos 100 kg por km².

**Resultados (LHA-1.1, 3 m superiores).**

| Zona | Mediana de ³He (ppb) | Suelo medido en la zona (ppb) |
|---|---|---|
| Mare Tranquillitatis | 11,3 | Apolo 11: 15,1 [S23] |
| Oeste de Oceanus Procellarum | 10,3 | Chang'e-5: 3,7 y 11,2, dos estudios [S32, S49] |
| Tierras altas de la cara oculta | 1,6 | ninguno |

Total global hasta 3 m, sumado en las capas baja, central y alta: unas 67.000 t en la baja, 423.000 t en la central y 1.320.000 t en la alta. Como comparación, Fa y Jin (2007) dan unas 650.000 t [S5].

- Alrededor del 61 % del total central está en celdas con poco titanio (calidad 1, sobre todo tierras altas). Allí el valor depende sobre todo del intercepto de un ajuste con 9 lugares. Mover el intercepto dentro de su rango de validación dejando uno fuera da de 241.000 a 685.000 t.
- Alrededor del 1 % está por encima de 70° de latitud, donde el atlas no afirma nada. Sin esa parte, el total central es de unas 419.000 t.

Decisiones que cambian el total:
- Una densidad que varía con la profundidad (perfil de Carrier) da 5440 kg por m² de columna hasta 3 m en lugar de 4980, alrededor de un 9 % más [S33].
- El regolito completo tiene más de 3 m de espesor: unos 4 a 8 m en los mares (4,4 a 8,1 m) y unos 10 m en las tierras altas [S23], o unos 4 m y 6 m en un mapa de 2026 basado en cráteres [S39]. Contar toda la profundidad aumentaría los totales, sobre todo en las tierras altas.

Por eso los totales globales publicados difieren unas cuatro veces (sección 7). El atlas da totales solo hasta 3 m, y lo indica.

### 5. Calibración y validación

**Datos.** Para cada lugar de las misiones Apolo y Luna usamos el valor de ³He en suelo total "más representativo" recopilado por Slyuta et al. (2007) [S23]. Slyuta et al. los presentan como valores de ³He fuertemente ligado (implantado); son su selección de estudios de laboratorio anteriores, no mediciones nuevas. El titanio es la media que el mapa lee en las 3 × 3 celdas finas (0,0625°, unos 6 km de lado en total) alrededor de cada lugar de alunizaje, y los valores del mapa en esta tabla y en la sección 12 son el modelo en ese punto. Una celda de 0,25° del he3.tif descargable cubre un área más amplia y puede diferir hasta en 1 ppb aproximadamente (Apolo 11: 10,8 ppb en su celda, 11,1 aquí). Las medianas por área de la sección 4 (Mare Tranquillitatis 11,3 ppb) son una tercera medida, más amplia.

**El mapa frente a los 9 lugares (LHA-1.1, tal como se publica).**

| Lugar | ³He medido (ppb) | Valor central del mapa (ppb) | Rango del mapa (ppb) | TiO₂ del mapa (% en peso) | ¿Dentro del rango? |
|---|---|---|---|---|---|
| Apolo 11 | 15,1 | 11,1 | 6,3 a 15,2 | 7,7 | sí, justo en el extremo superior |
| Apolo 12 | 7,1 | 3,7 | 0,3 a 7,4 | 2,2 | sí |
| Apolo 14 | 5,7 | 5,2 | 0,7 a 10,1 | 3,5 | sí |
| Apolo 15 | 4,4 | 2,9 | 0 a 7,9 | 2,0 | sí |
| Apolo 16 | 1,4 | 1,5 | 0 a 6,4 | 0,6 | sí |
| Apolo 17 | 8,0 | 8,9 | 4,6 a 13,4 | 6,3 | sí |
| Luna 16 | 7,9 | 10,9 | 4,8 a 14,3 | 6,3 | sí |
| Luna 20 | 3,1 | 4,0 | 0 a 8,3 | 2,0 | sí |
| Luna 24 | 3,4 | 6,4 | 1,7 a 9,8 | 3,4 | sí |

Apolo 11: los 15,1 ppb de Slyuta están por encima de la media de 11 análisis de suelo total de la muestra 10084 (11,8 ppb, de 9,2 a 17,9) [S22]. Frente a 11,8, el mapa quedaría más cerca.

**Estadísticas del ajuste (9 lugares, TiO₂ del mapa).**

| Versión | R² | RMSE | RMSE dejando uno fuera |
|---|---|---|---|
| A, LHA-1.1 (central) | 0,61 | 2,37 ppb | 3,34 ppb |
| B, solo TiO₂ | 0,74 | 1,94 ppb | 2,76 ppb |
| C, Ding 2023 (no ajustada aquí) | 0,65 | 2,26 ppb | |

**Qué significa esto, en palabras simples.**
- En un lugar con el que no se ajustó el modelo, el error es de unos 3,3 ppb (validación dejando uno fuera). Por eso el rango se amplía en 3,34 ppb.
- El mapa se desvía en promedio unos 2,4 ppb en los 9 lugares. Se queda corto en el Apolo 11 (por 4,0 ppb; el valor medido queda dentro del rango mostrado, justo en su extremo superior) y se pasa en Luna 24 (unas 1,9 veces el valor medido).
- En el Chang'e-6, un lugar independiente, el mapa marca unas 2,2 veces el valor medido. En el Chang'e-5 dos mediciones publicadas no coinciden, y el mapa queda entre ellas (sección 12).
- El ajuste se hace con 9 puntos. Nueve puntos no bastan para fijar un modelo con tantas decisiones.
- En estos lugares, el modelo con el término de fluencia (A) no se ajusta mejor que el titanio solo (B). Mantenemos A como mapa central porque la física exige un término de fluencia, y mantenemos B en el rango porque las muestras no lo confirman.
- Los 9 lugares están en la cara visible, en latitudes bajas a medias, y casi todos en mares. Nada calibra la cara oculta ni los polos.
- El mapa compara un promedio sobre una celda de 7,6 km con unos pocos gramos de un solo punto.
- Los valores de suelo total ocultan fuertes efectos del tamaño de grano. La mayor parte del helio está en granos de menos de 100 µm. En un suelo del Apolo 17, el ³He baja de 8,8 ppb en la fracción más fina a 1,0 ppb en los granos gruesos [S24].
- Las muestras pueden haber perdido helio durante la recolección y el almacenamiento, quizá hasta un 40 % [S1]. Eso haría que todos los valores, y la calibración, fueran demasiado bajos.

**Fuera del ajuste.** Los suelos del Chang'e-5 (Oceanus Procellarum, 2020) y del Chang'e-6 (cara oculta, 2024) no se usan para ajustar el mapa. Sirven como comprobación independiente (sección 12) [S32, S46, S49]. Incluirlos en el ajuste daría una nueva versión del modelo.

### 6. Resolución

- Cuadrícula de análisis: 0,25° (unos 7,6 km en el ecuador).
- Mapas que se muestran: 16 píxeles por grado (unos 1,9 km), con la misma fórmula.
- El detalle real es más grueso que los píxeles: donde el titanio proviene de Lunar Prospector (calidad 1 y 2) es de unos 60 km, y un modelo ajustado con 9 lugares no puede resolver la variación local. Lee el mapa a la escala de una llanura de lava, no de un cráter.

### 7. Incertidumbre

- El rango mostrado es la dispersión de las versiones A, B y C en cada celda, ampliada en 3,34 ppb a cada lado, más hasta 1 ppb donde el titanio proviene de Lunar Prospector (sección 2, paso 5). Es una dispersión entre modelos, no un intervalo de confianza formal.
- El rango se amplía con el error de validación (leave-one-out) de los 9 lugares de calibración, así que el rango publicado los cubre por construcción, no como prueba. La prueba: 7 de 9 lugares de alunizaje dentro del rango (leave-one-out), 1 de 3 valores independientes. En el Chang'e-6, un lugar independiente, el valor medido queda por debajo del rango. En el Chang'e-5 el menor de los dos valores publicados queda por debajo y el mayor queda dentro (sección 12).
- No incluye los errores de los mapas de titanio, el apantallamiento de la cola magnética (sección 2, paso 2) ni la posible pérdida por manipulación de las muestras (de 0 % a +40 %). Como juicio aproximado, no como intervalo calculado, los valores de los mares podrían desviarse alrededor de la mitad y los de las tierras altas en un factor de dos o más.
- Los totales globales publicados abarcan unas cuatro veces, sobre todo por las decisiones de profundidad y densidad: unas 650.000 a 660.000 t (Fa y Jin 2007 y 2010) [S5, S6], alrededor de 1 millón de t (Wittenberg et al. 1986) [S4] y unos 2,5 millones de t (Slyuta et al. 2007, con el 87 % en el suelo grueso de las tierras altas, contando de 4,4 a 10,1 m de regolito a 1900 a 2000 kg/m³) [S23]. Nuestras 423.000 t centrales (baja de 67.000 t, alta de 1.320.000 t) cuentan solo los 3 m superiores y no son directamente comparables con los totales a profundidad completa.

### 8. Limitaciones

1. **Los polos son desconocidos.** El modelo predice valores polares bajos, porque los suelos polares son pobres en titanio y reciben el viento solar con un ángulo bajo. Algunos autores sostienen que el suelo polar muy frío podría retener el doble de helio o más (hasta unos 44 ppb en una estimación teórica) [S23]; Crawford (2015) afirma que esto "is not currently known" (no se sabe actualmente) [S1]. El atlas muestra "no acotado" por encima de 70°.
2. **Los mejores lugares no tienen muestras.** Los valores centrales más altos están en lugares sin muestras.
3. **El titanio sustituye a la ilmenita.** El suelo vítreo y rico en titanio retiene mal el helio: el vidrio naranja del Apolo 17 tiene 8,6 % en peso de TiO₂, pero solo 1,1 ppb en su fracción más fina [S24]. Los estudios del Chang'e-5 encontraron helio retenido en burbujas en los bordes vítreos de los granos de ilmenita [S13].
4. **El titanio de las tierras altas es grueso.** Por debajo del 2 % en peso, el titanio proviene de Lunar Prospector con unos 60 km de resolución, así que los valores de las tierras altas son promedios suavizados.
5. **No hay término de madurez.** Es probable que la eyecta reciente de los cráteres contenga menos helio del que muestra el mapa.
6. **Concentración no es reserva.** El mapa muestra lo que puede haber en el suelo, no lo que podría recuperarse o venderse. Las herramientas de escenarios (secciones 9 y 10) son escenarios bajo supuestos.
7. **La imagen es estática.** El modelo no simula la pérdida de helio a lo largo del tiempo.

### 9. Puntuación de prospección

La puntuación de prospección clasifica lugares bajo supuestos explícitos, de 0 a 100. No es una estimación de recursos; un recurso mineral clasificado requiere muestreo sobre el terreno. Todos los pesos son editables, y el enlace los codifica para que un mapa compartido pueda reproducirse.

**Sin validar.** La puntuación clasifica lugares según los supuestos del modelo. Ninguna medición ha puesto a prueba esa clasificación, y en el Chang'e-6 el mapa marcó unas 2,2 veces el ³He medido (sección 12). Las celdas de análisis de 0,25° (unos 7,6 km) sirven solo para reconocimiento.

**Filtros.** Un lugar no recibe puntuación si se cumple alguna de estas condiciones (cuando la capa está disponible): menos del 20 % del círculo es trabajable (pendiente de 10° como máximo; donde esa fracción no está disponible, pendiente media superior a 15°), rocas que cubren más del 5 % de la superficie, regolito de menos de 1 m de espesor (este filtro nunca se activa: el espesor modelado es de al menos 2,5 m en todas partes). Tampoco hay puntuación donde no se estima el ³He (por encima de 70° de latitud): los demás factores no pueden sustituir a la ley.

**Factores.** Cada factor se convierte en un número de 0 a 1 mediante una rampa lineal acotada, `s = clamp((x - x0) / (x1 - x0), 0, 1)`.

| Factor | Dato | Puntuación 0 en | Puntuación 1 en | Peso por defecto | Por qué |
|---|---|---|---|---|---|
| Ley | ³He central de LHA-1.1 (ppb) | 3 ppb | 18 ppb | 35 | La producción aumenta en proporción a la ley; 18 ppb es el mayor valor medido en suelo en bruto, y por encima es extrapolación |
| Profundidad explotable | mín(espesor del regolito, 3 m), capa modelada de regolito (Rajšić et al. 2026) [S39] | 1 m | 3 m | 0 | Los diseños excavan hasta 3 m [S22, S34]. El espesor modelado es de al menos 2,5 m en todas partes, así que el factor daría entre 0,75 y 1 en cualquier lugar y no distingue lugares: peso 0 |
| Terreno | la menor entre la puntuación de terreno trabajable (fracción del círculo con pendiente de 10° como máximo, a partir de píxeles de 237 m de LOLA: 30 % da 0, 90 % da 1) y la de rocas (cobertura de rocas de Diviner: 0,5 % o menos da 1, 2 % o más da 0) [S29, S54] | | | 30 | Un lugar rico pero accidentado no es un prospecto; tomar la menor evita que un lugar plano pero rocoso puntúe bien. Una media de celda por encima del 2 % de rocas indica material eyectado reciente en algún punto de la celda |
| Muestra medida cerca | calidad del dato de ³He (titanio de la cámara 1, Lunar Prospector 0,5, por encima de 70° 0) × distancia al lugar más cercano con ³He medido (1 hasta 100 km, bajando a 0,3 a 1500 km o más) | | | 10 | Se penalizan los lugares lejos de cualquier suelo medido o con titanio poco detallado; el factor no sube con la ley |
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
| Ley C | valor central de LHA-1 en el lugar | sección 2 |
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

**Lo que da una máquina de 100 t/h** (solo de día, valores por defecto): unos 2,7 kg al año con 10 ppb y 5,4 kg al año con 20 ppb. Como referencia, 10.000 litros al año, la mayor compra anunciada, son unos 1,35 kg.

**No incluido.** El costo de lanzamiento y entrega, el desgaste y la reparación de las máquinas, la operación nocturna, el polvo lunar, y la energía y el costo de enviar el producto a la Tierra. La liberación mecánica (triturar o agitar en lugar de calentar) no está modelada: funcionó en el laboratorio con simulante implantado con helio, pero no se ha demostrado en suelo lunar real [S22].

### 11. Reproducibilidad

- El código del modelo está en el flujo de procesamiento abierto (`pipeline/he3_model.py`), y cada cuadrícula publicada lleva en su manifiesto el id del modelo (LHA-1.1) y sus datos de entrada.
- Cualquier cambio en los coeficientes, los datos de entrada o la tabla de calibración genera una nueva versión del modelo y una nota fechada que explica qué cambió y por qué.

### 12. Qué cambiaría este mapa

**Comprobaciones independientes.** Dos suelos lunares quedaron fuera del ajuste y sirven de prueba. Su ³He se obtiene de las cantidades de ⁴He y las relaciones ³He/⁴He publicadas.

| Lugar | ³He medido (ppb) | Central del mapa (ppb) | Rango del mapa (ppb) | ¿Dentro del rango? |
|---|---|---|---|---|
| Chang'e-5 (2020, Oceanus Procellarum), Li et al. 2023 | 3,74 (2,53 a 4,56) | 8,3 | 5,0 a 13,9 | no |
| Chang'e-5, Zhang et al. 2024 | 11,2 (unos 10,1 a 12,3) | 8,3 | 5,0 a 13,9 | sí |
| Chang'e-6 (2024, cara oculta), Zhang et al. 2026 | 4,42 (2,69 a 5,99) | 9,9 | 4,6 a 13,2 | no |

En el Chang'e-6 el mapa marca unas 2,2 veces el valor medido, fuera del rango mostrado [S46]. En el Chang'e-5 las dos mediciones publicadas difieren en unas tres veces: 3,7 ppb (Li et al. 2023) y 11,2 ppb (Zhang et al. 2024), ambas en suelo en bruto medido del mismo modo, en porciones distintas recogidas con la pala [S32, S49]. Los 8,3 ppb del mapa quedan entre ellas, así que el Chang'e-5 no confirma ni descarta el mapa hasta que una tercera medición lo resuelva.

**Cuánto del error se debe al titanio.** Volvimos a calcular el mapa en cada lugar con el TiO₂ medido en el suelo traído a la Tierra en lugar del valor orbital, con la misma fluencia y la misma regla de rango [S51, S52]. En el Chang'e-5 (mapa 6,8 % en peso, suelo 5,0 %) el mapa marcaría 6,3 ppb: el titanio explica alrededor del 45 % del error frente a Li et al. 2023, y el resto es probablemente una menor retención de helio en un suelo joven y poco desarrollado. En el Chang'e-6 (mapa 6,1 % en peso, suelo 2,7 %, diluido por material eyectado desde fuera del mar) marcaría 4,8 ppb, cerca de los 4,42 medidos: el titanio explica alrededor del 93 % del error.

**Viento solar en la cara oculta.** Zhang et al. (2026) encuentran en el Chang'e-6 unas 2,5 veces menos helio que en el suelo del Chang'e-5 medido en el mismo laboratorio, con unas 2,8 veces menos ilmenita, y concluyen que el helio sigue a la ilmenita. Nuestro término de fluencia da al lugar del Chang'e-6 unas 1,3 veces el viento solar del Chang'e-5, lo que aleja la razón prevista de la medida. Un solo par de lugares no lo resuelve, pero es un indicio en contra de la fluencia adicional en la cara oculta de la versión A (y a favor de la versión B, que no la tiene) [S46, S49]. LHA-1.1 todavía no lo incorpora.

Añadir la madurez del suelo (OMAT de Kaguya) como segunda pista no ayudó: como término lineal, subió el error de validación de 3,34 a 4,30 ppb. Lee los valores altos en llanuras de lava jóvenes teniendo esto en cuenta.

**Qué podría cambiarlo a continuación.**

- Instrumentos en módulos de aterrizaje que calientan el suelo y miden el gas que libera. El espectrómetro de masas MSOLO de la NASA, reservado por Magna Petra en un módulo de ispace (ahora en la Misión 4 o posterior, prevista para 2029), y la carga útil de extracción de Interlune, financiada por la NASA, prevista en un módulo de aterrizaje comercial en 2028 [S47, S53]. Los datos de suelo calentado también pondrían a prueba la curva de liberación y el factor de captura (sección 10).
- Valores de helio-3 medidos en laboratorio en muestras traídas a la Tierra: más suelo del Chang'e-5 y del Chang'e-6, y futuras misiones de retorno de muestras. Chang'e-7 y Chang'e-8 no traen suelo de vuelta.

Lo que no lo pondrá a prueba: Griffin-1 (no antes de enero de 2027) aluniza cerca del polo sur, dentro de la zona por encima de 70° donde el mapa no afirma nada. Y las cámaras, en órbita o en un róver como el de Interlune en Griffin-1, leen titanio y madurez del suelo, las mismas pistas del modelo, así que sus estimaciones no pueden comprobar un mapa construido con esas mismas pistas [S47].

Cada nueva medición se compara con el mapa publicado, y cualquier cambio del modelo da una nueva versión (sección 11).

## Fuentes

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 a 167. https://doi.org/10.1177/0309133314567585 (preprint https://arxiv.org/abs/1410.6865)
- **S2** Fegley, B. y Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. En *Resources of Near-Earth Space*, University of Arizona Press. Citado a través de S1.
- **S4** Wittenberg, L. J., Santarius, J. F. y Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 a 178. https://doi.org/10.13182/FST86-A24972
- **S5** Fa, W. y Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 a 23. https://doi.org/10.1016/j.icarus.2007.03.014
- **S6** Fa, W. y Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 a 4009. https://doi.org/10.1007/s11434-010-4198-9
- **S7** Johnson, J. R., Swindle, T. D. y Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 a 388. https://doi.org/10.1029/1998GL900305
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth's plasmasheet. *Annales Geophysicae* 25, 2037 a 2044. https://doi.org/10.5194/angeo-25-2037-2007
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. y Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 a 325. https://doi.org/10.1016/j.icarus.2016.08.012
- **S8** NASA Science (2008). The Moon and the magnetotail ("takes about six days to cross", tarda unos seis días en cruzarla; el modelo usa los 4,5 días de Hapgood, paso 2). https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail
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
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Data: Diviner rock abundance, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, with the local-slope correction of Bandfield et al. (2016).

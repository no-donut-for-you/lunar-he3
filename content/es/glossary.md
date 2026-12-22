---
id: glossary
title: "Glosario"
lang: es
status: draft
updated: 2026-12-22
# Each term: `plain` is shown by default; `science` is the optional "for scientists" line.
# Source ids refer to the source lists in story.md, methodology.md and faq.md.
terms:
  - term: "Helio-3 (He-3, ³He)"
    plain: "Una forma ligera y escasa del helio, con un neutrón en lugar de dos."
    science: "Isótopo estable con 2 protones y 1 neutrón, masa molar 3,016 g/mol; unos 7430 litros de gas en condiciones normales por kilogramo."

  - term: "Helio-4 (⁴He)"
    plain: "El helio común de los globos de fiesta, y con mucho el tipo más abundante."
    science: "En el viento solar, ³He/⁴He es de unos 3,75 a 4,64 × 10⁻⁴ en número de átomos, según la medición; Genesis da 4,64 × 10⁻⁴ (S3, S50)."

  - term: "Isótopo"
    plain: "Una de las varias versiones de un mismo elemento, que solo se diferencian en el peso."
    science: "Núclidos con el mismo número de protones Z y distinto número de neutrones N."

  - term: "Viento solar"
    plain: "Una corriente constante de partículas con carga eléctrica que el Sol lanza al espacio."
    science: "Sobre todo protones, con He/H de unos 0,04 en número; el ³He es alrededor del 0,002 % de los núcleos del viento solar (S1, S22)."

  - term: "Implantación"
    plain: "Cómo las partículas del viento solar quedan incrustadas en la capa más externa de los diminutos granos de polvo."
    science: "Los iones del viento solar se detienen en los 14 a 32 nm externos de los granos, por lo que los granos finos, con más superficie por gramo, llevan la mayor parte del gas (S22)."

  - term: "Regolito"
    plain: "La capa suelta de polvo y roca fragmentada que cubre la Luna."
    science: "Unos 4 a 8 m de espesor en los mares (4,4 a 8,1 m) y unos 10 m en las tierras altas (S23); un mapa de 2026 basado en cráteres da unos 4 m y 6 m (S39). Tamaño medio de grano de unos 60 µm (S1)."

  - term: "Mar lunar (en latín mare, plural maria)"
    plain: "Una llanura oscura y plana de la Luna formada por lava antigua ya enfriada."
    science: "Llanuras de lava basáltica que cubren alrededor del 16 % de la superficie lunar, sobre todo en la cara visible (S12)."

  - term: "Tierras altas"
    plain: "Las zonas claras, más antiguas y llenas de cráteres de la Luna."
    science: "Corteza rica en feldespato (anortosítica), pobre en TiO₂; los suelos de las tierras altas del Apolo 16 tienen en promedio unos {{s.a16.m}} ppb de ³He."

  - term: "Ilmenita"
    plain: "Un mineral oscuro de hierro, titanio y oxígeno que retiene bien el helio."
    science: "FeTiO₃. Un estudio publicado dice que retiene de 10 a 100 veces más He implantado que el piroxeno, el olivino o la plagioclasa (S25); no encontramos ninguna prueba de laboratorio detrás de esa cifra. El orden de retención se confirma en el suelo del Chang'e-5 (S32), y el equipo que midió el suelo del Chang'e-6 informa que la ilmenita desempeña un papel crucial en la cantidad de helio que guarda ese suelo (S46)."

  - term: "Dióxido de titanio (TiO₂)"
    plain: "La cantidad de titanio en el suelo, que nuestro mapa usa como pista de dónde hay ilmenita."
    science: "Porcentaje en peso. El modelo de helio-3 usa la media de dos mapas del Multiband Imager de Kaguya (Yang et al. 2023; Zhang et al. 2023), ambos entrenados con suelos traídos a la Tierra; la capa de titanio del mapa es LROC WAC (Sato et al. 2017). Un indicador indirecto de la ilmenita, no una medición directa."

  - term: "Madurez"
    plain: "Cuánto tiempo ha estado expuesto al Sol un trozo de suelo en la superficie."
    science: "Se mide desde la órbita con el índice de madurez óptica (OMAT; más bajo significa más maduro). Se muestra como contexto; {{model}} no lo usa."

  - term: "Remoción por impactos (gardening)"
    plain: "La lenta mezcla de la capa superior de la Luna por los golpes de pequeños meteoritos."
    science: "Volteo por impactos que mantiene los gases implantados en niveles más o menos constantes en los 2 a 3 m superiores (S1, S2)."

  - term: "Cola magnética (magnetocola)"
    plain: "La larga cola del campo magnético de la Tierra, que protege a la Luna del viento solar durante unos días cada mes."
    science: "La Luna está dentro de ella unos 4,5 días de cada órbita de 29,5 días, alrededor de la luna llena, y aun así atraviesa la lámina de plasma durante parte de ese tiempo (Hapgood 2007, S44). La primera versión de LHA-1 daba al centro de la cara visible 0,65 de la fluencia de la cara oculta; las muestras no pudieron confirmarlo, y el suelo del Chang'e-6 va en contra de la fluencia adicional en la cara oculta (S46), así que {{model}} no tiene término de fluencia."

  - term: "Fluencia"
    plain: "El número total de partículas que han chocado contra una superficie a lo largo del tiempo."
    science: "Flujo integrado en el tiempo. La primera versión de LHA-1 usaba una fluencia normalizada que disminuye con cos(latitud) y es menor en la cara visible; desde LHA-1.2 el modelo no tiene término de fluencia."

  - term: "ppb (partes por mil millones)"
    plain: "Una forma de contar algo muy escaso: 1 ppb significa 1 gramo por cada 1000 toneladas."
    science: "En este atlas siempre en masa (ng/g), nunca en volumen ni en número de átomos."

  - term: "Inventario"
    plain: "Nuestra estimación del total de helio-3 que contiene el suelo de una zona."
    science: "Concentración × densidad aparente × profundidad × área. El atlas usa 1660 kg/m³ y 3 m, de modo que 1 ppb equivale a unos 5 mg por m² (S1, S33). {{model}}, 3 m superiores, Luna por debajo de {{maxLat}}°: unas {{t.low}} t en la estimación baja, {{t.central}} t en la central y {{t.high}} t en la alta; de {{t.rangeLo}} a {{t.rangeHi}} t para la central según la relación elegida; alrededor del {{highland}} % del total central en celdas con poco titanio (sobre todo tierras altas); ninguna estimación por encima de {{maxLat}}°."

  - term: "Densidad aparente"
    plain: "Cuánto pesa un volumen dado de suelo suelto, incluidos los huecos de aire."
    science: "1660 kg/m³ es el promedio de 0 a 60 cm del regolito lunar (Carrier et al. 1991); la densidad aumenta con la profundidad (S33)."

  - term: "LHA-1"
    plain: "El nombre de nuestro modelo de helio-3, para que siempre sepas qué versión hizo un mapa."
    science: "Versión {{model}}: C = {{fx.c0}} + {{fx.c1}}·TiO₂, ajustada entre lugares con {{fitSoils}} suelos de {{fitSites}} lugares del Apolo, con titanio de Kaguya; error dejando un lugar fuera {{looB}} ppb en {{fitN}} lugares de alunizaje, evaluado con las medias de suelo total. El ajuste dentro de cada lugar ({{fx.r0}} + {{fx.r1}}·TiO₂) es la alternativa declarada (metodología)."

  - term: "Rango"
    plain: "Los valores bajo y alto entre los que creemos que probablemente está el número real."
    science: "Por celda: el valor central más y menos 1,645 veces s, donde s combina la dispersión de las medias por lugar, la incertidumbre de la recta ajustada, la incertidumbre del titanio y la diferencia con la relación alternativa; el extremo inferior es de al menos {{floor}} ppb, la media por estación más baja medida. Se construye como un rango del 90 %; nueve lugares de prueba no pueden confirmar que acierte el 90 % de las veces."

  - term: "Región en sombra permanente (PSR)"
    plain: "Un lugar cerca de los polos, normalmente el fondo de un cráter, al que nunca llega la luz del Sol."
    science: "Unos 31.000 km² en total (McGovern et al. 2013, vía S1), con temperaturas medidas por debajo de 40 K."

  - term: "Trampa fría"
    plain: "Un lugar tan frío que los gases que llegan allí podrían congelarse y quedarse."
    science: "No se sabe si el helio, muy volátil, se retiene mejor en el regolito polar frío (S1); el atlas no da ninguna estimación de helio-3 por encima de {{maxLat}}° de latitud."

  - term: "Teledetección"
    plain: "Medir la Luna desde la órbita con cámaras y otros instrumentos, en lugar de tocarla."
    science: "Aquí, sobre todo reflectancia multiespectral (TiO₂, FeO, madurez) y altimetría láser (altura, pendiente, luz solar)."

  - term: "Retorno de muestras"
    plain: "Una misión que trae a la Tierra suelo lunar real para que los laboratorios puedan medirlo."
    science: "Apolo 11 a 17, Luna 16, 20 y 24, Chang'e-5 (2020) y Chang'e-6 (2024, cara oculta). LHA-1 se ajusta con suelos de los 6 lugares Apolo y se pone a prueba en los 9 lugares Apolo y Luna; Chang'e-5 y Chang'e-6 quedan fuera como comprobación."

  - term: "Volátiles"
    plain: "Sustancias que se convierten fácilmente en gas al calentarse, como el hidrógeno, el helio y el agua."
    science: "Los volátiles del viento solar en el regolito incluyen H, He, C y N; la mayoría se desgasifica entre 300 y 900 °C (S1)."

  - term: "Extracción"
    plain: "Sacar del suelo el gas atrapado, normalmente calentándolo."
    science: "Alrededor del 50 % del ³He se libera hasta los 500 °C, del 80 al 90 % a 700 °C y alrededor del 95 % hasta los 800 °C (S22, S34). La liberación por trituración o agitación se está estudiando, pero no está probada en suelo lunar real."

  - term: "Beneficio (tamizado)"
    plain: "Tamizar el suelo para calentar solo el polvo fino, donde está la mayor parte del helio."
    science: "Quedarse con los granos de menos de 50 µm conserva alrededor del 45 % de la masa y alrededor del 90 % del He (S22, S34)."

  - term: "Puntuación de prospección"
    plain: "Una calificación de 0 a 100 de qué tan bueno parece un lugar para la minería, con reglas que puedes cambiar."
    science: "Media ponderada de factores en rampa (ley, profundidad, terreno, muestra medida cerca, contacto con la Tierra, luz solar) tras los filtros de terreno trabajable, rocas y profundidad; sin puntuación donde no se estima el ³He, como por encima de {{maxLat}}° (metodología, sección 9). Sin validar, y no es una estimación de recursos."

  - term: "Refrigerador de dilución"
    plain: "Una máquina que enfría objetos hasta una fracción diminuta de grado por encima del cero absoluto, usando helio-3."
    science: "Usa una mezcla de ³He/⁴He para alcanzar temperaturas de milikelvin. Cada uno contiene unos 5 a 40 litros de ³He, que se recircula y no se gasta (S14)."

  - term: "Fusión D-He3"
    plain: "Un tipo de fusión que une deuterio (hidrógeno pesado) con helio-3 y genera menos residuos radiactivos."
    science: "D + ³He → ⁴He + p + 18,35 MeV, unos 163 MWh de calor por gramo de ³He. Funciona mejor cerca de 60 keV, unas 3 a 5 veces más caliente que la D-T, y las reacciones secundarias D-D siguen produciendo algunos neutrones (S1, S62, E1)."

  - term: "Tritio"
    plain: "Una forma radiactiva del hidrógeno que se convierte lentamente en helio-3; es la principal fuente de helio-3 en la Tierra."
    science: "Vida media de 12,3 años. El ³He de EE. UU. se recupera del tritio almacenado en el Savannah River Site y lo vende el Programa de Isótopos del DOE (S9)."
---

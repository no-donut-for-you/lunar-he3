---
id: story
title: "El helio-3 en la Luna: la historia en nueve pasos"
lang: es
status: draft
updated: 2026-12-22
# view.layer: he3 | tio2 | basemap | illumination. view.zoom: 1 (whole globe) to 2.4 (closest).
# lat/lon are camera targets in degrees, east positive.
chapters:
  - id: sun-to-soil
    title: "Del Sol al suelo"
    claim: "Durante miles de millones de años, el Sol ha llevado helio al polvo de la Luna."
    lead: "El viento solar choca con la Luna desprotegida y queda atrapado en su polvo. Cerca de 1 de cada 2400 de sus átomos de helio es la forma ligera y rara, el helio-3."
    keyLabel: "Helio-3 por cada átomo de helio-4, viento solar"
    view: { layer: basemap, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "alrededor de 1 de cada 2400"
      label: "Átomos de helio-3 por cada átomo de helio-4 en el viento solar (valores publicados: de 1 en 2200 a 1 en 2700)"
      sources: [S3, S50, S1]
    key:
      short: "1 de cada 2400"
      kind: measured
      format: "1 de cada {n}"
      rangeCaption: "Valores publicados, medidos por naves espaciales"
      range: { low: 2200, central: 2400, high: 2700, min: 2000, max: 2800 }
    body: >
      El Sol lanza al espacio una corriente tenue de partículas, llamada viento
      solar. La atmósfera y el campo magnético de la Tierra la mantienen lejos de
      nuestro suelo. La Luna no tiene ninguna de las dos cosas, así que las
      partículas chocan directamente contra su superficie y quedan atrapadas en el
      polvo, poco a poco, durante miles de millones de años. La mayoría son de
      hidrógeno. Un pequeño porcentaje es helio, y una parte diminuta de ese helio
      es su forma ligera y escasa, el helio-3.

  - id: why-titanium
    title: "Por qué importa el titanio"
    claim: "Un mineral oscuro retiene mejor el helio."
    lead: "La ilmenita, un mineral rico en titanio, guarda mucho más helio que otros minerales comunes de la Luna. Un estudio habla de 10 a 100 veces más. Los satélites miden el titanio desde la órbita, así que podemos estimar el helio-3 donde nadie ha alunizado."
    keyLabel: "Helio en la ilmenita frente a otros minerales, una estimación publicada"
    view: { layer: tio2, lat: 8.5, lon: 31.4, zoom: 2 }
    figure:
      value: "de 10 a 100 veces"
      label: "Cuánto más helio guarda la ilmenita que otros minerales lunares comunes. Una estimación publicada: no encontramos ninguna prueba de laboratorio que la respalde"
      sources: [S25, S2, M1]
    key:
      short: "10 a 100 veces"
      kind: modelled
    map: { site: tranquillitatis, layer: tio2 }
    body: >
      No todo el polvo lunar retiene el helio igual de bien. Un mineral oscuro y
      rico en titanio, la ilmenita, lo guarda mucho mejor que otros minerales. Por eso
      los suelos formados a partir de lava rica en titanio suelen contener más
      helio-3. Los satélites pueden cartografiar el titanio desde la órbita, y eso
      nos permite estimar el helio-3 en lugares que nadie ha visitado. Aun así, el
      helio-3 es muy escaso: unas 4 partes por mil millones en una muestra de
      suelo promedio. En nuestro mapa, la superficie de la Luna en conjunto está
      más cerca de 2 a 3, porque la mayor parte son tierras altas claras con poco
      titanio.

  - id: old-soil
    title: "El suelo antiguo guarda más"
    claim: "Cuanto más tiempo pasa el suelo bajo el viento solar, más guarda."
    lead: "El suelo antiguo lleva más tiempo acumulando helio que la roca fresca de los cráteres jóvenes. Los pequeños impactos lo mezclan en los primeros metros."
    keyLabel: "Profundidad con casi el mismo gas, núcleos del Apolo"
    view: { layer: basemap, lat: 9.6, lon: -20.1, zoom: 2.2 }
    figure:
      value: "de 2 a 3 m"
      label: "Profundidad hasta la que los núcleos de perforación del Apolo muestran más o menos la misma cantidad de gas del viento solar. Hasta ahí llegaron las perforaciones del Apolo"
      sources: [S1, S2, M1]
    key:
      short: "2 a 3 m"
      kind: measured
    map: { at: "9.6,-20.1", layer: basemap, label: "cráter Copérnico" }
    body: >
      Cuanto más tiempo lleva un trozo de suelo expuesto al viento solar, más
      helio ha acumulado. Los científicos llaman a esto madurez. Alrededor de los cráteres jóvenes, como Copérnico, que aparece aquí, hay roca fresca que lanzó el impacto. Se ve brillante porque lleva poco tiempo expuesta. Los pequeños meteoritos remueven sin cesar
      la capa superior, y así el helio baja y se reparte por los primeros metros.
      Nuestro mapa no usa la edad del suelo: cuando la añadimos a una versión
      anterior, el mapa se desvió más en nuestras pruebas.

  - id: best-spots
    title: "Dónde están los mejores lugares"
    claim: "Las llanuras más ricas tienen unas {{med.proc0}} a {{med.tranq0}} partes por mil millones."
    lead: "Dos llanuras oscuras y ricas en titanio destacan en la cara visible: el Mar de la Tranquilidad y el Océano de las Tormentas. Son estimaciones nuestras, y el intervalo en cada punto es más amplio."
    keyLabel: "Mediana en las llanuras más ricas"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "unos {{med.proc0}} a {{med.tranq0}} ppb"
      label: "Mediana de nuestra estimación central en las llanuras más ricas en titanio (oeste de Oceanus Procellarum, Mare Tranquillitatis); el rango en cada punto es más amplio. El único suelo medido en el oeste de Oceanus Procellarum, el del Chang'e-5, dio 3,7 ppb en un estudio y 11,2 ppb en otro"
      sources: [M1, S1, S5, S23, S32, S49, S46]
    key:
      short: "{{med.proc0}} a {{med.tranq0}} ppb"
      note: "El centro de nuestra estimación en las llanuras más ricas. El intervalo en cada punto es más amplio."
      kind: modelled
      ref: "site:Apollo 11"
      format: "{n} ppb"
      rangeCaption: "En el sitio del Apolo 11: nuestro rango y el suelo medido allí"
      measured: "Suelo del Apolo 11"
    map: { site: procellarum }
    body: >
      Si se sigue el titanio, destacan dos llanuras oscuras en la cara
      visible: el Mar de la Tranquilidad, donde alunizó el Apolo 11, y el enorme
      Océano de las Tormentas. Nuestro mapa estima el helio-3 solo a partir del titanio que vio la nave japonesa Kaguya. Desde {{model}}
      se pone a prueba frente al promedio de los suelos medidos en cada lugar
      de alunizaje, que en la mayoría de los lugares del Apolo es más bajo que
      los valores usados antes. Eso, junto con mapas de titanio más nuevos,
      hace que las llanuras den menos que en versiones anteriores. El equipo
      que midió el único suelo de la cara oculta estudiado hasta ahora, el del
      Chang'e-6, informa que en ese suelo el helio va de la mano de la ilmenita, y el valor
      medido queda dentro de nuestro rango. La cara oculta tiene pocas llanuras
      ricas en titanio: sus tierras altas dan unos {{med.far}} ppb. Queda una
      limitación: los lugares de alunizaje con los que se pone a prueba el mapa
      están a menos de 27° del ecuador. El Chang'e-6, a unos 42° de latitud sur,
      es la única comprobación que podemos evaluar más allá de esa franja, y nada pone a prueba el
      mapa más cerca de los polos.

  - id: how-much
    title: "Cuánto hay"
    claim: "Unas {{t.central}} toneladas, muy repartidas."
    lead: "Esta es nuestra estimación central del helio-3 en los 3 metros superiores de la Luna, entre {{maxLat}}° norte y {{maxLat}}° sur. En las dos llanuras más ricas, un kilómetro cuadrado excavado hasta 3 metros de profundidad guarda solo unos {{kg.proc}} a {{kg.tranq}} kilogramos."
    keyLabel: "Helio-3, Luna por debajo de {{maxLat}}°"
    view: { layer: he3, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "unos {{kg.proc}} a {{kg.tranq}} kg por km²"
      label: "Helio-3 en los 3 m superiores de las dos llanuras más ricas, con {{med.proc0}} a {{med.tranq0}} ppb (nuestras medianas). Serían 100 kg solo si fueran correctas otras estimaciones más antiguas, de 20 ppb"
      sources: [M1, S1, S5, S23, S25, S61, E1]
    key:
      kind: modelled
      ref: inventory
      format: "{n} t"
      unit: "t"
      marks: [{ value: 650000, kind: published, label: "Fa & Jin" }, { value: 2470000, kind: published, label: "Slyuta" }]
    map: { site: tranquillitatis }
    body: >
      Nuestra estimación central es de unas {{t.central}} toneladas de helio-3
      en los 3 metros superiores de la Luna, entre {{maxLat}}° norte y
      {{maxLat}}° sur. Nuestros mapas de estimación baja y alta suman unas {{t.low}} y
      {{t.high}} toneladas. Otras formas razonables de ajustar la fórmula a los mismos suelos dan totales mayores, de hasta {{t.rangeHi}} toneladas. Alrededor del {{highland}} % de nuestro total está en suelo con poco titanio, sobre todo en
      las tierras altas, donde la estimación depende de un ajuste con suelos de
      solo {{fitSites}} lugares del Apolo. Las estimaciones publicadas para toda
      la Luna van de unas 650.000 a unos 2,5 millones de toneladas. La
      diferencia es grande sobre todo
      porque los estudios suponen distintas profundidades y densidades del suelo,
      y distintas cantidades de helio en las tierras altas. En cualquier caso, el helio-3 está muy disperso. En las dos llanuras más ricas, un kilómetro cuadrado de
      terreno, excavado a 3 metros de profundidad, contiene solo unos {{kg.proc}} a
      {{kg.tranq}} kilogramos de helio-3. El mundo usa unos pocos kilogramos al
      año, así que la cuestión no es cuánto hay, sino cuánto cuesta cada gramo.

  - id: getting-it-out
    title: "Cómo se extraería"
    claim: "Unas {{dig.tranq}} toneladas de suelo por cada gramo."
    lead: "Habría que recoger suelo suelto, calentarlo a unos 700 °C y capturar el gas que sale. Lo difícil es la escala: enormes cantidades de suelo para un rendimiento mínimo."
    keyLabel: "Suelo a excavar por 1 gramo de helio-3"
    view: { layer: he3, lat: 8.5, lon: 31.4, zoom: 2.4 }
    figure:
      value: "unas {{dig.tranq}} toneladas"
      label: "Suelo que hay que excavar por 1 gramo de helio-3 con {{med.tranq0}} ppb, nuestra mediana en las mejores llanuras, con una recuperación realista (unas 72 toneladas con 20 ppb)"
      sources: [M1, S22, S34, E1]
    key:
      short: "{{dig.tranq}} t de suelo"
      kind: modelled
    map: { site: tranquillitatis }
    body: >
      El helio-3 no está en bolsas que se puedan perforar. Habría que recoger el
      suelo suelto, tamizarlo para quedarse con el polvo más fino y calentarlo a unos 700 °C. Eso
      libera del 80 al 90 % del helio-3 atrapado. Agitar el suelo podría liberar
      gran parte del gas sin calor, pero hasta ahora eso solo se ha demostrado
      con suelo lunar artificial. Después hay que separar el helio-3 de
      cantidades mucho mayores de hidrógeno y de helio ordinario. Lo difícil es la
      escala: las máquinas tendrían que excavar y calentar cantidades enormes de
      suelo para obtener un rendimiento muy pequeño.

  - id: who-wants-it
    title: "Quién lo quiere y por qué"
    claim: "Ya hay compradores con contrato, y nadie ha extraído todavía helio-3 en la Luna."
    lead: "Hoy la demanda viene de refrigeradores muy fríos para computadoras cuánticas y laboratorios, no de centrales eléctricas. Estados Unidos suministra solo unos miles de litros al año, y el mundo entero quizá de 22.000 a 30.000."
    keyLabel: "Compra acordada, Bluefors a Interlune"
    view: { layer: basemap, lat: 15, lon: -20, zoom: 1.2 }
    figure:
      value: "hasta 10.000 litros al año"
      label: "Helio-3 que el fabricante de equipos de refrigeración Bluefors acordó comprar a Interlune, de 2028 a 2037 (unos 1,35 kg al año)"
      sources: [S10, S9, S48, S61]
    key:
      short: "hasta 10.000 L al año"
      kind: claimed
    map: { site: procellarum }
    body: >
      Hoy la demanda no viene de centrales eléctricas. Viene de refrigeradores ultrafríos que se usan en computadoras cuánticas y laboratorios de física, y de detectores de radiación. En la Tierra, el helio-3 proviene sobre todo de la lenta desintegración del tritio. Estados Unidos suministra solo unos miles de litros al año, y el mundo entero quizá de 22.000 a 30.000. Por eso algunos compradores han firmado acuerdos por helio-3 de la Luna antes de que nadie lo haya extraído allí. Interlune, la empresa vendedora en la mayoría de esos acuerdos, afirma que sus primeras entregas podrían ser helio-3 separado de helio terrestre.

  - id: fusion-power
    title: "¿Podría dar energía a la Tierra?"
    claim: "Un posible combustible para un reactor que nadie ha construido."
    lead: "La fusión con helio-3 dejaría pocos residuos radiactivos, pero ninguna máquina ha producido con ella más energía de la que consumió. Un décimo de la electricidad mundial prevista para 2040 exigiría excavar más de mil kilómetros cuadrados al año."
    keyLabel: "Superficie por excavar cada año en el suelo más rico del mapa, para el 10 % de la electricidad mundial en 2040"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "unos {{km2.tranq}} a {{km2.proc}} km² al año"
      label: "Suelo que habría que excavar, a 3 m de profundidad, para producir el 10 % de la electricidad mundial prevista para 2040, con los {{med.proc0}} a {{med.tranq0}} ppb de las llanuras más ricas de nuestro mapa. Una revisión de 2015 da 500 km² al año para suelo con 20 ppb"
      sources: [M1, S1, S59, S62, E1]
    key:
      short: "más de 1000 km² al año"
      kind: modelled
    map: { site: procellarum }
    body: >
      En teoría, el helio-3 podría alimentar un tipo de fusión que genera pocos
      residuos radiactivos. Un gramo podría liberar tanto calor como quemar unas
      24 toneladas de carbón. Algunas máquinas de prueba lo han fusionado, pero
      ninguna ha producido más energía de la que consumió, y el combustible debe
      estar unas tres a cinco veces más caliente que el que usa la mayoría de los
      proyectos de fusión (deuterio y tritio). Abastecer una décima parte de la
      electricidad mundial prevista para 2040 supondría excavar más de mil
      kilómetros cuadrados cada año con las concentraciones de nuestro mapa.

  - id: unknowns
    title: "Lo que aún no sabemos"
    claim: "El mapa se pone a prueba con suelo de solo {{fitN}} lugares."
    lead: "Al dejar fuera del ajuste un lugar cada vez, el rango contuvo los {{cov.calN}}, pero nueve lugares no pueden demostrar con qué frecuencia acierta. Los polos y los puntos más ricos nunca se han muestreado."
    keyLabel: "Lugares de alunizaje con los que se pone a prueba el mapa"
    view: { layer: illumination, lat: -89.9, lon: 0, zoom: 2 }
    figure:
      value: "9 lugares"
      label: "Lugares de alunizaje de Apolo y Luna con helio-3 medido, con los que se pone a prueba nuestro mapa, todos en la cara visible. La fórmula en sí se ajusta con suelos de {{fitSites}} lugares del Apolo"
      sources: [M1, S23, S32, S46, S49, S60]
    key:
      short: "9 lugares"
      kind: measured
      ref: "site:Chang'e-5"
      format: "{n} ppb"
      rangeCaption: "En Chang'e-5, un lugar que no entró en el ajuste: nuestro rango y dos suelos medidos"
      measured: "Li 2023"
      marks: [{ value: 11.2, kind: measured, label: "Zhang 2024" }]
    map: { site: shackleton, layer: illumination }
    body: >
      Nuestro mapa es una estimación puesta a prueba con suelo de solo
      {{fitN}} lugares. Al dejar fuera del ajuste un lugar cada vez, el mapa
      se desvía en ellos unos {{looB1}} ppb, y el rango contuvo los
      {{cov.calN}}. Eso suena mejor de lo que es: los mapas de titanio se
      entrenaron con esos mismos suelos, y nueve lugares no pueden mostrar con
      qué frecuencia acierta el rango. En el Chang'e-6, un suelo que dejamos
      fuera, el mapa se desvía {{e.ce6}} ppb. En el Chang'e-5 dos estudios no coinciden (3,7 y 11,2 ppb),
      así que todavía no lo evaluamos. Los puntos más ricos del mapa nunca se
      han muestreado. Puede que parte del helio se haya escapado de las muestras
      en el viaje a la Tierra, así que los valores reales podrían ser más
      altos. Los mapas de titanio que usamos terminan en {{maxLat}}° de latitud,
      y nadie sabe cuánto helio retienen los polos, que son muy fríos, así que
      el mapa no muestra nada más allá. Y nadie ha demostrado todavía que
      extraerlo pueda ser rentable. En 2023, el Servicio Geológico de EE. UU.
      clasificó el helio-3 lunar como "recurso inferido no recuperable": es
      probable que esté allí, pero la tecnología para recuperarlo no existe y no
      se espera en un plazo de 30 años.
---

# Fuentes

La lista `sources` de cada capítulo cubre su cifra destacada y todos los números de su texto.

- **M1** Modelo {{model}} de Helunar. Consulta "Cómo se hace el mapa" para ver la fórmula, los datos de entrada, la calibración con {{fitSoils}} suelos de {{fitSites}} lugares del Apolo, las pruebas en {{fitN}} lugares de alunizaje y el rango. Medianas: Mare Tranquillitatis {{med.tranq}} ppb, oeste de Oceanus Procellarum {{med.proc}} ppb, tierras altas de la cara oculta {{med.far}} ppb; total en los 3 m superiores de la Luna por debajo de {{maxLat}}° de latitud, con 1660 kg/m³, de unas {{t.central}} t en la estimación central (de {{t.rangeLo}} a {{t.rangeHi}} t según la relación elegida), {{t.low}} t en la baja y {{t.high}} t en la alta; alrededor del {{highland}} % del total central en celdas con poco titanio (sobre todo tierras altas). El total bajo se apoya en un piso de {{floor}} ppb, la media por estación más baja medida ({{floorShare}} % del total bajo; {{t.lowNoFloor}} t sin él). Pruebas dejando un lugar fuera, con medias de suelo total: {{cov.cal}} de {{cov.calN}} lugares de alunizaje dentro del rango, y el Chang'e-6 dentro; error de {{looB}} ppb; el Chang'e-5 sin evaluar mientras sus dos valores publicados no coincidan.
- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 a 167. https://doi.org/10.1177/0309133314567585. Usado para: perfil de gas constante hasta 2 a 3 m de profundidad en los núcleos de perforación, la profundidad que alcanzó el Apolo; unos 0,10 g/m² en los mares más ricos (2 × 10⁸ kg en 2 millones de km² a 3 m); 500 km² al año para el 10 % de la electricidad mundial proyectada para 2040 (40.000 TWh) con un 50 % de eficiencia, a partir de suelo con 20 ppb; He/H del viento solar de unos 0,04; posible pérdida en las muestras de hasta el 40 %.
- **S2** Fegley, B. y Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. En *Resources of Near-Earth Space*, University of Arizona Press. Citado a través de S1. Promedio de 4,2 ± 3,4 ppb en suelos de las misiones Apolo y Luna (Ding et al. 2023 dan un promedio Apolo de 3,59 ppb).
- **S3** Coplan, Ogilvie, Bochsler y Geiss. The relative abundance of ³He⁺⁺ in the solar wind. Datos de la nave ISEE-3, de 1978 a 1981: ³He/⁴He del viento solar de unos 4,3 × 10⁻⁴, de acuerdo con las mediciones de las láminas del Apolo. Informe técnico de la NASA: https://ntrs.nasa.gov/citations/19840005043. Los datos de Ulysses dan unos 3,75 × 10⁻⁴; el suelo del Chang'e-5 da 4,02 × 10⁻⁴ (S32 en la metodología).
- **S5** Fa, W. y Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 a 23. https://doi.org/10.1016/j.icarus.2007.03.014. Más de 20 ppb en Mare Tranquillitatis y Oceanus Procellarum; total global de unos 6,5 × 10⁸ kg.
- **S9** Programa de Isótopos del Departamento de Energía de EE. UU. Supply and demand of helium-3. https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 ("miles de litros" disponibles al año, procedentes de la desintegración del tritio).
- **S10** Comunicado de prensa de Bluefors (2025-09-16). Bluefors to source helium-3 from the Moon with Interlune. https://bluefors.com/news/bluefors-to-source-helium-3-from-the-moon-with-interlune-to-power-next-phase-of-quantum-industry-growth/. 10.000 litros son unos 1,35 kg, a razón de 7430 litros por kg.
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. NASA KSC, AIAA ASCEND 2021. https://ntrs.nasa.gov/citations/20210022801. 1 g de ³He a partir de 75 t de suelo excavado con 20 ppb (Wisconsin Mark III); liberación según la temperatura; del 70 al 96 % del ⁴He implantado se liberó de suelo lunar artificial a temperatura ambiente al mantenerlo en movimiento.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf. Del 80 al 90 % del ³He liberado a 700 °C (Gibson 1971).
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 a 7432. https://doi.org/10.1016/j.gca.2009.09.013. ³He/⁴He del viento solar de (4,64 ± 0,09) × 10⁻⁴, alrededor de 1 de cada 2200.
- **S23** Slyuta, E. N., Abdrakhimov, A. M. y Galimov, E. M. (2007). LPSC XXXVIII, resumen 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf. Valores de helio-3 por lugar para Apolo 11, 12, 14, 15, 16, 17 y Luna 16, 20, 24; total global de unos 2,47 millones de t.
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. Suelo del Chang'e-5: 3,74 ppb de ³He, cálculo nuestro a partir del ⁴He y la relación isotópica publicados, donde el mapa marca {{s.ce5.c}} ppb.
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. Un segundo suelo del Chang'e-5, medido del mismo modo en una porción distinta recogida con la pala: 11,2 ppb de ³He, cálculo nuestro. Procede del mismo laboratorio que el valor del Chang'e-6 (S46).
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). *Nature Geoscience* 19, 887 a 892. https://doi.org/10.1038/s41561-026-02042-w. Suelo del Chang'e-6: 4,42 ppb de ³He a partir del ⁴He y el ³He/⁴He publicados ({{s.ce6.m}} ppb tal como se evalúa), donde el mapa marca {{s.ce6.c}} ppb (de {{s.ce6.lo}} a {{s.ce6.hi}}); sus autores informan que la ilmenita desempeña un papel crucial en la cantidad de helio que guarda el suelo. Que la cara oculta no muestre un aporte extra por el viento solar adicional es lectura nuestra, y el valor en ppb es cálculo nuestro.
- **S48** GeekWire (2026). Interlune helium-3 Cold Capture. https://www.geekwire.com/2026/interlune-helium-3-cold-capture-moon/. Reportaje: los primeros envíos de helio-3 de Interlune probablemente procederán de helio terrestre.
- **S25** Ding, C. et al. (2023). *IEEE JSTARS* 16, 2764 a 2776. https://doi.org/10.1109/JSTARS.2023.3253499. Afirma que la ilmenita retiene de 10 a 100 veces más helio que el piroxeno, el olivino o la plagioclasa; no lo midió, y no encontramos ninguna fuente de laboratorio para esa cifra. También, de 0,083 a 0,114 g/m² en el lugar del Chang'e-3.
- **S59** Jacquinot, J. y Sadler, G. J. (1992). D-³He fusion in the Joint European Torus tokamak: recent experimental results. *Fusion Technology* 21(4), 2254 a 2264. https://www.ans.org/pubs/journals/fst/article-29719/. 140 kW de potencia de fusión a partir de deuterio y helio-3, alrededor del 1 % de la potencia usada para calentar el combustible.
- **S60** Keszthelyi, L. P. et al. (2023). Circular 1507 del Servicio Geológico de EE. UU., sobre la clasificación de recursos en el espacio. https://pubs.usgs.gov/circ/1507/cir1507.pdf. La página 9 llama al ³He lunar "inferred unrecoverable resource" (recurso inferido no recuperable); la página 5 define "no recuperable": la tecnología no existe y no es probable que exista en un plazo de 30 años.
- **S61** Oferta mundial de helio-3, unos 22.000 a 30.000 litros al año, unos 3 a 4 kg. Informes del sector; ninguno de los dos cita una fuente primaria. Lowy Institute (2025-09-24), https://www.lowyinstitute.org/the-interpreter/real-battle-moon-s-resources-here-earth ; PostQuantum (2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/
- **S62** Wurzel, S. E. y Hsu, S. C. (2022). Progress toward fusion energy breakeven and gain as measured against the Lawson criterion. https://arxiv.org/abs/2105.10954. Tabla III: el triple producto que necesita un reactor es mínimo a 14 keV en la fusión D-T y entre 63 y 68 keV en la D-³He.
- **E1** Nuestros cálculos, a partir de nuestras propias notas de ingeniería: suelo que hay que excavar = 1 g ÷ (C × 10⁻⁹ × 0,69), donde 0,69 es la recuperación total (90 % del helio retenido con el polvo fino, 85 % liberado a 700 °C, 90 % capturado). Eso da unas {{dig.tranq}} t con {{med.tranq0}} ppb y 72 t con 20 ppb, en línea con S22. Helio-3 por km² hasta 3 m = C × 10⁻⁹ × 1660 kg/m³ × 3 m × 10⁶ m², unos 5 kg por ppb: unos {{kg.proc}} kg con {{med.proc}} ppb, {{kg.tranq}} kg con {{med.tranq}} ppb y 100 kg con 20 ppb. Área que hay que excavar para una décima parte de la electricidad mundial en 2040: los 500 km² al año de S1 con 20 ppb, escalados a nuestras medianas, son unos {{km2.tranq}} km² con {{med.tranq}} ppb y {{km2.proc}} km² con {{med.proc}} ppb. Un gramo de ³He libera unos 163 MWh de calor en la fusión D-³He (18,35 MeV por reacción); el carbón, con unos 24 MJ/kg, da el mismo calor con unas 24 t. "Unas tres a cinco veces más caliente": la fusión D-T funciona mejor cerca de 20 keV y la D-³He cerca de 60 keV en un informe de la NASA (https://ntrs.nasa.gov/api/citations/19930004797/downloads/19930004797.pdf), y cerca de 14 y de 63 a 68 keV en S62.

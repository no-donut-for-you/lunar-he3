---
id: faq
title: "Preguntas frecuentes"
lang: es
status: draft
updated: 2026-12-20
# Source ids match story.md and methodology.md; extra sources for this page are listed below.
questions:
  - id: what-is-it
    q: "¿Qué es el helio-3?"
    a: >
      Una forma ligera y escasa del helio. El helio ordinario tiene dos neutrones;
      el helio-3 tiene uno. En la Tierra es tan escaso que la mayor parte del
      suministro se obtiene como subproducto del tritio, un gas radiactivo que se
      convierte lentamente en helio-3.
    sources: [S9]

  - id: why-moon
    q: "¿Por qué hay helio-3 en la Luna y tan poco en la Tierra?"
    a: >
      El viento del Sol transporta helio-3. La atmósfera y el campo magnético de
      la Tierra impiden que ese viento llegue al suelo, y el helio que alcanza
      nuestra atmósfera se escapa poco a poco al espacio. La Luna no tiene
      atmósfera ni un campo magnético global, así que durante miles de millones
      de años el viento ha incrustado helio-3 en su polvo.
    sources: [S1]

  - id: how-much
    q: "¿Cuánto hay?"
    a: >
      Nuestra estimación central es de unas {{t.central}} toneladas en los 3
      metros superiores de la Luna por debajo de 70° de latitud, dentro de un
      rango de unas {{t.low}} a {{t.high}} toneladas. Otras formas razonables
      de ajustar los mismos suelos dan de {{t.rangeLo}} a {{t.rangeHi}}
      toneladas para el valor central. Alrededor del {{highland}} % está en
      suelo de tierras altas con poco titanio, donde depende de suelos de
      {{fitSites}} lugares del Apolo. Por encima de 70° no damos ninguna
      estimación. Las
      estimaciones publicadas para toda la Luna van de unas 650.000 a unos 2,5
      millones de toneladas, sobre todo porque los estudios suponen distintas
      profundidades del suelo. Está muy disperso: un metro cúbico de suelo
      con el promedio medido en las muestras, unos 4 ppb, contiene unos 0,007
      gramos (0,004 gramos por tonelada).
    sources: [M1, S1, S2, S5, S23]

  - id: how-sure
    q: "¿Qué tan seguros están del mapa?"
    a: >
      Menos de lo que sugieren los resultados de las pruebas, y lo mostramos.
      Probamos el mapa con suelo de {{fitN}} lugares de alunizaje, todos en la
      cara visible, frente al promedio de los suelos medidos en cada lugar.
      Dejando cada uno fuera del ajuste por turno, el mapa se desvía en ellos
      unos {{looB1}} ppb. En el Chang'e-6, una muestra china que dejamos fuera
      del ajuste, el mapa se desvía {{e.ce6}} ppb. En el Chang'e-5 dos
      mediciones publicadas no coinciden (3,7 y 11,2 ppb), así que todavía no
      lo evaluamos. El rango contuvo los {{cov.calN}} lugares de alunizaje y
      el Chang'e-6, pero los mapas de titanio se entrenaron con esos mismos
      suelos, y nueve lugares no bastan para saber con qué frecuencia acierta
      un rango. Léelo como un intervalo probable, no como una certeza. Por
      encima de 70° de latitud el mapa no muestra nada.
    sources: [M1, S23, S32, S46, S49]

  - id: where-best
    q: "¿Dónde están los mejores lugares?"
    a: >
      En las llanuras oscuras de lava ricas en titanio, sobre todo Mare
      Tranquillitatis y Oceanus Procellarum, en la cara visible. Nuestro modelo
      sitúa su valor central en unos {{med.proc0}} a {{med.tranq0}} ppb; un
      modelo publicado anterior da más de 20 ppb.
      El único suelo medido en el oeste de Oceanus Procellarum, el del
      Chang'e-5, dio 3,7 ppb en un estudio y 11,2 ppb en otro. Nuestro mapa
      sigue solo al titanio: el único suelo de la cara oculta medido hasta
      ahora (Chang'e-6) guarda helio en proporción a su ilmenita, no al viento
      solar adicional que recibe la cara oculta, y la cara oculta
      tiene pocas llanuras de ese tipo. Los polos son una pregunta abierta.
    sources: [M1, S5, S7, S32, S49, S46]

  - id: worth-mining
    q: "¿Vale la pena extraerlo?"
    a: >
      Nadie lo sabe todavía. El helio-3 se vende a un precio muy alto porque es
      escaso, y algunos compradores han firmado acuerdos tempranos. Pero incluso
      en las llanuras más ricas habría que excavar unas {{dig.tranq}} toneladas por cada
      gramo con nuestra ley mediana. Una máquina que excavara 100 toneladas por
      hora durante el día solo produciría allí unos 3 kilogramos al año. No se ha
      demostrado que eso pueda ser rentable.
    sources: [S22, E1, M1, S40]

  - id: price
    q: "¿Cuánto vale?"
    a: >
      No hay un precio de mercado público. Las estimaciones del sector rondan los 1900 a 2600 dólares estadounidenses por litro de gas a temperatura y presión estándar; 1 kilogramo equivale a unos 7400 a 7500 litros. El Departamento de Energía de EE. UU., que vende helio-3, no publica un precio por litro. En mayo de 2025 acordó comprar 3 litros a Interlune a un precio cercano al de mercado de ese momento, sin decir cuál era. Interlune, una empresa que planea extraerlo y venderlo, fija el precio en unos 20 millones de dólares por kilogramo, que equivalen a unos 2700 dólares por litro; esa cifra es suya. Son estimaciones y afirmaciones de empresas, no datos de mercado.
    sources: [S16, S17]

  - id: power-earth
    q: "¿Podría dar energía a la Tierra?"
    a: >
      No pronto, y quizá nunca. Necesitaría un tipo de reactor de fusión que aún
      no existe y que debe funcionar a una temperatura unas tres veces mayor que
      los principales experimentos de fusión actuales. Una revisión concluyó que
      abastecer solo una décima parte de la electricidad mundial supondría
      excavar unos 500 kilómetros cuadrados del suelo más rico cada año.
    sources: [S1, E1]

  - id: clean
    q: "¿Es limpia la fusión con helio-3?"
    a: >
      Más limpia que algunas opciones, pero no del todo. La reacción principal no
      produce neutrones, que son los que vuelven radiactivas las piezas de un
      reactor. Pero algunas reacciones secundarias entre átomos de deuterio no se
      pueden evitar, y esas sí producen neutrones.
    sources: [S1]

  - id: uses-today
    q: "¿Para qué se usa hoy?"
    a: >
      Sobre todo para enfriar y para detectar. Unos refrigeradores especiales lo
      usan para llegar a una fracción diminuta de grado por encima del cero
      absoluto, algo que necesitan muchas computadoras cuánticas y experimentos de
      física. Cada uno contiene unos 5 a 40 litros. También se usa en
      detectores de neutrones para seguridad e investigación, y en algunos
      estudios médicos de los pulmones.
    sources: [S9, S14, S22b]

  - id: legal
    q: "¿Es legal hacer minería en la Luna?"
    a: >
      No está resuelto. El Tratado del Espacio Ultraterrestre de 1967 dice que
      ningún país puede reclamar la Luna, pero no aclara si las empresas pueden
      extraer y vender recursos. Un tratado de 1979 llama a los recursos lunares
      patrimonio común de la humanidad, pero pocos países se adhirieron. Una ley
      estadounidense de 2015 dice que sus ciudadanos pueden ser dueños de lo que
      recolecten, y 79 países han firmado los Acuerdos de Artemis, que tienen una
      postura similar. Otros no están de acuerdo.
    sources: [S18, S19, S20, S23b]

  - id: who
    q: "¿Quién intenta conseguirlo?"
    a: >
      La empresa emergente Interlune ha firmado acuerdos de compra, entre ellos 3 litros para el Departamento de Energía de EE. UU. para abril de 2029. Sus primeras entregas podrían ser helio-3 separado de helio terrestre. Planea enviar una cámara a la Luna en el módulo Griffin-1 (no antes de enero de 2027) y una pequeña prueba de extracción en 2028. Magna Petra planea medir el helio-3 con un instrumento de la NASA en un módulo de ispace, ahora en la Misión 4 o posterior (hacia 2029). Científicos chinos lo estudian en el suelo del Chang'e-5. Nadie ha recolectado nada en la Luna todavía.
    sources: [S21, S24b, S25b, S26b, S48]

  - id: harm
    q: "¿La minería dañaría la Luna?"
    a: >
      Removería grandes extensiones de suelo superficial, que además guardan un
      registro de la historia del Sol. El polvo levantado por máquinas y módulos
      de aterrizaje podría dañar otras misiones y lugares históricos como los
      sitios de alunizaje del Apolo. La NASA ha publicado recomendaciones para
      mantenerse alejado de esos lugares, pero no son vinculantes para nadie.
    sources: [S27b]

  - id: other-gases
    q: "¿Se obtendría algo más del suelo?"
    a: >
      Sí, y en mucha mayor cantidad. Por cada kilogramo de helio-3, calentar el
      suelo también libera unas 6 toneladas de hidrógeno, 3 toneladas de helio
      ordinario y 3 toneladas de agua, además de algunos gases de carbono y de
      nitrógeno. En la Luna, estos podrían ser más útiles que el propio helio-3,
      por ejemplo como combustible para cohetes.
    sources: [S22]

  - id: data
    q: "¿De dónde salen sus datos y puedo usarlos?"
    a: >
      De la ciencia publicada: resultados de laboratorio de muestras de las
      misiones Apolo y Luna, y mapas hechos con sondas en órbita lunar de la NASA,
      la JAXA y otras agencias. Cada capa enlaza a sus fuentes y a nuestra página
      de método. Nuestros mapas y datos se pueden descargar y reutilizar bajo una
      licencia Creative Commons Atribución, siempre que nos cites a nosotros y a
      las misiones originales.
    sources: [M1]
---

# Fuentes

Los ids M1, E1, S1, S2, S3, S5, S9, S10, S22, S23, S25 y S48 están en story.md; S4, S6, S8, S12 a S14, S24 y S26 a S53, en methodology.md. Fuentes adicionales de esta página:

- **S7** Johnson, J. R., Swindle, T. D. y Lucey, P. G. (1999). *Geophysical Research Letters* 26(3), 385 a 388. https://doi.org/10.1029/1998GL900305 (los valores más altos, en los mares de la cara oculta y en los mares ricos en Ti de la cara visible).
- **S16** Comunicado de prensa de Interlune (2025-05-07). US Department of Energy buys helium-3 from Interlune. https://www.interlune.space/press-release/u-s-department-of-energy-buys-helium-3-from-u-s-space-resources-company-interlune-in-historic-agreement ; precio de 20 millones de dólares por kilogramo, una declaración de Interlune (su director ejecutivo, Rob Meyerson, citado por CIM Magazine, 2025-09-25): https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/. 20 millones ÷ 7430 litros por kg son unos 2700 dólares por litro.
- **S17** Estimaciones de precio a granel: de 1900 a 2600 dólares por litro (PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/ ; de 2000 a 2500 dólares por litro (Pulsar Helium, que cita como fuente el DOE Isotope Program de EE. UU., sin fecha, consultada el 2026-12-19), https://pulsarhelium.com/he-hub/about-he/ ; unos 2500 dólares por litro (Edelgas Group, CIM Magazine, 2025-09-25), https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/ ; el DOE Isotope Program no publica un precio por litro (consultada el 2026-12-20), https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 ; en mayo de 2025 el DOE acordó comprar 3 litros a Interlune "at approximately today's commercial market price", sin revelar el precio (Inside Outer Space, 2026-03-19), https://www.leonarddavid.com/?p=48064 . Litros de gas a temperatura y presión estándar, unos 7400 a 7500 por kilogramo. Etiquetadas como "estimación".
- **S18** Tratado del Espacio Ultraterrestre (1967), artículo II. Oficina de las Naciones Unidas para Asuntos del Espacio Ultraterrestre. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outerspacetreaty.html
- **S19** US Commercial Space Launch Competitiveness Act, Public Law 114-90 (2015), título IV, 51 U.S.C. 51303. https://www.congress.gov/bill/114th-congress/house-bill/2262
- **S20** NASA, Acuerdos de Artemis. https://www.nasa.gov/artemis-accords/ (79 signatarios según un comunicado de la NASA del 2026-12-13).
- **S21** Acuerdos de Interlune: Programa de Isótopos del DOE, 3 litros para abril de 2029 (2025-05-07); Maybell Quantum, miles de litros al año de 2029 a 2035 (2025-05-07); Bluefors, hasta 10.000 litros al año de 2028 a 2037 (2025-09-16). https://www.interlune.space/press-release/interlune-announces-maybell-quantum-as-first-commercial-customer-to-buy-helium-3
- **S22b** Congressional Research Service (2011). The helium-3 shortage: supply, demand, and options for Congress, R41419 (imágenes médicas de pulmón, detectores de neutrones). https://www.everycrsreport.com/files/20111006_R41419_7303f1d7c70786db47dd2aa18ba24f7a85e9c23d.html
- **S23b** Acuerdo sobre la Luna (1979). Oficina de las Naciones Unidas para Asuntos del Espacio Ultraterrestre. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/moon-agreement.html (unos 17 Estados parte; EE. UU., China y Rusia no están entre ellos).
- **S24b** Cámara multiespectral de Interlune en el róver FLIP de Astrolab, a bordo del Griffin-1 de Astrobotic (2025-08-05): https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; carga útil de Interlune financiada por la NASA en un módulo de aterrizaje comercial de 2028 (2026-05-04): https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. El Griffin-1 está previsto no antes de enero de 2027 (NASA y Voyager, finales de 2026, vía Wikipedia, consultada el 2026-12-19): https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S25b** Magna Petra e ispace: el espectrómetro de masas MSOLO de la NASA en un microróver de ispace para medir helio-3 (2025-10-03), https://ispace-inc.com/wp-content/uploads/2025/10/20251003-MagnaPetra_ispace.pdf ; pasó de la Misión 3 a la Misión 4 o posterior, prevista para 2029 (conferencia de resultados de ispace, 2026-08-12), https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S26b** Academia China de Ciencias (2026-07-24), cobertura de prensa. Helio-3 atrapado en burbujas en el suelo del Chang'e-5; el estudio es S13 en la metodología. https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S27b** NASA (2011). NASA's recommendations to space-faring entities: how to protect and preserve the historic and scientific value of U.S. government lunar artifacts. https://www.nasa.gov/pdf/617743main_NASA-USG_LUNAR_HISTORIC_SITES_RevA-508.pdf

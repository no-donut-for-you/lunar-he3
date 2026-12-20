---
id: faq
title: "Perguntas que as pessoas fazem"
lang: pt-BR
status: draft
updated: 2026-12-20
# Source ids match story.md and methodology.md; extra sources for this page are listed below.
questions:
  - id: what-is-it
    q: "O que é o hélio-3?"
    a: >
      Uma forma leve e rara de hélio. O hélio comum tem dois nêutrons; o
      hélio-3 tem um. Na Terra ele é tão raro que a maior parte da oferta é
      obtida como subproduto do trítio, um gás radioativo que vira hélio-3 aos
      poucos.
    sources: [S9]

  - id: why-moon
    q: "Por que há hélio-3 na Lua e tão pouco na Terra?"
    a: >
      O vento solar traz hélio-3. O ar e o campo magnético da Terra mantêm
      esse vento longe do chão, e o hélio que chega ao nosso ar escapa aos
      poucos para o espaço. A Lua não tem ar nem campo magnético global, então
      há bilhões de anos o vento vem cravando hélio-3 na sua poeira.
    sources: [S1]

  - id: how-much
    q: "Quanto existe?"
    a: >
      Nossa estimativa central é de cerca de {{t.central}} toneladas nos 3
      metros superiores da Lua abaixo de 70° de latitude, numa faixa de cerca
      de {{t.low}} a {{t.high}} toneladas. Outras formas justas de ajustar os
      mesmos solos dão de {{t.rangeLo}} a {{t.rangeHi}} toneladas para o
      valor central. Cerca de {{highland}}% disso está em solo das terras
      altas pobre em titânio, onde depende de solos de {{fitSites}} locais
      das Apollo. Acima de 70° não damos estimativa. As estimativas
      publicadas para a Lua inteira vão de cerca de 650 mil a
      cerca de 2,5 milhões de toneladas, principalmente porque os estudos
      supõem profundidades de solo diferentes. Ele está muito espalhado: um
      metro cúbico de solo com a média medida nas amostras, cerca de 4 ppb,
      guarda cerca de 0,007 grama (0,004 grama por tonelada).
    sources: [M1, S1, S2, S5, S23]

  - id: how-sure
    q: "Qual é o grau de certeza do mapa?"
    a: >
      Menor do que as notas dos testes sugerem, e mostramos isso. Testamos o
      mapa com solo de {{fitN}} locais de pouso, todos no lado visível,
      comparando com a média dos solos medidos em cada local. Deixando cada
      um fora do ajuste por vez, o mapa erra nesses locais em cerca de
      {{looB1}} ppb. Na Chang'e-6, uma amostra chinesa que deixamos fora do
      ajuste, o mapa erra em {{e.ce6}} ppb. Na Chang'e-5, duas medições
      publicadas discordam (3,7 e 11,2 ppb), então ainda não a avaliamos. A
      faixa incluiu todos os {{cov.calN}} locais de pouso e a Chang'e-6, mas
      os mapas de titânio foram treinados com os mesmos solos, e nove locais
      não mostram com que frequência uma faixa acerta. Leia a faixa como um
      intervalo provável, não como uma certeza. Acima de 70° de latitude, o
      mapa não mostra nada.
    sources: [M1, S23, S32, S46, S49]

  - id: where-best
    q: "Onde estão os melhores lugares?"
    a: >
      Nas planícies escuras de lava ricas em titânio, sobretudo o Mar da
      Tranquilidade e o Oceano das Tempestades, no lado visível. Nosso modelo
      põe o meio delas em cerca de {{med.proc0}} a {{med.tranq0}} ppb; um
      modelo publicado mais antigo dá mais de 20 ppb. O
      único solo medido no oeste do Oceano das Tempestades, o da Chang'e-5,
      deu 3,7 ppb num estudo e 11,2 ppb em outro. Nosso mapa segue só o
      titânio: o único solo do lado oculto medido até agora (Chang'e-6) guarda
      hélio na proporção da sua ilmenita, não do vento solar extra que o lado
      oculto recebe, e o lado oculto tem poucas planícies
      desse tipo. Os polos são uma questão em aberto.
    sources: [M1, S5, S7, S32, S49, S46]

  - id: worth-mining
    q: "Vale a pena minerar?"
    a: >
      Ninguém sabe ainda. O hélio-3 é vendido por um preço muito alto porque
      é escasso, e alguns compradores já assinaram contratos antecipados. Mas,
      mesmo nas planícies mais ricas, seria preciso escavar cerca de {{dig.tranq}}
      toneladas para obter um grama, com o nosso teor mediano. Uma máquina
      escavando 100 toneladas por hora durante o dia produziria ali só uns 3
      quilos por ano. Ninguém mostrou ainda que isso pode dar lucro.
    sources: [S22, E1, M1, S40]

  - id: price
    q: "Quanto ele vale?"
    a: >
      Não existe um preço público de mercado. Estimativas do setor ficam em cerca de 1.900 a 2.600 dólares por litro de gás em temperatura e pressão padrão; 1 quilograma dá cerca de 7.400 a 7.500 litros. O Departamento de Energia dos EUA, que vende hélio-3, não publica preço por litro. Em maio de 2025, ele aceitou comprar 3 litros da Interlune a um preço próximo ao de mercado da época, sem dizer qual era. A Interlune, empresa que planeja minerá-lo e vendê-lo, põe o preço em cerca de 20 milhões de dólares por quilograma, o que dá cerca de 2.700 dólares por litro; esse valor é dela. São estimativas e afirmações de empresa, não dados de mercado.
    sources: [S16, S17]

  - id: power-earth
    q: "Ele poderia abastecer a Terra?"
    a: >
      Não tão cedo, e talvez nunca. Seria preciso um tipo de reator de fusão
      que ainda não existe e que teria de funcionar cerca de três vezes mais
      quente que os principais experimentos de fusão de hoje. Uma revisão
      concluiu que fornecer só um décimo da eletricidade do mundo exigiria
      escavar cerca de 500 quilômetros quadrados do solo mais rico todo ano.
    sources: [S1, E1]

  - id: clean
    q: "A fusão com hélio-3 é limpa?"
    a: >
      Mais limpa que algumas opções, mas não totalmente. A reação principal
      não gera nêutrons, que são o que torna radioativas as peças de um
      reator. Mas algumas reações paralelas entre átomos de deutério não podem
      ser evitadas, e essas geram nêutrons.
    sources: [S1]

  - id: uses-today
    q: "Para que ele é usado hoje?"
    a: >
      Principalmente para resfriar e detectar. Refrigeradores especiais o
      usam para chegar a uma fração minúscula de grau acima do zero absoluto,
      do que precisam muitos computadores quânticos e experimentos de física.
      Cada um contém cerca de 5 a 40 litros. Ele também é usado em
      detectores de nêutrons, para segurança e pesquisa, e em alguns exames
      médicos de pulmão.
    sources: [S9, S14, S22b]

  - id: legal
    q: "É legal minerar a Lua?"
    a: >
      A questão não está resolvida. O Tratado do Espaço Exterior, de 1967,
      diz que nenhum país pode reivindicar a Lua, mas não diz com clareza se
      empresas podem extrair e vender recursos. Um tratado de 1979 chama os
      recursos da Lua de patrimônio comum da humanidade, mas poucos países
      aderiram a ele. Uma lei dos EUA de 2015 diz que seus cidadãos podem ser
      donos do que coletarem, e 79 países assinaram os Acordos Artemis, que
      adotam uma visão parecida. Outros discordam.
    sources: [S18, S19, S20, S23b]

  - id: who
    q: "Quem está tentando obtê-lo?"
    a: >
      A startup Interlune assinou contratos de compra, entre eles um de 3 litros para o Departamento de Energia dos EUA até abril de 2029. As primeiras entregas podem ser de hélio-3 separado do hélio na Terra. Ela planeja mandar uma câmera à Lua no módulo Griffin-1 (não antes de janeiro de 2027) e um pequeno teste de extração em 2028. A Magna Petra planeja medir o hélio-3 com um instrumento da NASA num módulo de pouso da ispace, agora na Missão 4 ou posterior (por volta de 2029). Cientistas chineses o estudam no solo da Chang'e-5. Ninguém coletou hélio-3 na Lua até agora.
    sources: [S21, S24b, S25b, S26b, S48]

  - id: harm
    q: "A mineração danificaria a Lua?"
    a: >
      Ela revolveria grandes áreas do solo da superfície, que também guarda um
      registro da história do Sol. A poeira levantada por máquinas e módulos
      de pouso poderia danificar outras missões e lugares históricos, como os
      locais de pouso das Apollo. A NASA publicou recomendações para manter
      distância desses locais, mas elas não obrigam ninguém.
    sources: [S27b]

  - id: other-gases
    q: "Daria para tirar mais alguma coisa do solo?"
    a: >
      Sim, e em quantidade muito maior. Para cada quilograma de hélio-3,
      aquecer o solo também libera cerca de 6 toneladas de hidrogênio, 3
      toneladas de hélio comum e 3 toneladas de água, além de alguns gases de
      carbono e nitrogênio. Na Lua, isso poderia ser mais útil que o próprio
      hélio-3, por exemplo como combustível de foguete.
    sources: [S22]

  - id: data
    q: "De onde vêm os seus dados, e posso usá-los?"
    a: >
      Da ciência publicada: resultados de laboratório com amostras das Apollo
      e Luna, e mapas feitos por sondas em órbita da Lua, da NASA, da JAXA e
      de outras agências. Cada camada tem links para suas fontes e para a
      nossa página de método. Nossos mapas e dados podem ser baixados e
      reutilizados sob uma licença Creative Commons Atribuição, desde que você
      dê crédito a nós e às missões originais.
    sources: [M1]
---

# Fontes

Os ids M1, E1, S1, S2, S3, S5, S9, S10, S22, S23, S25 e S48 estão listados em story.md; S4, S6, S8, S12 a S14, S24 e S26 a S53, em methodology.md. Fontes adicionais desta página:

- **S7** Johnson, J. R., Swindle, T. D. e Lucey, P. G. (1999). *Geophysical Research Letters* 26(3), 385 a 388. https://doi.org/10.1029/1998GL900305 (valores mais altos nos mares do lado oculto e nos mares ricos em Ti do lado visível).
- **S16** Comunicado de imprensa da Interlune (2025-05-07). US Department of Energy buys helium-3 from Interlune. https://www.interlune.space/press-release/u-s-department-of-energy-buys-helium-3-from-u-s-space-resources-company-interlune-in-historic-agreement ; preço de 20 milhões de dólares por quilograma, declaração da Interlune (CEO Rob Meyerson, noticiada pela CIM Magazine, 2025-09-25): https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/. 20 milhões ÷ 7.430 litros por kg dá cerca de 2.700 dólares por litro.
- **S17** Estimativas de preço a granel: de 1.900 a 2.600 dólares por litro (PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/ ; de 2.000 a 2.500 dólares por litro (Pulsar Helium, citando como fonte o DOE Isotope Program dos EUA, sem data, consultada em 2026-12-19), https://pulsarhelium.com/he-hub/about-he/ ; cerca de 2.500 dólares por litro (Edelgas Group, CIM Magazine, 2025-09-25), https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/ ; o DOE Isotope Program não publica preço por litro (consultada em 2026-12-20), https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 ; em maio de 2025 o DOE aceitou comprar 3 litros da Interlune "at approximately today's commercial market price", sem divulgar o preço (Inside Outer Space, 2026-03-19), https://www.leonarddavid.com/?p=48064 . Litros de gás em temperatura e pressão padrão, cerca de 7.400 a 7.500 por quilograma. Marcadas como "estimativa".
- **S18** Tratado do Espaço Exterior (1967), Artigo II. Escritório das Nações Unidas para Assuntos do Espaço Exterior. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outerspacetreaty.html
- **S19** US Commercial Space Launch Competitiveness Act, Public Law 114-90 (2015), Título IV, 51 U.S.C. 51303. https://www.congress.gov/bill/114th-congress/house-bill/2262
- **S20** NASA, Acordos Artemis. https://www.nasa.gov/artemis-accords/ (79 signatários segundo um comunicado da NASA de 2026-12-13).
- **S21** Contratos da Interlune: Programa de Isótopos do DOE, 3 litros até abril de 2029 (2025-05-07); Maybell Quantum, milhares de litros por ano de 2029 a 2035 (2025-05-07); Bluefors, até 10.000 litros por ano de 2028 a 2037 (2025-09-16). https://www.interlune.space/press-release/interlune-announces-maybell-quantum-as-first-commercial-customer-to-buy-helium-3
- **S22b** Congressional Research Service (2011). The helium-3 shortage: supply, demand, and options for Congress, R41419 (imagem médica do pulmão, detectores de nêutrons). https://www.everycrsreport.com/files/20111006_R41419_7303f1d7c70786db47dd2aa18ba24f7a85e9c23d.html
- **S23b** Acordo da Lua (1979). Escritório das Nações Unidas para Assuntos do Espaço Exterior. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/moon-agreement.html (cerca de 17 partes; EUA, China e Rússia não estão entre elas).
- **S24b** Câmera multiespectral da Interlune no rover FLIP da Astrolab, a bordo do Griffin-1 da Astrobotic (2025-08-05): https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; carga útil da Interlune financiada pela NASA num módulo de pouso comercial em 2028 (2026-05-04): https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. O Griffin-1 está planejado para não antes de janeiro de 2027 (NASA e Voyager, fim de 2026, via Wikipédia, consultada em 2026-12-19): https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S25b** Magna Petra e ispace: espectrômetro de massa MSOLO, da NASA, num microrrover da ispace, para medir hélio-3 (2025-10-03), https://ispace-inc.com/wp-content/uploads/2025/10/20251003-MagnaPetra_ispace.pdf ; passou da Missão 3 para a Missão 4 ou posterior, prevista para 2029 (teleconferência de resultados da ispace, 2026-08-12), https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S26b** Academia Chinesa de Ciências (2026-07-24), cobertura na imprensa. Hélio-3 preso em bolhas no solo da Chang'e-5; o estudo é o S13 da metodologia. https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S27b** NASA (2011). NASA's recommendations to space-faring entities: how to protect and preserve the historic and scientific value of U.S. government lunar artifacts. https://www.nasa.gov/pdf/617743main_NASA-USG_LUNAR_HISTORIC_SITES_RevA-508.pdf

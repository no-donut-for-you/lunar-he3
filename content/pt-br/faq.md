---
id: faq
title: "Perguntas que as pessoas fazem"
lang: pt-BR
status: draft
updated: 2026-12-22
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
      metros superiores da Lua, entre as latitudes {{maxLat}}° norte e
      {{maxLat}}° sul. A estimativa baixa é de cerca de {{t.low}} toneladas, e
      a alta, de cerca de {{t.high}}. Outras formas razoáveis de ajustar a fórmula aos mesmos solos dão totais maiores, de até {{t.rangeHi}} toneladas. Cerca de {{highland}}% do nosso total está em solo pobre em titânio, sobretudo nas terras altas, onde a estimativa depende de solos de {{fitSites}} locais das Apollo. Acima de {{maxLat}}° não damos estimativa. As estimativas
      publicadas para a Lua inteira vão de cerca de 650 mil a
      cerca de 2,5 milhões de toneladas, principalmente porque os estudos
      supõem profundidades de solo diferentes. O hélio-3 está muito espalhado: um metro cúbico de solo com a média medida nas amostras, cerca de 4 ppb,
      guarda cerca de 0,007 grama (0,004 grama por tonelada).
    sources: [M1, S1, S2, S5, S23]

  - id: how-sure
    q: "Qual é o grau de certeza do mapa?"
    a: >
      Menor do que as notas dos testes sugerem, e mostramos isso. Testamos o
      mapa com solo de {{fitN}} locais de pouso, todos no lado visível,
      comparando com a média dos solos medidos em cada local. Deixando um
      por vez fora do ajuste, o mapa erra nesses locais em cerca de
      {{looB1}} ppb. Um palpite às cegas, a média dos outros locais, erraria
      em cerca de {{looGuess}} ppb. Na Chang'e-6, uma amostra chinesa que
      deixamos fora do ajuste, o mapa erra em {{e.ce6}} ppb. Na Chang'e-5,
      duas medições publicadas discordam (3,7 e 11,2 ppb), então ainda não a
      avaliamos. O valor de 11,2 e o da Chang'e-6 vêm do mesmo laboratório,
      então um problema num deles pode ser um problema nos dois. A faixa
      incluiu todos os {{cov.calN}} locais de pouso e a Chang'e-6, mas os
      mapas de titânio foram treinados com os mesmos solos, e nove locais não
      mostram com que frequência uma faixa acerta. Leia a faixa como um
      intervalo provável, não como uma certeza. Acima de {{maxLat}}° de
      latitude, o mapa não mostra nada.
    sources: [M1, S23, S32, S46, S49]

  - id: where-best
    q: "Onde estão os melhores lugares?"
    a: >
      Nas planícies escuras de lava ricas em titânio, sobretudo o Mar da
      Tranquilidade e o Oceano das Tempestades, no lado visível. No nosso
      modelo, a mediana delas fica em cerca de {{med.proc0}} a {{med.tranq0}} ppb; um
      modelo publicado mais antigo dá mais de 20 ppb. O
      único solo medido no oeste do Oceano das Tempestades, o da Chang'e-5,
      deu 3,7 ppb num estudo e 11,2 ppb em outro. Nosso mapa segue só o
      titânio. A equipe que mediu o único solo do lado oculto até agora
      (Chang'e-6) relata que o hélio dele acompanha a ilmenita. Na nossa
      leitura desses números, o vento solar extra que o lado oculto recebe não
      traz nenhum ganho, e o lado oculto tem poucas planícies ricas em
      titânio. Os polos são uma questão em aberto.
    sources: [M1, S5, S7, S32, S49, S46]

  - id: worth-mining
    q: "Vale a pena minerar?"
    a: >
      Ninguém sabe ainda. Em 2023, o Serviço Geológico dos EUA classificou o
      hélio-3 lunar como "recurso inferido não recuperável": ele provavelmente
      está lá, mas a tecnologia para recuperá-lo não existe e não é esperada
      nos próximos 30 anos. O hélio-3 é vendido por um preço muito alto porque
      é escasso, e alguns compradores já assinaram contratos antecipados. A
      questão não é a quantidade: o mundo usa poucos quilos por ano, e os 3
      metros superiores da Lua guardam centenas de milhares de toneladas. O que
      importa é o custo de cada grama. Mesmo nas planícies mais ricas, seria
      preciso escavar cerca de {{dig.tranq}} toneladas para obter um grama,
      com o nosso teor mediano. Uma máquina escavando 100 toneladas por hora
      durante o dia produziria ali só uns 2 quilos por ano. Ninguém mostrou
      ainda que isso pode dar lucro.
    sources: [S60, S61, S22, E1, M1, S40]

  - id: price
    q: "Quanto ele vale?"
    a: >
      Não existe um preço público de mercado. Relatórios do setor e o valor que a imprensa dá ao maior contrato assinado apontam para cerca de 2.000 a 3.000 dólares por litro de gás em temperatura e pressão padrão. Um quilograma dá cerca de 7.400 a 7.500 litros, então são cerca de 15.000 a 22.000 dólares por grama, ou de 15 a 22 milhões de dólares por quilograma. O Departamento de Energia dos EUA, que vende hélio-3, não publica preço por litro. Em maio de 2025, ele aceitou comprar 3 litros da Interlune a um preço próximo ao de mercado da época, sem dizer qual era. A Interlune, empresa que planeja minerar e vender hélio-3, põe o preço em cerca de 20 milhões de dólares por quilograma, o que dá cerca de 2.700 dólares por litro; esse valor é dela. São estimativas e afirmações de empresa, não dados de mercado.
    sources: [S16, S17]

  - id: power-earth
    q: "Ele poderia abastecer a Terra?"
    a: >
      Não tão cedo, e talvez nunca. Seria preciso um tipo de reator de fusão
      que ainda não existe, com um combustível cerca de três a cinco vezes
      mais quente que o da maioria dos projetos de fusão (deutério e trítio).
      Máquinas de teste já fizeram fusão com hélio-3, mas nenhuma produziu
      mais energia do que gastou. Uma revisão concluiu que fornecer só um
      décimo da eletricidade que o mundo deve usar em 2040 exigiria escavar
      cerca de 500 quilômetros quadrados por ano, se o solo tivesse 20 ppb.
      Com os {{med.proc0}} a {{med.tranq0}} ppb das planícies mais ricas do
      nosso mapa, seriam cerca de {{km2.tranq}} a {{km2.proc}} quilômetros
      quadrados por ano.
    sources: [S1, S59, S62, M1, E1]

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
      aderiram a ele. Estados Unidos, Luxemburgo e Japão têm leis que permitem
      que as empresas sejam donas do que coletarem, e os Emirados Árabes
      Unidos regulam a atividade por meio de licenças. Os Acordos Artemis,
      assinados por 79 países, dizem que retirar recursos não é, por si só,
      reivindicar território; China e Rússia não assinaram. Um grupo das
      Nações Unidas está redigindo princípios voluntários e pretende chegar a
      um acordo sobre eles em 2027.
    sources: [S18, S19, S19b, S20, S23b, S23c]

  - id: who
    q: "Quem está tentando obtê-lo?"
    a: >
      A startup Interlune assinou contratos para vender hélio-3, entre eles um de 3 litros para o Departamento de Energia dos EUA até abril de 2029. As primeiras entregas podem ser de hélio-3 separado do hélio na Terra. Ela planeja mandar uma câmera à Lua no módulo de pouso Griffin-1 (não antes de janeiro de 2027) e um pequeno teste de extração em 2028. A câmera lê o titânio e a idade do solo, não o hélio em si, e pousa perto do polo sul, onde nosso mapa está vazio. A Black Moon Energy diz que, em março de 2026, o Departamento de Energia dos EUA assinou um contrato para comprar dela também. A Magna Petra planeja medir o hélio-3 com um instrumento da NASA num módulo de pouso da ispace, agora na Missão 4 ou posterior (por volta de 2029). Cientistas chineses estudam o hélio-3 no solo da Chang'e-5. Ninguém extraiu hélio-3 na Lua até agora.
    sources: [S21, S21b, S24b, S25b, S26b, S48]

  - id: harm
    q: "A mineração danificaria a Lua?"
    a: >
      Ela revolveria grandes áreas do solo da superfície, que também guarda um
      registro da história do Sol. A poeira levantada por máquinas e módulos
      de pouso poderia atrapalhar outras missões e danificar lugares históricos, como os
      locais de pouso das Apollo. A Apollo 11 pousou dentro da planície mais
      rica do nosso mapa. A NASA publicou recomendações para manter distância
      desses locais, mas nenhuma regra internacional obriga a isso. Já o lado
      oculto é protegido por regras internacionais de rádio, para a
      radioastronomia.
    sources: [S27b, S27c]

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

Os ids M1, E1, S1, S2, S3, S5, S9, S10, S22, S23, S25, S48 e S59 a S62 estão listados em story.md; S4, S6, S8, S12 a S14, S24 e S26 a S53, em methodology.md. Fontes adicionais desta página:

- **S7** Johnson, J. R., Swindle, T. D. e Lucey, P. G. (1999). *Geophysical Research Letters* 26(3), 385 a 388. https://doi.org/10.1029/1998GL900305 (valores mais altos nos mares do lado oculto e nos mares ricos em Ti do lado visível).
- **S16** Comunicado de imprensa da Interlune (2025-05-07). US Department of Energy buys helium-3 from Interlune. https://www.interlune.space/press-release/u-s-department-of-energy-buys-helium-3-from-u-s-space-resources-company-interlune-in-historic-agreement ; preço de 20 milhões de dólares por quilograma, declaração da Interlune (CEO Rob Meyerson à SpaceNews, noticiada pela heise, 2025-01-28): https://heise.de/en/news/Interlune-Helium-3-from-the-moon-for-quantum-computers-on-Earth-10259748.html . 20 milhões ÷ 7.430 litros por kg dá cerca de 2.700 dólares por litro.
- **S17** Preço a granel, cerca de 2.000 a 3.000 dólares por litro, arredondado a partir destes valores: de 1.900 a 2.600 dólares por litro (PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/ ; de 2.000 a 2.500 dólares por litro (Pulsar Helium, citando como fonte o Programa de Isótopos do DOE, sem data, consultada em 2026-12-19), https://pulsarhelium.com/he-hub/about-he/ ; cerca de 2.500 dólares por litro (Edelgas Group, CIM Magazine, 2025-09-25), https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/ ; os valores da imprensa para o contrato da Bluefors (mais de 300 milhões de dólares por no máximo 100.000 litros, mesmo artigo) dão pelo menos cerca de 3.000 dólares por litro; o Programa de Isótopos do DOE não publica preço por litro (página consultada em 2026-12-20), https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 ; em maio de 2025 o DOE aceitou comprar 3 litros da Interlune "at approximately today's commercial market price", sem divulgar o preço (Inside Outer Space, 2026-03-19), https://www.leonarddavid.com/?p=48064 . Litros de gás em temperatura e pressão padrão, cerca de 7.400 a 7.500 por quilograma. Marcado como "estimativa".
- **S18** Tratado do Espaço Exterior (1967), Artigo II. Escritório das Nações Unidas para Assuntos do Espaço Exterior. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outerspacetreaty.html
- **S19** US Commercial Space Launch Competitiveness Act, Public Law 114-90 (2015), Título IV, 51 U.S.C. 51303. https://www.congress.gov/bill/114th-congress/house-bill/2262
- **S19b** Luxemburgo, lei de 20 de julho de 2017 sobre a exploração e o uso de recursos espaciais: https://space-agency.public.lu/en/agency/legal-framework/law_space_resources_english_translation.html . Japão, Lei 83 de 2021, sobre recursos espaciais: quem tem a licença é dono do que extrai conforme o plano aprovado. Emirados Árabes Unidos, Decreto-Lei Federal 46 de 2023, que substituiu a Lei Federal 12 de 2019: atividades espaciais precisam de licença da Agência Espacial dos Emirados Árabes Unidos. https://uaelegislation.gov.ae/en/legislations/2129
- **S20** NASA, Acordos Artemis. https://www.nasa.gov/artemis-accords/ (79 signatários segundo um comunicado da NASA de 2026-12-13).
- **S21** Contratos da Interlune: Programa de Isótopos do DOE, 3 litros até abril de 2029 (2025-05-07); Maybell Quantum, milhares de litros por ano de 2029 a 2035 (2025-05-07); Bluefors, até 10.000 litros por ano de 2028 a 2037 (2025-09-16). https://www.interlune.space/press-release/interlune-announces-maybell-quantum-as-first-commercial-customer-to-buy-helium-3
- **S21b** Black Moon Energy (2026-03-18), anúncio da própria empresa sobre um contrato com o Departamento de Energia dos EUA: https://blackmoon.energy/press-releases/black-moon-energy-signs-contract-with-department-of-energy-for-purchase-of-lunar-helium-3/
- **S22b** Congressional Research Service (2011). The helium-3 shortage: supply, demand, and options for Congress, R41419 (imagem médica do pulmão, detectores de nêutrons). https://www.everycrsreport.com/files/20111006_R41419_7303f1d7c70786db47dd2aa18ba24f7a85e9c23d.html
- **S23b** Acordo da Lua (1979). Escritório das Nações Unidas para Assuntos do Espaço Exterior. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/moon-agreement.html (cerca de 17 partes; EUA, China e Rússia não estão entre elas).
- **S23c** Ünüvar, G. (2026-09-25). Space resources and the anatomy of consensus at COPUOS. Opinio Juris. https://opiniojuris.org/2026/09/25/space-resources-and-the-anatomy-of-consensus-at-copuos/ (minuta de princípios não vinculantes do grupo de trabalho das Nações Unidas, que pretende chegar a um consenso em 2027).
- **S24b** Câmera multiespectral da Interlune no rover FLIP da Astrolab, a bordo do Griffin-1 da Astrobotic (2025-08-05): https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; carga útil da Interlune financiada pela NASA num módulo de pouso comercial em 2028 (2026-05-04): https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. O Griffin-1 não deve ser lançado antes de janeiro de 2027 (NASA e Voyager, fim de 2026, via Wikipédia, consultada em 2026-12-19): https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S25b** Magna Petra e ispace: espectrômetro de massa MSOLO, da NASA, num microrrover da ispace, para medir hélio-3 (2025-10-03), https://ispace-inc.com/wp-content/uploads/2025/10/20251003-MagnaPetra_ispace.pdf ; passou da Missão 3 para a Missão 4 ou posterior, prevista para 2029 (teleconferência de resultados da ispace, 2026-08-12), https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S26b** Academia Chinesa de Ciências (2026-07-24), cobertura na imprensa. Hélio-3 preso em bolhas no solo da Chang'e-5; o estudo é o S13 da metodologia. https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S27b** NASA (2011). NASA's recommendations to space-faring entities: how to protect and preserve the historic and scientific value of U.S. government lunar artifacts. https://www.nasa.gov/pdf/617743main_NASA-USG_LUNAR_HISTORIC_SITES_RevA-508.pdf
- **S27c** União Internacional de Telecomunicações (2026-08). Cosmology from the Moon in a radio-quiet environment. https://www.itu.int/hub/2026/08/cosmology-from-the-moon-in-a-radio-quiet-environment/ (Regulamento de Radiocomunicações, 22.22 a 22.25: a zona protegida da Lua).

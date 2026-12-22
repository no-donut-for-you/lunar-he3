---
id: story
title: "Hélio-3 na Lua: a história em nove passos"
lang: pt-BR
status: draft
updated: 2026-12-20
# view.layer: he3 | tio2 | basemap | illumination. view.zoom: 1 (whole globe) to 2.4 (closest).
# lat/lon are camera targets in degrees, east positive.
chapters:
  - id: sun-to-soil
    title: "Do Sol para o solo"
    claim: "Há bilhões de anos, o Sol leva hélio para a poeira da Lua."
    lead: "O vento solar atinge a Lua desprotegida e fica preso na poeira. Cerca de 1 em cada 2.400 dos seus átomos de hélio é a forma leve e rara, o hélio-3."
    keyLabel: "Hélio-3 para cada átomo de hélio-4, vento solar"
    view: { layer: basemap, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "cerca de 1 em 2.400"
      label: "Átomos de hélio-3 para cada átomo de hélio-4 no vento solar (valores publicados: de 1 em 2.200 a 1 em 2.700)"
      sources: [S3, S50, S1]
    key:
      short: "1 em 2.400"
      kind: measured
      format: "1 em {n}"
      rangeCaption: "Valores publicados, medidos por naves espaciais"
      range: { low: 2200, central: 2400, high: 2700, min: 2000, max: 2800 }
    body: >
      O Sol sopra para o espaço um fluxo tênue de partículas, chamado vento
      solar. O ar e o campo magnético da Terra mantêm esse vento longe do nosso
      chão. A Lua não tem nenhum dos dois, então as partículas batem direto na
      superfície e ficam presas na poeira, um pouco de cada vez, por bilhões de
      anos. A maioria é hidrogênio. Alguns por cento são hélio, e uma parcela
      minúscula desse hélio é a forma leve e rara, o hélio-3.

  - id: why-titanium
    title: "Por que o titânio importa"
    claim: "Um mineral escuro segura melhor o hélio."
    lead: "A ilmenita, rica em titânio, guarda de 10 a 100 vezes mais hélio que outros minerais comuns da Lua. Satélites medem o titânio da órbita, então dá para estimar o hélio-3 onde ninguém pousou."
    keyLabel: "Ilmenita comparada a outros minerais"
    view: { layer: tio2, lat: 8.5, lon: 31.4, zoom: 2 }
    figure:
      value: "de 10 a 100 vezes"
      label: "O quanto o mineral ilmenita retém hélio melhor que os outros minerais comuns da Lua"
      sources: [S25, S2]
    key:
      short: "10 a 100 vezes"
      kind: measured
    map: { site: tranquillitatis, layer: tio2 }
    body: >
      Nem toda poeira lunar guarda hélio do mesmo jeito. Um mineral escuro e
      rico em titânio, chamado ilmenita, retém o gás muito melhor que os
      outros. Por isso os solos formados de lava rica em titânio tendem a ter
      mais hélio-3. Satélites conseguem mapear o titânio da órbita, o que nos
      permite estimar o hélio-3 em lugares que ninguém visitou. Mesmo assim, o
      hélio-3 é raríssimo: cerca de 4 partes por bilhão numa amostra de solo
      típica.

  - id: old-soil
    title: "Solo antigo guarda mais"
    claim: "Quanto mais tempo o solo fica no vento solar, mais ele guarda."
    lead: "O solo antigo junta hélio há mais tempo que a rocha nova das crateras jovens. Pequenos impactos misturam esse hélio nos primeiros metros."
    keyLabel: "Profundidade com quase o mesmo gás, testemunhos da Apollo"
    view: { layer: basemap, lat: 9.6, lon: -20.1, zoom: 2.2 }
    figure:
      value: "de 2 a 3 m"
      label: "Profundidade ao longo da qual os testemunhos de sondagem das Apollo mostram mais ou menos a mesma quantidade de gás do vento solar"
      sources: [S1, S2]
    key:
      short: "2 a 3 m"
      kind: measured
    map: { at: "9.6,-20.1", layer: basemap, label: "cratera Copérnico" }
    body: >
      Quanto mais tempo um trecho de solo passou exposto ao vento solar, mais
      hélio ele acumulou. Os cientistas chamam isso de maturidade. Crateras
      jovens, como a Copérnico aqui, lançam rocha nova, que parece clara porque
      ficou pouco tempo exposta. Pequenos meteoritos não param de revolver a
      camada de cima, o que mistura o hélio pelos primeiros metros.

  - id: best-spots
    title: "Onde estão os melhores pontos"
    claim: "As planícies mais ricas têm cerca de {{med.proc0}} a {{med.tranq0}} partes por bilhão."
    lead: "Duas planícies escuras e ricas em titânio se destacam no lado visível: o Mar da Tranquilidade e o Oceano das Tempestades. São estimativas nossas, e a faixa em cada ponto é mais larga."
    keyLabel: "Mediana nas planícies mais ricas"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "cerca de {{med.proc0}} a {{med.tranq0}} ppb"
      label: "Mediana da nossa estimativa central nas planícies mais ricas em titânio (oeste do Oceano das Tempestades, Mar da Tranquilidade); a faixa em cada ponto é mais larga. O único solo medido no oeste do Oceano das Tempestades, o da Chang'e-5, deu 3,7 ppb num estudo e 11,2 ppb em outro"
      sources: [M1, S1, S5, S23, S32, S49, S46]
    key:
      short: "{{med.proc0}} a {{med.tranq0}} ppb"
      note: "O meio da nossa estimativa nas planícies mais ricas. A faixa em cada ponto é mais larga."
      kind: modelled
      ref: "site:Apollo 11"
      format: "{n} ppb"
      rangeCaption: "No local da Apollo 11: nossa faixa e o solo medido lá"
      measured: "Solo da Apollo 11"
    map: { site: procellarum }
    body: >
      Siga o titânio e duas planícies escuras se destacam no lado visível: o
      Mar da Tranquilidade, onde a Apollo 11 pousou, e o enorme Oceano das
      Tempestades. Nosso mapa lê o hélio-3 só a partir do titânio, com o
      titânio visto pela sonda japonesa Kaguya. Desde o {{model}}, ele é
      testado com a média dos solos medidos em cada local de pouso, que na
      maioria dos locais das Apollo é menor que os valores usados antes. Por
      isso as planícies agora saem mais baixas que nas versões anteriores. O
      único solo do lado oculto medido até agora, o da Chang'e-6, guarda
      hélio na proporção da sua ilmenita, e o mapa o marca dentro da sua
      faixa. O lado oculto tem poucas planícies ricas em titânio: suas terras
      altas ficam em cerca de {{med.far}} ppb. Resta um limite: todos os
      solos usados para testar o mapa vêm de até 27° do equador, então nada o
      testa mais ao norte ou mais ao sul.

  - id: how-much
    title: "Quanto existe"
    claim: "Cerca de {{t.central}} toneladas, muito espalhadas."
    lead: "Esta é a nossa estimativa central de hélio-3 para os 3 metros de cima da Lua. Mesmo nos lugares mais ricos, um quilômetro quadrado escavado a 3 metros guarda só cerca de {{kg.tranq}} a 100 quilos."
    keyLabel: "Hélio-3, Lua inteira abaixo de 70°"
    view: { layer: he3, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "cerca de {{kg.tranq}} a 100 kg por km²"
      label: "Hélio-3 nos 3 m superiores do solo mais rico, com {{med.tranq0}} a 20 ppb (da nossa mediana nas melhores planícies às maiores estimativas publicadas)"
      sources: [M1, S1, S5, S23, S25, E1]
    key:
      kind: modelled
      ref: inventory
      format: "{n} t"
      unit: "t"
      marks: [{ value: 650000, kind: published, label: "Fa & Jin" }, { value: 2470000, kind: published, label: "Slyuta" }]
    map: { site: tranquillitatis }
    body: >
      Nossa estimativa central é de cerca de {{t.central}} toneladas de hélio-3
      nos 3 metros superiores da Lua abaixo de 70° de latitude, numa faixa de
      cerca de {{t.low}} a {{t.high}} toneladas. Com outras formas justas de
      ajustar os mesmos solos, a estimativa central vai de {{t.rangeLo}} a
      {{t.rangeHi}} toneladas. Cerca de {{highland}}% disso fica em solo
      pobre em titânio, sobretudo nas terras altas, onde a estimativa depende
      de um ajuste com solos de só {{fitSites}} locais das Apollo. As estimativas
      publicadas para a Lua inteira vão de cerca de
      650 mil a cerca de 2,5 milhões de toneladas. A diferença é grande
      principalmente porque os estudos supõem profundidades e densidades de
      solo diferentes, e quantidades diferentes de hélio nas terras altas. De
      todo modo, ele está muito espalhado. Mesmo nos melhores lugares, um
      quilômetro quadrado de terreno, escavado a 3 metros de profundidade,
      guarda só uns {{kg.tranq}} a 100 quilos de hélio-3.

  - id: getting-it-out
    title: "Como seria a extração"
    claim: "Cerca de {{dig.tranq}} toneladas de solo para um grama."
    lead: "Seria preciso recolher solo solto, aquecer a cerca de 700 °C e capturar o gás que sai. O difícil é a escala: muito solo para um rendimento mínimo."
    keyLabel: "Solo a escavar para 1 grama de hélio-3"
    view: { layer: he3, lat: 8.5, lon: 31.4, zoom: 2.4 }
    figure:
      value: "cerca de {{dig.tranq}} toneladas"
      label: "Solo a escavar para 1 grama de hélio-3 com {{med.tranq0}} ppb, nossa mediana nas melhores planícies, com recuperação realista (cerca de 72 toneladas com 20 ppb)"
      sources: [M1, S22, S34, E1]
    key:
      short: "{{dig.tranq}} t de solo"
      kind: modelled
    map: { site: tranquillitatis }
    body: >
      O hélio-3 não fica em bolsões que se possam perfurar. Seria preciso
      recolher o solo solto, peneirar a poeira mais fina e aquecê-la a cerca
      de 700 °C. Isso libera de 80 a 90% do hélio-3 preso. Depois é preciso
      separá-lo de quantidades muito maiores de hidrogênio e de hélio comum. A
      parte difícil é a escala: as máquinas teriam de escavar e aquecer
      quantidades enormes de solo para um rendimento muito pequeno.

  - id: who-wants-it
    title: "Quem quer e por quê"
    claim: "Compradores já assinaram, e ninguém coletou nada ainda."
    lead: "Hoje a demanda vem de refrigeradores superfrios para computadores quânticos e laboratórios, não de usinas. Na Terra, só alguns milhares de litros ficam disponíveis por ano."
    keyLabel: "Compra acordada, Bluefors com a Interlune"
    view: { layer: basemap, lat: 15, lon: -20, zoom: 1.2 }
    figure:
      value: "até 10.000 litros por ano"
      label: "Hélio-3 que a fabricante de sistemas de resfriamento Bluefors aceitou comprar da Interlune, de 2028 a 2037 (cerca de 1,35 kg)"
      sources: [S10, S9, S48]
    key:
      short: "até 10.000 L por ano"
      kind: claimed
    map: { site: procellarum }
    body: >
      Hoje a demanda não vem de usinas de energia. Vem de refrigeradores ultrafrios usados em computadores quânticos e laboratórios de física, e de detectores de radiação. Na Terra, o hélio-3 vem principalmente do lento decaimento do trítio, e só alguns milhares de litros ficam disponíveis por ano. Por isso alguns compradores já assinaram contratos de hélio-3 da Lua, antes que alguém tenha coletado qualquer quantidade. A vendedora diz que as primeiras entregas podem ser de hélio-3 separado do hélio na Terra.

  - id: fusion-power
    title: "Ele poderia abastecer a Terra?"
    claim: "Um possível combustível para um reator que ninguém construiu."
    lead: "A fusão com hélio-3 deixaria pouco lixo radioativo, mas nenhum reator gerou energia com ela até hoje. Um décimo da eletricidade do mundo exigiria escavar centenas de quilômetros quadrados por ano."
    keyLabel: "Solo rico a escavar por ano para 10% da eletricidade mundial"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "cerca de 500 km² por ano"
      label: "Solo rico a escavar, a 3 m de profundidade, para gerar 10% da eletricidade mundial prevista para 2040"
      sources: [S1, E1]
    key:
      short: "500 km² por ano"
      kind: modelled
    map: { site: procellarum }
    body: >
      Em teoria, o hélio-3 poderia alimentar um tipo de fusão que gera pouco
      lixo radioativo. Um grama poderia liberar tanto calor quanto a queima de
      cerca de 24 toneladas de carvão. Mas nenhum reator produziu energia com
      ele até hoje, e esse combustível precisa estar cerca de três vezes mais
      quente que nos principais experimentos de fusão atuais. Fornecer um
      décimo da eletricidade do mundo exigiria escavar centenas de quilômetros
      quadrados por ano.

  - id: unknowns
    title: "O que ainda não sabemos"
    claim: "O mapa se apoia em solo de só {{fitN}} lugares."
    lead: "Tirando cada lugar do ajuste, um de cada vez, a faixa acertou todos os {{cov.calN}}, mas nove locais não provam com que frequência ela acerta. Os polos e os pontos mais ricos nunca foram amostrados."
    keyLabel: "Locais de pouso usados para ajustar o mapa"
    view: { layer: illumination, lat: -89.9, lon: 0, zoom: 2 }
    figure:
      value: "9 locais"
      label: "Locais de pouso com hélio-3 medido, usados para ajustar nosso mapa, todos no lado visível"
      sources: [M1, S23, S32, S46, S49]
    key:
      short: "9 locais"
      kind: measured
      ref: "site:Chang'e-5"
      format: "{n} ppb"
      rangeCaption: "Na Chang'e-5, um local que não foi usado para ajustar o mapa: nossa faixa e dois solos medidos"
      measured: "Li 2023"
      marks: [{ value: 11.2, kind: measured, label: "Zhang 2024" }]
    map: { site: shackleton, layer: illumination }
    body: >
      Nosso mapa é uma estimativa testada com solo de apenas {{fitN}}
      lugares. Deixando cada um fora do ajuste por vez, o mapa erra nesses
      lugares em cerca de {{looB1}} ppb, e a faixa incluiu todos os
      {{cov.calN}}. Isso parece melhor do que é: os mapas de titânio foram
      treinados com os mesmos solos, e nove lugares não mostram com que
      frequência a faixa acerta. Na Chang'e-6, um solo que deixamos de fora,
      o mapa erra em {{e.ce6}} ppb. Na
      Chang'e-5 dois estudos discordam (3,7 e 11,2 ppb), então ainda não a
      avaliamos. Os pontos mais ricos do mapa nunca tiveram amostras
      coletadas. Parte do hélio pode ter escapado das amostras no caminho para
      a Terra, então os valores reais podem ser maiores. Ninguém sabe quanto
      hélio os polos, muito frios, retêm, por isso o mapa não mostra nada
      acima de 70° de latitude. E ninguém mostrou ainda que minerar o hélio-3
      pode dar lucro.
---

# Fontes

A lista `sources` de cada capítulo cobre o número em destaque e todos os números do texto.

- **M1** Modelo Helunar {{model}}. Veja "Como o mapa é feito" para a fórmula, os dados de entrada, a calibração em {{fitSoils}} solos de {{fitSites}} locais das Apollo, os testes em {{fitN}} locais de pouso e a faixa. Medianas: Mar da Tranquilidade {{med.tranq}} ppb, oeste do Oceano das Tempestades {{med.proc}} ppb, terras altas do lado oculto {{med.far}} ppb; total nos 3 m superiores da Lua abaixo de 70° de latitude, com 1.660 kg/m³, de cerca de {{t.central}} t na central ({{t.rangeLo}} a {{t.rangeHi}} t entre as relações justas), {{t.low}} t na baixa e {{t.high}} t na alta; cerca de {{highland}}% do total central em células de baixo titânio (sobretudo terras altas). O total baixo se apoia num piso de {{floor}} ppb, a menor média por estação medida ({{floorShare}}% do total baixo; {{t.lowNoFloor}} t sem ele). Testes deixando um local de fora, com médias de solo bruto: {{cov.cal}} de {{cov.calN}} locais de pouso dentro da faixa, e a Chang'e-6 dentro; erro de {{looB}} ppb; a Chang'e-5 não avaliada enquanto seus dois valores publicados discordam.
- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 a 167. https://doi.org/10.1177/0309133314567585. Usado para: perfil constante de 2 a 3 m nos testemunhos de sondagem; cerca de 0,10 g/m² nos mares mais ricos (2 × 10⁸ kg em 2 milhões de km² a 3 m); 500 km² por ano para 10% da eletricidade mundial projetada para 2040 (40.000 TWh) com 50% de eficiência; razão He/H do vento solar de cerca de 0,04; possível perda nas amostras de até 40%.
- **S2** Fegley, B. e Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. Em *Resources of Near-Earth Space*, University of Arizona Press. Citado via S1. Média de 4,2 ± 3,4 ppb em solos das Apollo e Luna (Ding et al. 2023 dão uma média de 3,59 ppb nas Apollo).
- **S3** Coplan, Ogilvie, Bochsler e Geiss. The relative abundance of ³He⁺⁺ in the solar wind. Dados da sonda ISEE-3, de 1978 a 1981: razão ³He/⁴He do vento solar de cerca de 4,3 × 10⁻⁴, de acordo com as medições das folhas das Apollo. Relatório técnico da NASA: https://ntrs.nasa.gov/citations/19840005043. Os dados da Ulysses dão cerca de 3,75 × 10⁻⁴; o solo da Chang'e-5 dá 4,02 × 10⁻⁴ (S32 na metodologia).
- **S5** Fa, W. e Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 a 23. https://doi.org/10.1016/j.icarus.2007.03.014. Mais de 20 ppb no Mar da Tranquilidade e no Oceano das Tempestades; total global de cerca de 6,5 × 10⁸ kg.
- **S9** Programa de Isótopos do Departamento de Energia dos EUA. Supply and demand of helium-3. https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 ("milhares de litros" disponibilizados por ano, do decaimento do trítio).
- **S10** Comunicado de imprensa da Bluefors (2025-09-16). Bluefors to source helium-3 from the Moon with Interlune. https://bluefors.com/news/bluefors-to-source-helium-3-from-the-moon-with-interlune-to-power-next-phase-of-quantum-industry-growth/. 10.000 litros são cerca de 1,35 kg, a 7.430 litros por kg.
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. NASA KSC, AIAA ASCEND 2021. https://ntrs.nasa.gov/citations/20210022801. 1 g de ³He a partir de 75 t mineradas com 20 ppb (Wisconsin Mark III); liberação conforme a temperatura.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf. De 80 a 90% do ³He liberado a 700 °C (Gibson 1971).
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 a 7432. https://doi.org/10.1016/j.gca.2009.09.013. Razão ³He/⁴He do vento solar de (4,64 ± 0,09) × 10⁻⁴, cerca de 1 em 2.200.
- **S23** Slyuta, E. N., Abdrakhimov, A. M. e Galimov, E. M. (2007). LPSC XXXVIII, resumo 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf. Valores de hélio-3 por local para Apollo 11, 12, 14, 15, 16, 17 e Luna 16, 20, 24; total global de cerca de 2,47 milhões de t.
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. Solo da Chang'e-5: 3,74 ppb de ³He, onde o mapa marca {{s.ce5.c}} ppb.
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. Um segundo solo da Chang'e-5, medido do mesmo jeito numa porção diferente coletada com a pá: 11,2 ppb de ³He.
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). *Nature Geoscience* 19, 887 a 892. https://doi.org/10.1038/s41561-026-02042-w. Solo da Chang'e-6: 4,42 ppb de ³He a partir do ⁴He e do ³He/⁴He publicados ({{s.ce6.m}} ppb na avaliação), onde o mapa marca {{s.ce6.c}} ppb ({{s.ce6.lo}} a {{s.ce6.hi}}); o hélio dali acompanha a ilmenita, não um vento solar a mais no lado oculto.
- **S48** GeekWire (2026). Interlune helium-3 Cold Capture. https://www.geekwire.com/2026/interlune-helium-3-cold-capture-moon/. Reportagem: as primeiras remessas de hélio-3 da Interlune devem vir de hélio da Terra.
- **S25** Ding, C. et al. (2023). *IEEE JSTARS* 16, 2764 a 2776. https://doi.org/10.1109/JSTARS.2023.3253499. A ilmenita retém de 10 a 100 vezes mais hélio que piroxênio, olivina ou plagioclásio; de 0,083 a 0,114 g/m² no local da Chang'e-3.
- **E1** Nossa conta, a partir da revisão de engenharia: solo a escavar = 1 g ÷ (C × 10⁻⁹ × 0,69), em que 0,69 é a recuperação total (90% do hélio fica com a poeira fina, 85% é liberado a 700 °C, 90% é capturado). Isso dá cerca de {{dig.tranq}} t com {{med.tranq0}} ppb e 72 t com 20 ppb, coerente com S22. Hélio-3 por km² até 3 m = C × 10⁻⁹ × 1.660 kg/m³ × 3 m × 10⁶ m², cerca de 5 kg por ppb: cerca de {{kg.tranq}} kg com {{med.tranq}} ppb, 100 kg com 20 ppb. Um grama de ³He libera cerca de 163 MWh de calor na fusão D-³He (18,35 MeV por reação); o carvão, com cerca de 24 MJ/kg, dá o mesmo calor com cerca de 24 t. "Cerca de três vezes mais quente": a fusão D-T funciona melhor perto de 20 keV, a D-³He perto de 60 keV (NASA, https://ntrs.nasa.gov/api/citations/19930004797/downloads/19930004797.pdf).

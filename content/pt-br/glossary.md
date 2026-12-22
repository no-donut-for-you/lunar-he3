---
id: glossary
title: "Glossário"
lang: pt-BR
status: draft
updated: 2026-12-22
# Each term: `plain` is shown by default; `science` is the optional "for scientists" line.
# Source ids refer to the source lists in story.md, methodology.md and faq.md.
terms:
  - term: "Hélio-3 (He-3, ³He)"
    plain: "Uma forma leve e rara de hélio, com um nêutron em vez de dois."
    science: "Isótopo estável com 2 prótons e 1 nêutron, massa molar de 3,016 g/mol; cerca de 7.430 litros de gás nas condições padrão por quilograma."

  - term: "Hélio-4 (⁴He)"
    plain: "O hélio comum dos balões de festa, de longe o tipo mais abundante."
    science: "No vento solar, a razão ³He/⁴He fica entre cerca de 3,75 e 4,64 × 10⁻⁴ em número de átomos, conforme a medição; a Genesis dá 4,64 × 10⁻⁴ (S3, S50)."

  - term: "Isótopo"
    plain: "Uma das versões de um mesmo elemento que diferem apenas no peso."
    science: "Nuclídeos com o mesmo número de prótons Z e números de nêutrons N diferentes."

  - term: "Vento solar"
    plain: "Um fluxo contínuo de partículas com carga elétrica que o Sol sopra para o espaço."
    science: "Principalmente prótons, com He/H de cerca de 0,04 em número; o ³He é cerca de 0,002% dos núcleos do vento solar (S1, S22)."

  - term: "Implantação"
    plain: "O modo como as partículas do vento solar ficam enterradas na camada externa de grãos minúsculos de poeira."
    science: "Os íons do vento solar param nos 14 a 32 nm mais externos dos grãos, por isso os grãos finos, com mais superfície por grama, carregam a maior parte do gás (S22)."

  - term: "Regolito"
    plain: "A camada solta de poeira e rocha quebrada que cobre a Lua."
    science: "Cerca de 4 a 8 m de espessura nos mares (4,4 a 8,1 m) e cerca de 10 m nas terras altas (S23); um mapa de 2026 baseado em crateras dá cerca de 4 m e 6 m (S39). Tamanho médio de grão de cerca de 60 µm (S1)."

  - term: "Mar lunar (latim: mare, plural maria)"
    plain: "Uma planície escura e plana da Lua, feita de lava antiga e resfriada."
    science: "Planícies de lava basáltica que cobrem cerca de 16% da superfície lunar, a maior parte no lado visível (S12)."

  - term: "Terras altas"
    plain: "As partes claras, mais antigas e cheias de crateras da Lua."
    science: "Crosta rica em feldspato (anortosítica), pobre em TiO₂; os solos das terras altas da Apollo 16 têm em média cerca de {{s.a16.m}} ppb de ³He."

  - term: "Ilmenita"
    plain: "Um mineral escuro de ferro, titânio e oxigênio que retém bem o hélio."
    science: "FeTiO₃. Um estudo publicado diz que ela retém de 10 a 100 vezes mais He implantado que piroxênio, olivina ou plagioclásio (S25); não encontramos nenhum teste de laboratório por trás desse número. A ordem de retenção é confirmada no solo da Chang'e-5 (S32), e a equipe que mediu o solo da Chang'e-6 relata que a ilmenita tem um papel crucial na quantidade de hélio que ele guarda (S46)."

  - term: "Dióxido de titânio (TiO₂)"
    plain: "A quantidade de titânio no solo, usada no nosso mapa como pista de onde está a ilmenita."
    science: "Porcentagem em massa. O modelo de hélio-3 usa a média de dois mapas do Multiband Imager da Kaguya (Yang et al. 2023; Zhang et al. 2023), ambos treinados com solos trazidos à Terra; a camada de titânio no mapa é a do LROC WAC (Sato et al. 2017). Um indicador indireto da ilmenita, não uma medição direta dela."

  - term: "Maturidade"
    plain: "Quanto tempo um trecho de solo passou exposto ao Sol na superfície."
    science: "Medida da órbita pelo índice de maturidade óptica (OMAT; quanto menor, mais maduro). Mostrada como contexto; o {{model}} não a usa."

  - term: "Revolvimento por impactos"
    plain: "A mistura lenta da camada de cima da Lua por choques de pequenos meteoritos."
    science: "Revolvimento por impactos (em inglês, gardening) que mantém os gases implantados em níveis mais ou menos constantes nos 2 a 3 m superiores (S1, S2)."

  - term: "Cauda magnética"
    plain: "A longa cauda do campo magnético da Terra, que protege a Lua do vento solar por alguns dias a cada mês."
    science: "A Lua fica dentro dela por cerca de 4,5 dias de cada órbita de 29,5 dias, em torno da Lua cheia, e ainda cruza a lâmina de plasma durante parte desse tempo (Hapgood 2007, S44). A primeira versão do LHA-1 dava ao centro do lado visível 0,65 da fluência do lado oculto; as amostras não conseguiam confirmar isso, e o solo da Chang'e-6 depõe contra a fluência a mais no lado oculto (S46), por isso o {{model}} não tem termo de fluência."

  - term: "Fluência"
    plain: "O número total de partículas que atingiram uma superfície ao longo do tempo."
    science: "Fluxo integrado no tempo. A primeira versão do LHA-1 usava uma fluência normalizada que cai com cos(latitude) e é menor no lado visível; desde o LHA-1.2 o modelo não tem termo de fluência."

  - term: "ppb (partes por bilhão)"
    plain: "Um jeito de contar algo muito raro: 1 ppb significa 1 grama a cada 1.000 toneladas."
    science: "Neste atlas, sempre em massa (ng/g), nunca em volume nem em número de átomos."

  - term: "Inventário"
    plain: "Nossa estimativa do total de hélio-3 guardado no solo de uma área."
    science: "Concentração × densidade aparente × profundidade × área. O atlas usa 1.660 kg/m³ e 3 m, então 1 ppb equivale a cerca de 5 mg por m² (S1, S33). {{model}}, 3 m superiores, Lua abaixo de {{maxLat}}°: cerca de {{t.low}} t na baixa, {{t.central}} t na central e {{t.high}} t na alta; de {{t.rangeLo}} a {{t.rangeHi}} t para a central entre as relações defensáveis; cerca de {{highland}}% do total central em células de baixo titânio (sobretudo terras altas); nenhuma estimativa acima de {{maxLat}}°."

  - term: "Densidade aparente"
    plain: "Quanto pesa um certo volume de solo solto, contando os espaços de ar."
    science: "1.660 kg/m³ é a média de 0 a 60 cm do regolito lunar (Carrier et al. 1991); a densidade aumenta com a profundidade (S33)."

  - term: "LHA-1"
    plain: "O nome do nosso modelo de hélio-3, para você sempre saber qual versão gerou um mapa."
    science: "Versão {{model}}: C = {{fx.c0}} + {{fx.c1}}·TiO₂, ajustada entre locais em {{fitSoils}} solos brutos de {{fitSites}} locais das Apollo, com titânio da Kaguya; erro de {{looB}} ppb deixando um local de fora, nos {{fitN}} locais de pouso, avaliado com médias de solo bruto. O ajuste dentro dos locais ({{fx.r0}} + {{fx.r1}}·TiO₂) é a alternativa declarada (metodologia)."

  - term: "Faixa"
    plain: "Os valores baixo e alto entre os quais achamos que o número real provavelmente está."
    science: "Por célula: o valor central mais e menos 1,645 vez s, onde s combina a dispersão das médias dos locais, a incerteza da reta ajustada, a incerteza do titânio e a distância até a relação alternativa; o limite inferior é de pelo menos {{floor}} ppb, a menor média por estação medida. Construída como uma faixa de 90%; nove locais de teste não conseguem confirmar que ela acerta 90% das vezes."

  - term: "Região permanentemente sombreada (PSR)"
    plain: "Um ponto perto dos polos, em geral o fundo de uma cratera, onde a luz do Sol nunca chega."
    science: "Cerca de 31.000 km² no total (McGovern et al. 2013, via S1), com temperaturas medidas abaixo de 40 K."

  - term: "Armadilha fria"
    plain: "Um lugar tão frio que os gases que chegam ali podem congelar e ficar."
    science: "Não se sabe se o regolito polar frio retém melhor o hélio, que é muito volátil (S1); o atlas não dá nenhuma estimativa de hélio-3 acima de {{maxLat}}° de latitude."

  - term: "Sensoriamento remoto"
    plain: "Medir a Lua a partir da órbita, com câmeras e outros instrumentos, sem tocar nela."
    science: "Aqui, principalmente refletância multiespectral (TiO₂, FeO, maturidade) e altimetria a laser (altitude, declive, luz solar)."

  - term: "Retorno de amostras"
    plain: "Uma missão que traz solo lunar de verdade para a Terra, para que laboratórios possam medi-lo."
    science: "Apollo 11 a 17, Luna 16, 20 e 24, Chang'e-5 (2020) e Chang'e-6 (2024, lado oculto). O LHA-1 é ajustado com solos dos 6 locais Apollo e testado nos 9 locais das Apollo e Luna; a Chang'e-5 e a Chang'e-6 ficam de fora, como verificação."

  - term: "Voláteis"
    plain: "Substâncias que viram gás com facilidade quando aquecidas, como hidrogênio, hélio e água."
    science: "Os voláteis do vento solar no regolito incluem H, He, C e N; a maioria se desprende entre 300 e 900 °C (S1)."

  - term: "Extração"
    plain: "Tirar do solo o gás preso, em geral aquecendo-o."
    science: "Cerca de 50% do ³He é liberado até 500 °C, de 80 a 90% a 700 °C e cerca de 95% até 800 °C (S22, S34). A liberação por moagem ou agitação está em estudo, mas não foi comprovada em solo lunar real."

  - term: "Beneficiamento"
    plain: "Peneirar o solo para aquecer só a poeira fina, onde está a maior parte do hélio."
    science: "Reter os grãos menores que 50 µm mantém cerca de 45% da massa e cerca de 90% do He (S22, S34)."

  - term: "Pontuação de prospecção"
    plain: "Uma nota de 0 a 100 sobre o quanto um lugar parece bom para mineração, com regras que você pode mudar."
    science: "Média ponderada de fatores em rampa (teor, profundidade, terreno, amostra medida por perto, contato com a Terra, luz solar) depois dos filtros de terreno trabalhável, rochas e profundidade; sem pontuação onde o ³He não é estimado, como acima de {{maxLat}}° (metodologia, seção 9). Não validada, e não é uma estimativa de recurso."

  - term: "Refrigerador de diluição"
    plain: "Uma máquina que resfria coisas a uma fração minúscula de grau acima do zero absoluto, usando hélio-3."
    science: "Usa uma mistura de ³He/⁴He para chegar a temperaturas de milikelvin. Cada um contém cerca de 5 a 40 litros de ³He, que circula de novo e não se gasta (S14)."

  - term: "Fusão D-He3"
    plain: "Um tipo de fusão que une deutério (hidrogênio pesado) com hélio-3 e gera menos lixo radioativo."
    science: "D + ³He → ⁴He + p + 18,35 MeV, cerca de 163 MWh de calor por grama de ³He. Funciona melhor perto de 60 keV, cerca de 3 a 5 vezes mais quente que a D-T, e as reações paralelas D-D ainda geram alguns nêutrons (S1, S62, E1)."

  - term: "Trítio"
    plain: "Uma forma radioativa de hidrogênio que vira hélio-3 aos poucos; é a principal fonte de hélio-3 na Terra."
    science: "Meia-vida de 12,3 anos. O ³He dos EUA é recuperado do trítio armazenado no Savannah River Site e vendido pelo Programa de Isótopos do DOE (S9)."
---

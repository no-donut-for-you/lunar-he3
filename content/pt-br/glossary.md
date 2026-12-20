---
id: glossary
title: "Glossário"
lang: pt-BR
status: draft
updated: 2026-12-19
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
    science: "Crosta rica em feldspato (anortosítica), pobre em TiO₂; o solo das terras altas da Apollo 16 tem cerca de 1,4 ppb de ³He (S23)."

  - term: "Ilmenita"
    plain: "Um mineral escuro de ferro, titânio e oxigênio que retém bem o hélio."
    science: "FeTiO₃. Retém o He implantado de 10 a 100 vezes melhor que piroxênio, olivina ou plagioclásio (S25); a ordem de retenção é confirmada no solo da Chang'e-5 (S32), e o hélio da Chang'e-6 acompanha seu teor de ilmenita (S46)."

  - term: "Dióxido de titânio (TiO₂)"
    plain: "A quantidade de titânio no solo, usada no nosso mapa como pista de onde está a ilmenita."
    science: "Porcentagem em massa, numa mistura do mapa LROC WAC (Sato et al. 2017) com 2,5% em massa ou mais e da Lunar Prospector (Prettyman et al. 2006) com 1,5% em massa ou menos, onde o WAC está perto ou abaixo do seu limite de detecção de 2% em massa, combinados entre esses valores (S26, S28). Um indicador indireto da ilmenita, não uma medição direta dela."

  - term: "Maturidade"
    plain: "Quanto tempo um trecho de solo passou exposto ao Sol na superfície."
    science: "Medida da órbita pelo índice de maturidade óptica (OMAT; quanto menor, mais maduro). Mostrada como contexto; o {{model}} não a usa."

  - term: "Revolvimento por impactos"
    plain: "A mistura lenta da camada de cima da Lua por choques de pequenos meteoritos."
    science: "Revolvimento por impactos (em inglês, gardening) que mantém os gases implantados em níveis mais ou menos constantes nos 2 a 3 m superiores (S1, S2)."

  - term: "Cauda magnética"
    plain: "A longa cauda do campo magnético da Terra, que protege a Lua do vento solar por alguns dias a cada mês."
    science: "A Lua fica dentro dela por cerca de 4,5 dias de cada órbita de 29,5 dias, em torno da Lua cheia, e ainda cruza a lâmina de plasma durante parte desse tempo (Hapgood 2007, S44). Na versão alternativa A, o centro do lado visível recebe 0,65 da fluência do lado oculto; as amostras não conseguem confirmar isso, e o solo da Chang'e-6 depõe contra a fluência a mais no lado oculto (S46), por isso o mapa central do {{model}} não a usa."

  - term: "Fluência"
    plain: "O número total de partículas que atingiram uma superfície ao longo do tempo."
    science: "Fluxo integrado no tempo. A versão A do LHA-1 usa uma fluência normalizada que cai com cos(latitude) e é menor no lado visível (metodologia, passo 2); a versão central B não a usa."

  - term: "ppb (partes por bilhão)"
    plain: "Um jeito de contar algo muito raro: 1 ppb significa 1 grama a cada 1.000 toneladas."
    science: "Neste atlas, sempre em massa (ng/g), nunca em volume nem em número de átomos."

  - term: "Inventário"
    plain: "Nossa estimativa do total de hélio-3 guardado no solo de uma área."
    science: "Concentração × densidade aparente × profundidade × área. O atlas usa 1.660 kg/m³ e 3 m, então 1 ppb equivale a cerca de 5 mg por m² (S1, S33). {{model}}, 3 m superiores, Lua abaixo de 70°: cerca de {{t.low}} t na baixa, {{t.central}} t na central e {{t.high}} t na alta; cerca de {{highland}}% do total central em células de baixo titânio (sobretudo terras altas), dependente do intercepto de um ajuste em {{fitN}} locais (de {{t.icptLow}} a {{t.icptHigh}} t dentro da sua faixa); nenhuma estimativa acima de 70°."

  - term: "Densidade aparente"
    plain: "Quanto pesa um certo volume de solo solto, contando os espaços de ar."
    science: "1.660 kg/m³ é a média de 0 a 60 cm do regolito lunar (Carrier et al. 1991); a densidade aumenta com a profundidade (S33)."

  - term: "LHA-1"
    plain: "O nome do nosso modelo de hélio-3, para você sempre saber qual versão gerou um mapa."
    science: "Versão {{model}}: C = {{fx.B0}} + {{fx.B1}}·TiO₂, ajustado em {{fitN}} locais das Apollo e Luna com o titânio do próprio mapa; R² de {{r2B}}, RMSE de {{rmseB}} ppb, erro leave-one-out de {{looB}} ppb. A versão com fluência do {{prevModel}} é mantida como alternativa A (metodologia)."

  - term: "Faixa"
    plain: "Os valores baixo e alto entre os quais achamos que o número real provavelmente está."
    science: "Por célula: o mínimo e o máximo de três versões do modelo (B, só titânio; A, com fluência; Ding et al. 2023), ampliados em {{w}} ppb (o maior erro leave-one-out entre A e B nos locais com amostras), mais até 1 ppb onde o titânio vem da Lunar Prospector, com limite inferior de pelo menos {{floor}} ppb, uma suposição. Uma dispersão entre modelos, não um intervalo de confiança formal."

  - term: "Região permanentemente sombreada (PSR)"
    plain: "Um ponto perto dos polos, em geral o fundo de uma cratera, onde a luz do Sol nunca chega."
    science: "Cerca de 31.000 km² no total (McGovern et al. 2013, via S1), com temperaturas medidas abaixo de 40 K."

  - term: "Armadilha fria"
    plain: "Um lugar tão frio que os gases que chegam ali podem congelar e ficar."
    science: "Não se sabe se o hélio, muito volátil, é mais retido no regolito polar frio (S1); o atlas não dá nenhuma estimativa de hélio-3 acima de 70° de latitude."

  - term: "Sensoriamento remoto"
    plain: "Medir a Lua da órbita com câmeras e outros instrumentos, sem tocar nela."
    science: "Aqui, principalmente refletância multiespectral (TiO₂, FeO, maturidade), altimetria a laser (altitude, declive, luz solar) e espectroscopia de raios gama (titânio nas terras altas e nos polos)."

  - term: "Retorno de amostras"
    plain: "Uma missão que traz solo lunar de verdade para a Terra, para que laboratórios possam medi-lo."
    science: "Apollo 11 a 17, Luna 16, 20 e 24, Chang'e-5 (2020) e Chang'e-6 (2024, lado oculto). O LHA-1 é calibrado nos 9 locais das Apollo e Luna; a Chang'e-5 e a Chang'e-6 ficam de fora, como verificação."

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
    science: "Média ponderada de fatores em rampa (teor, profundidade, terreno, amostra medida por perto, contato com a Terra, luz solar) depois dos filtros de terreno trabalhável, rochas e profundidade; sem pontuação onde o ³He não é estimado, acima de 70° (metodologia, seção 9). Não validada, e não é uma estimativa de recurso."

  - term: "Refrigerador de diluição"
    plain: "Uma máquina que resfria coisas a uma fração minúscula de grau acima do zero absoluto, usando hélio-3."
    science: "Usa uma mistura de ³He/⁴He para chegar a temperaturas de milikelvin. Cada um contém cerca de 5 a 40 litros de ³He, que circula de novo e não se gasta (S14)."

  - term: "Fusão D-He3"
    plain: "Um tipo de fusão que une deutério (hidrogênio pesado) com hélio-3 e gera menos lixo radioativo."
    science: "D + ³He → ⁴He + p + 18,35 MeV, cerca de 163 MWh de calor por grama de ³He. Funciona melhor perto de 60 keV, cerca de 3 vezes mais quente que a D-T, e as reações paralelas D-D ainda geram alguns nêutrons (S1, E1)."

  - term: "Trítio"
    plain: "Uma forma radioativa de hidrogênio que vira hélio-3 aos poucos; é a principal fonte de hélio-3 na Terra."
    science: "Meia-vida de 12,3 anos. O ³He dos EUA é recuperado do trítio armazenado no Savannah River Site e vendido pelo Programa de Isótopos do DOE (S9)."
---

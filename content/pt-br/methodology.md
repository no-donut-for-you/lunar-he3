---
id: methodology
title: "Como o mapa é feito"
lang: pt-BR
status: draft
updated: 2026-12-20
model: "LHA-1.1"
---

# Como o mapa é feito

## A versão curta

Ninguém mediu o hélio-3 na Lua inteira. Valores de laboratório de 9 locais de pouso das missões Apollo e Luna servem para ajustar o mapa, todos no lado voltado para a Terra. Os solos da Chang'e-5 e da Chang'e-6 também foram medidos, mas seus valores ainda não entram no nosso ajuste. Em todo o resto, estimamos.

Nosso modelo, o LHA-1.1, usa duas pistas. A primeira é o titânio, mapeado da órbita: solos ricos em ilmenita, o mineral de titânio, são os que melhor retêm o hélio. A segunda é quanto vento solar um lugar recebe. No nosso modelo, o centro do lado visível recebe cerca de 65% do que o lado oculto recebe, porque a cauda magnética da Terra o encobre por alguns dias a cada mês. As amostras não conseguem confirmar isso, e o único solo do lado oculto medido até agora (Chang'e-6) sugere que o hélio acompanha a ilmenita, e não o vento solar a mais.

Num local que não foi usado no ajuste, espere um erro de cerca de 3,3 ppb. Na Chang'e-6, cujo solo foi medido mas ficou fora do ajuste, o mapa mostra cerca de 2,2 vezes o valor medido. Na Chang'e-5, duas medições publicadas discordam (3,7 e 11,2 ppb), e os 8,3 ppb do mapa ficam entre elas. A faixa mostrada é construída a partir dos 9 locais de calibração. O teste justo: 7 de 9 locais de pouso dentro da faixa (leave-one-out), 1 de 3 valores independentes. Acima de 70° de latitude, não afirmamos nada.

## Descrição técnica

### 1. O que é mapeado

| Grandeza | Símbolo | Unidade |
|---|---|---|
| Concentração de ³He no regolito superior misturado | C | ppb em massa (ng/g) |
| Extremos inferior e superior da faixa | C_low, C_high | ppb em massa |
| Código de qualidade (qual fonte de titânio, com ou sem respaldo de dados) | Q | 0, 1, 2 |
| ³He por unidade de área até 3 m de profundidade | I | g/m² (1 g/m² = 1 t/km²) |
| Inventário de uma região | M = Σ I · A_cell | toneladas |

### 2. Modelo LHA-1.1

O LHA-1 segue a estrutura de Fa e Jin (2007) [S5] e Johnson et al. (1999) [S7]: o ³He cresce linearmente com o TiO₂ e é proporcional à fluência de vento solar que o lugar recebe. Os coeficientes originais de Fa e Jin não estão disponíveis abertamente, por isso o LHA-1 ajusta seus próprios coeficientes com valores por local abertos e publicados [S23]. A versão 1.1 faz o ajuste com o TiO₂ que o próprio mapa lê em cada local de amostra, de modo que as estatísticas abaixo descrevem o mapa tal como publicado.

**Passo 1. Titânio, T (% em massa).** Uma mistura do TiO₂ do LROC WAC [S26], com média para 16 pixels por grau, e do TiO₂ do espectrômetro de raios gama da Lunar Prospector (Prettyman et al. 2006) [S28]. Abaixo de 2% em massa, o produto WAC só informa um valor de preenchimento (seus produtores afirmam que as variações abaixo desse limite de detecção não correspondem à abundância real), então a mistura usa só o WAC com 2,5% em massa ou mais, só a Lunar Prospector com 1,5% em massa ou menos e uma combinação linear entre esses valores, com o peso da mistura levemente suavizado para não deixar emenda visível. De 68° a 70° de latitude ela passa gradualmente para a Lunar Prospector, usada sozinha acima de 70°. Piso de 0,3% em massa. Cada célula guarda um código de qualidade: 0 = principalmente WAC, 1 = principalmente Lunar Prospector (WAC perto ou abaixo do limite de detecção), 2 = acima de 70° de latitude.

**Passo 2. Fluência normalizada do vento solar, Fn (de 0 a 1).** Sejam λ a latitude e p a distância angular em longitude a partir do meridiano subterrestre (de 0 a π, em radianos). Seguindo Fa e Jin (2007), na forma escrita por Shukla et al. (2020, eq. 4) [S5, S24], a parcela do fluxo de uma lunação, ponderado pelo ângulo do Sol, que não se perde dentro da cauda magnética é g(p)/2:

```
g(p) = 2 + sin(p - fπ) - sin(p + fπ)    if p <= π(0.5 - f)
g(p) = 1 + sin(p - fπ)                  if π(0.5 - f) < p <= π(0.5 + f)
g(p) = 2                                if p > π(0.5 + f)
Fn   = cos(λ) · (2 - s · (2 - g(p))) / 2
```

- f = 4,5 / 29,53 = 0,152: a Lua passa cerca de 4,5 dias de cada lunação dentro da cauda magnética da Terra, em torno da Lua cheia (Hapgood 2007) [S44]. Os tempos de travessia publicados vão de cerca de 4 a 6 dias (a NASA fala em cerca de seis [S8]); 4,5 dias é o valor de Hapgood, e Shukla et al. (2020) testam f de 0,14 a 0,27 [S24].
- s = 0,77: a parcela do fluxo que a cauda bloqueia enquanto a Lua está dentro dela (dedução nossa, não um número de Hapgood). Dentro da cauda, a Lua ainda cruza a lâmina de plasma durante cerca de 25 das aproximadamente 108 horas (Hapgood 2007 dá de 10 a 40 horas por mês) [S44].
- Os dias retirados são aqueles em que o Sol está alto sobre o centro do lado visível, então pesam muito num total ponderado pelo ângulo do Sol. O resultado é Fn = 0,65 no centro do lado visível e 1,00 no equador do lado oculto.

As amostras não conseguem restringir essa blindagem. Refazer o ajuste com s de 0 (sem blindagem) a 1 (blindagem total) dá erros leave-one-out de 2,68 a 3,67 ppb, e o melhor resultado sai sem blindagem nenhuma. Mantemos s = 0,77 porque a física da cauda magnética exige alguma blindagem e porque a versão sem fluência (B) faz parte da faixa. O solo da Chang'e-6 é um segundo indício contra a fluência a mais no lado oculto: Zhang et al. (2026) encontram nele cerca de 2,5 vezes menos hélio que no solo da Chang'e-5 medido no mesmo laboratório, em linha com a ilmenita (cerca de 2,8 vezes menos), e não com o vento solar a mais que o modelo atribui ao lado oculto (seção 12) [S46, S49].

**Passo 3. Concentração (valor central, calibração A).**

```
C = (0.641 + 1.300 · T) · Fn / 0.649
```

0,649 é o Fn médio dos seis locais das Apollo, então o termo entre parênteses é a concentração sob a exposição média das Apollo.

**Passo 4. Duas versões alternativas, usadas na faixa.**

| Versão | Fórmula | Base |
|---|---|---|
| A, LHA-1.1 (central) | (0,641 + 1,300·T) · Fn / 0,649 | Ajustada em 9 valores por local com o TiO₂ do mapa [S23] |
| B, só TiO₂ | 0,825 + 1,430·T | Os mesmos 9 locais, sem o termo de fluência |
| C, Ding et al. 2023 | 1,379 + 1,072·T | Ajuste publicado com solos das Apollo 12, 14, 15, 16 e 17, R² = 0,81 [S25] |

**Passo 5. Faixa.** Em cada célula:

```
w      = 3.34 ppb + 1 ppb × L   (L = fração da Lunar Prospector na mistura de TiO₂, de 0 a 1)
C_low  = max(0, min(A, B, C) - w)
C_high = max(A, B, C) + w
```

3,34 ppb é a raiz do erro quadrático médio leave-one-out da calibração A nos 9 locais (seção 5). O ppb extra, inteiro onde só a Lunar Prospector é usada, reflete o titânio grosseiro (cerca de 60 km) da Lunar Prospector.

**Passo 6. Maturidade.** Fa e Jin (2007) e Johnson et al. (1999) incluem a maturidade do solo. Não tivemos acesso a nenhum coeficiente publicado, por isso o LHA-1.1 deixa a maturidade de fora. O mapa de maturidade óptica (OMAT) aparece como uma camada separada, só para contexto.

**Passo 7. Sinalizações.**
- Valores acima de 18 ppb são marcados como extrapolação. O maior valor em solo bruto que encontramos é 17,9 ppb (uma análise do solo 10084 da Apollo 11) [S22]. Os valores não são cortados. Só alguns pontos pequenos passam de 18 ppb (cerca de 0,002% da área mapeada). O mais alto tem cerca de 22 ppb, perto de 6° N, 9° O. Valores de titânio do WAC acima de 15% em massa além de 60° de latitude são descartados como artefatos, porque os produtores do mapa de titânio alertam para não confiar em anomalias de alta latitude.
- Acima de 70° de latitude (qualidade 2), o atlas mostra o modelo como sem respaldo de dados. Não há amostras ali, o mapa de titânio WAC para em 70° e ninguém sabe se o solo polar muito frio retém hélio extra (seção 8).

### 3. Dados de entrada

A grade de análise é de 0,25° (1.440 × 720 células), em projeção cilíndrica simples, sobre a esfera lunar da IAU de raio 1.737,4 km, com longitude positiva para leste de -180° a 180°. Uma célula tem cerca de 7,6 km de lado no equador. Os mapas de exibição usam o mesmo modelo com 16 pixels por grau (cerca de 1,9 km).

| Dado de entrada | Conjunto de dados | Resolução nativa e cobertura | Crédito |
|---|---|---|---|
| TiO₂ % em massa (sozinho com 2,5% em massa ou mais, misturado de 1,5 a 2,5% em massa) | LROC WAC TiO₂ (Sato et al. 2017) [S26]. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/ | 400 m, de 70° S a 70° N. Valores acima de 15% em massa são marcados pelos produtores como pouco confiáveis | NASA/GSFC/Arizona State University |
| TiO₂ % em massa (sozinho com 1,5% em massa ou menos e acima de 70°, misturado de 1,5 a 2,5% em massa) | TiO₂ do espectrômetro de raios gama da Lunar Prospector (Prettyman et al. 2006) [S28]. https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html | 2° (cerca de 60 km), global | Equipe do GRS da Lunar Prospector, NASA/LANL |
| FeO e maturidade (camadas de contexto) | FeO e maturidade óptica do Multiband Imager da Kaguya (Lemelin et al.) [S27]. https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/ | 0,25°, de 50° S a 50° N | JAXA/SELENE; hospedado pelo USGS Astrogeology |
| Mapa de base | Mosaico global LROC WAC, 64 pixels por grau [S30] | cerca de 474 m, global | NASA/GSFC/Arizona State University |
| Altitude, declive | Registro de dados em grade do LOLA, LDEM_64 [S29] | cerca de 474 m, global | Equipe científica do LOLA, NASA/GSFC |
| Luz solar, sombra permanente | Mapas de iluminação média e de regiões permanentemente sombreadas do LOLA (Mazarico et al. 2011) [S31]. https://imbrium.mit.edu/EXTRAS/ILLUMINATION/ | fonte de 240 m, com média para cerca de 950 m, acima de 65° de latitude | NASA/GSFC |
| Temperatura | Máxima e mínima bolométricas do Diviner (Williams et al. 2017) [S45] | 0,5°, global | NASA/GSFC/UCLA |
| Valores de calibração | Valores de ³He por local (seção 5) | pontual | veja a seção 5 |

**Produto de detalhe do lado visível (he3_fine).** Um segundo mapa de hélio-3 usa o mesmo modelo (LHA-1.1, os mesmos coeficientes, sem novo ajuste) com o titânio da WAC no seu próprio pixel de cerca de 400 m (1/76°), em vez da média em 0,25°. Ele cobre de 60° S a 60° N e de 90° O a 90° L, os mares do lado visível para onde olham as empresas lunares. O recorte não tem máscara de mares, então as terras altas dentro dele também são calculadas. O atlas o desenha quando você aproxima o mapa ali. Os relatórios e a triagem de locais continuam tirando os números da grade de 0,25°. Com a média refeita em células de 0,25°, ele bate com a grade publicada com diferença de até 0,25 ppb em 99,99% das células. Ele não faz parte dos arquivos da versão publicada. Seus limites:

- A incerteza não é menor. A faixa continua sendo a do LHA-1.1 (erro leave-one-out de 3,34 ppb mais a dispersão das versões A, B e C), ajustada em 9 locais. Um pixel de 400 m não tem um erro de 400 m.
- O ajuste usou titânio médio em células de 0,25°. Aplicá-lo a pixels de 400 m supõe que o hélio-3 acompanha o titânio do mesmo jeito nas duas escalas; nada testa isso ainda.
- Titânio da WAC abaixo de 2% em massa é um valor provisório de 1% definido pelos produtores, então onde a WAC domina a mistura esses pixels marcam 1%.
- Não há termo de maturidade, então crateras recentes, que guardam menos hélio, não são penalizadas. Em 400 m isso pesa mais do que em 7,6 km.
- Valores acima de 18 ppb são extrapolação, como no mapa principal. Um pixel isolado muito claro é mais provavelmente um erro do mapa de titânio do que um solo rico.
- As verificações em Chang'e-5 e Chang'e-6 valem sem mudança (em Chang'e-6 o mapa marca cerca de 2,2 vezes o valor medido).

### 4. Da concentração ao inventário

Os testemunhos de sondagem das Apollo mostram os gases implantados em níveis mais ou menos constantes nos 2 a 3 m superiores, porque pequenos impactos não param de revolver o solo [S1, S2]. Todos os projetos de mineração publicados também trabalham até 3 m [S22, S34]. Para o inventário, o atlas usa:

```
I [g/m²] = C [ppb] × 1e-9 × ρ × d
ρ = 1660 kg/m³ (Carrier et al. 1991, via Crawford 2015) [S33, S1]
d = 3 m
```

Isso dá cerca de 5 mg/m² por ppb (5 kg por km² por ppb). Na mediana do Mar da Tranquilidade (11,3 ppb), são cerca de 56 kg por km²; com 20 ppb, as maiores estimativas publicadas por modelos [S1, S5], são cerca de 100 kg por km².

**Resultados (LHA-1.1, 3 m superiores).**

| Área | Mediana de ³He (ppb) | Solo medido na área (ppb) |
|---|---|---|
| Mar da Tranquilidade | 11,3 | Apollo 11: 15,1 [S23] |
| Oeste do Oceano das Tempestades | 10,3 | Chang'e-5: 3,7 e 11,2, dois estudos [S32, S49] |
| Terras altas do lado oculto | 1,6 | nenhum |

Total global até 3 m, somado nas camadas baixa, central e alta: cerca de 67.000 t na baixa, 423.000 t na central e 1.320.000 t na alta. Para comparação, Fa e Jin (2007) dão cerca de 650.000 t [S5].

- Cerca de 61% do total central fica em células de baixo titânio (qualidade 1, sobretudo terras altas). Ali o valor depende principalmente do intercepto de um ajuste em 9 locais. Variar o intercepto dentro da sua faixa de validação deixando um de fora dá de 241.000 a 685.000 t.
- Cerca de 1% fica acima de 70° de latitude, onde o atlas não afirma nada. Sem essa parte, o total central é de cerca de 419.000 t.

Escolhas que mudam o total:
- Uma densidade que varia com a profundidade (perfil de Carrier) dá 5.440 kg por m² de coluna até 3 m, em vez de 4.980, cerca de 9% a mais [S33].
- O regolito completo é mais espesso que 3 m: cerca de 4 a 8 m nos mares (4,4 a 8,1 m) e cerca de 10 m nas terras altas [S23], ou cerca de 4 m e 6 m num mapa de 2026 baseado em crateras [S39]. Contar a profundidade completa aumentaria os totais, sobretudo nas terras altas.

É por isso que os totais globais publicados diferem em cerca de quatro vezes (seção 7). O atlas informa totais só até 3 m, e diz isso.

### 5. Calibração e validação

**Dados.** Para cada local das Apollo e Luna, usamos o valor de ³He em solo bruto "mais representativo" compilado por Slyuta et al. (2007) [S23]. Slyuta et al. apresentam esses números como valores de ³He fortemente ligado (implantado); trata-se de uma seleção deles a partir de estudos de laboratório anteriores, não de medições novas. O titânio é a média que o mapa lê nas 3 × 3 células finas (0,0625°, cerca de 6 km de lado no total) em volta de cada local de pouso, e os valores do mapa nesta tabela e na seção 12 são o modelo nesse ponto. Uma célula de 0,25° do he3.tif para download cobre uma área maior e pode diferir em até cerca de 1 ppb (Apollo 11: 10,8 ppb na sua célula, 11,1 aqui). As medianas por área da seção 4 (Mar da Tranquilidade 11,3 ppb) são uma terceira medida, ainda mais ampla.

**O mapa diante dos 9 locais (LHA-1.1, como publicado).**

| Local | ³He medido (ppb) | Mapa, valor central (ppb) | Faixa do mapa (ppb) | TiO₂ do mapa (% em massa) | Dentro da faixa? |
|---|---|---|---|---|---|
| Apollo 11 | 15,1 | 11,1 | 6,3 a 15,2 | 7,7 | sim, bem no topo |
| Apollo 12 | 7,1 | 3,7 | 0,3 a 7,4 | 2,2 | sim |
| Apollo 14 | 5,7 | 5,2 | 0,7 a 10,1 | 3,5 | sim |
| Apollo 15 | 4,4 | 2,9 | 0 a 7,9 | 2,0 | sim |
| Apollo 16 | 1,4 | 1,5 | 0 a 6,4 | 0,6 | sim |
| Apollo 17 | 8,0 | 8,9 | 4,6 a 13,4 | 6,3 | sim |
| Luna 16 | 7,9 | 10,9 | 4,8 a 14,3 | 6,3 | sim |
| Luna 20 | 3,1 | 4,0 | 0 a 8,3 | 2,0 | sim |
| Luna 24 | 3,4 | 6,4 | 1,7 a 9,8 | 3,4 | sim |

Apollo 11: os 15,1 ppb de Slyuta ficam acima da média de 11 análises do solo bruto 10084 (11,8 ppb, de 9,2 a 17,9) [S22]. Comparado com 11,8, o mapa ficaria mais perto.

**Estatísticas do ajuste (9 locais, TiO₂ do mapa).**

| Versão | R² | RMSE | RMSE leave-one-out |
|---|---|---|---|
| A, LHA-1.1 (central) | 0,61 | 2,37 ppb | 3,34 ppb |
| B, só TiO₂ | 0,74 | 1,94 ppb | 2,76 ppb |
| C, Ding 2023 (não ajustada aqui) | 0,65 | 2,26 ppb | |

**O que isso quer dizer, em palavras simples.**
- Num local que não foi usado no ajuste, o erro é de cerca de 3,3 ppb (validação deixando um de fora). Por isso a faixa é ampliada em 3,34 ppb.
- O mapa erra em cerca de 2,4 ppb, em média, nos 9 locais. Ele fica baixo demais na Apollo 11 (em 4,0 ppb; o valor medido fica dentro da faixa mostrada, bem no topo dela) e alto demais na Luna 24 (cerca de 1,9 vez o valor medido).
- Na Chang'e-6, um local independente, o mapa mostra cerca de 2,2 vezes o valor medido. Na Chang'e-5, duas medições publicadas discordam, e o mapa fica entre elas (seção 12).
- O ajuste usa 9 pontos. Nove pontos não bastam para fixar um modelo com tantas escolhas.
- Nesses locais, o modelo com o termo de fluência (A) não se ajusta melhor que o titânio sozinho (B). Mantemos A como mapa central porque a física exige um termo de fluência, e mantemos B na faixa porque as amostras não o confirmam.
- Os 9 locais estão todos no lado visível, em latitudes baixas a médias, e a maioria em mares. Nada calibra o lado oculto nem os polos.
- O mapa compara uma média sobre uma célula de 7,6 km com alguns gramas de um único ponto.
- Os valores em solo bruto escondem fortes efeitos do tamanho dos grãos. A maior parte do hélio está em grãos menores que 100 µm. Num solo da Apollo 17, o ³He cai de 8,8 ppb na fração mais fina para 1,0 ppb nos grãos grossos [S24].
- As amostras podem ter perdido hélio durante a coleta e o armazenamento, talvez até 40% [S1]. Isso deixaria todos os valores, e a calibração, baixos demais.

**Fora do ajuste.** Os solos da Chang'e-5 (Oceano das Tempestades, 2020) e da Chang'e-6 (lado oculto, 2024) não são usados para ajustar o mapa. Eles servem de verificação independente (seção 12) [S32, S46, S49]. Incluí-los no ajuste criaria uma nova versão do modelo.

### 6. Resolução

- Grade de análise: 0,25° (cerca de 7,6 km no equador).
- Mapas de exibição: 16 pixels por grau (cerca de 1,9 km), com a mesma fórmula.
- O detalhe real é mais grosseiro que os pixels: onde o titânio vem da Lunar Prospector (qualidade 1 e 2), ele é de cerca de 60 km, e um modelo ajustado em 9 locais não consegue resolver variações locais. Leia o mapa na escala de uma planície de lava, não de uma cratera.

### 7. Incerteza

- A faixa mostrada é a dispersão das versões A, B e C em cada célula, ampliada em 3,34 ppb de cada lado, mais até 1 ppb onde o titânio vem da Lunar Prospector (seção 2, passo 5). É uma dispersão entre modelos, não um intervalo de confiança formal.
- A faixa é ampliada pelo erro de validação (leave-one-out) dos 9 locais de calibração, então a faixa publicada os cobre por construção, não como teste. O teste: 7 de 9 locais de pouso dentro da faixa (leave-one-out), 1 de 3 valores independentes. Na Chang'e-6, um local independente, o valor medido fica abaixo da faixa. Na Chang'e-5, o menor dos dois valores publicados fica abaixo dela e o maior fica dentro (seção 12).
- Ela não inclui os erros dos mapas de titânio, a blindagem da cauda magnética (seção 2, passo 2) nem a possível perda no manuseio das amostras (de 0% a +40%). Como avaliação grosseira, e não como intervalo calculado, os valores nos mares podem errar em cerca de metade, e os das terras altas por um fator de dois ou mais.
- Os totais globais publicados variam em cerca de quatro vezes, principalmente por causa das escolhas de profundidade e densidade: cerca de 650.000 a 660.000 t (Fa e Jin 2007 e 2010) [S5, S6], cerca de 1 milhão de t (Wittenberg et al. 1986) [S4] e cerca de 2,5 milhões de t (Slyuta et al. 2007, com 87% disso em solo espesso das terras altas, contando de 4,4 a 10,1 m de regolito com 1.900 a 2.000 kg/m³) [S23]. Nossas 423.000 t centrais (baixa de 67.000 t, alta de 1.320.000 t) contam só os 3 m superiores e não são diretamente comparáveis com totais de profundidade completa.

### 8. Limitações

1. **Os polos são desconhecidos.** O modelo prevê valores polares baixos, porque os solos polares são pobres em titânio e recebem o vento solar em ângulo baixo. Alguns autores argumentam que o solo polar muito frio poderia reter o dobro de hélio ou mais (até cerca de 44 ppb numa estimativa teórica) [S23]; Crawford (2015) afirma que isso "is not currently known" (ainda não se sabe) [S1]. O atlas mostra "sem respaldo de dados" acima de 70°.
2. **Os melhores pontos não têm amostras.** Os maiores valores centrais estão em lugares sem amostras.
3. **O titânio faz as vezes da ilmenita.** Solo vítreo e rico em titânio retém mal o hélio: o vidro laranja da Apollo 17 tem 8,6% em massa de TiO₂, mas só 1,1 ppb na fração mais fina [S24]. Trabalhos com a Chang'e-5 encontraram hélio preso em bolhas nas bordas vítreas de grãos de ilmenita [S13].
4. **O titânio das terras altas é grosseiro.** Abaixo de 2% em massa, o titânio vem da Lunar Prospector, com cerca de 60 km, então os valores das terras altas são médias suavizadas.
5. **Sem termo de maturidade.** Material ejetado de crateras recentes provavelmente tem menos hélio do que o mapa mostra.
6. **Concentração não é reserva.** O mapa mostra o que pode estar no solo, não o que poderia ser recuperado ou vendido. As ferramentas de cenário (seções 9 e 10) são cenários sob premissas.
7. **O retrato é estático.** O modelo não simula a perda de hélio ao longo do tempo.

### 9. Pontuação de prospecção

A pontuação de prospecção classifica lugares sob premissas declaradas, de 0 a 100. Não é uma estimativa de recurso; um recurso mineral classificado exige amostragem no terreno. Todos os pesos podem ser editados, e o link os codifica para que um mapa compartilhado possa ser reproduzido.

**Não validada.** A pontuação classifica lugares sob as premissas do modelo. Nenhuma medição testou essa classificação, e na Chang'e-6 o mapa deu cerca de 2,2 vezes o ³He medido (seção 12). As células de análise de 0,25° (cerca de 7,6 km) servem só para reconhecimento.

**Filtros.** Um lugar fica sem pontuação se qualquer uma destas condições for verdadeira (quando a camada existe): menos de 20% do círculo é trabalhável (declive de no máximo 10°; onde essa parcela não existe, declive médio acima de 15°), rochas cobrindo mais de 5% da superfície, regolito com menos de 1 m (este filtro nunca dispara: a espessura modelada é de pelo menos 2,5 m em toda parte). Também não há pontuação onde o ³He não é estimado (acima de 70° de latitude): os outros fatores não substituem o teor.

**Fatores.** Cada fator vira um número de 0 a 1 por meio de uma rampa linear limitada, `s = clamp((x - x0) / (x1 - x0), 0, 1)`.

| Fator | Dado de entrada | Nota 0 em | Nota 1 em | Peso padrão | Por quê |
|---|---|---|---|---|---|
| Teor | ³He central do LHA-1.1 (ppb) | 3 ppb | 18 ppb | 35 | A produção cresce junto com o teor; 18 ppb é o maior valor medido em solo bruto, e acima disso é extrapolação |
| Profundidade lavrável | min(espessura do regolito, 3 m), camada modelada de regolito (Rajšić et al. 2026) [S39] | 1 m | 3 m | 0 | Os projetos escavam até 3 m [S22, S34]. A espessura modelada é de pelo menos 2,5 m em toda parte, então o fator daria de 0,75 a 1 em qualquer lugar e não distingue lugares: peso 0 |
| Terreno | a menor entre a nota de área trabalhável (parcela do círculo com declive de no máximo 10°, a partir de pixels de 237 m do LOLA: 30% dá 0, 90% dá 1) e a nota de rochas (cobertura de rochas do Diviner: 0,5% ou menos dá 1, 2% ou mais dá 0) [S29, S54] | | | 30 | Um lugar rico, mas acidentado, não é um prospecto; usar a menor nota impede que um lugar plano, mas cheio de rochas, pontue bem. Uma média de célula acima de 2% de rochas indica material ejetado recente em algum ponto da célula |
| Amostra medida por perto | qualidade do dado de ³He (titânio da câmera 1, Lunar Prospector 0,5, acima de 70° 0) × distância até o local mais próximo com ³He medido (1 até 100 km, caindo para 0,3 a 1.500 km ou mais) | | | 10 | Lugares longe de qualquer solo medido, ou com titânio grosseiro, valem menos; o fator não sobe com o teor |
| Contato com a Terra | longitude a partir do ponto subterrestre: até 80° dá 1, de 80° a 100° dá 0,5, além disso dá 0 | | | 10 | O contato direto por rádio com a Terra dispensa um satélite de retransmissão |
| Luz solar | luz solar média, usada só acima de 60° de latitude | 40% | 90% | 5 | Perto do equador a luz solar fica em cerca de 50% em toda parte, então não distingue lugares |

**Dados de entrada.** Desde 2026-12-20, Terreno usa duas camadas medidas da órbita: a parcela de pixels de 237 m do LOLA com declive de no máximo 10° e a cobertura de rochas do Diviner (rochas de cerca de 1 m ou mais) [S54]. As duas são médias em células de 0,25° (cerca de 7,6 km), e uma base de declive de 474 m esconde blocos e crateras pequenas, então o chão real é mais acidentado. Onde falta a parcela trabalhável, Terreno usa as células de declive médio. A luz solar só entra acima de 60° de latitude (por definição, veja a tabela).

Longe dos polos, os pesos da predefinição Equilibrado ficam então em Teor 35, Terreno 30, Amostra medida por perto 10 e Contato com a Terra 10, reescalados para 41%, 35%, 12% e 12%.

**Combinação.** `Score = 100 × Σ(wᵢ · sᵢ) / Σwᵢ`, sobre os fatores cuja camada de entrada existe naquele lugar. Se uma camada falta, esse fator fica de fora, os pesos são reescalonados e o relatório do local diz qual fator falta.

**Predefinições.**

| Predefinição | Teor | Profundidade | Terreno | Amostra medida por perto | Contato com a Terra | Luz solar |
|---|---|---|---|---|---|---|
| Equilibrada (padrão) | 35 | 0 | 30 | 10 | 10 | 5 |
| Só teor | 100 | 0 | 0 | 0 | 0 | 0 |
| Pouso seguro | 25 | 0 | 50 | 10 | 10 | 0 |
| Coletora equatorial | 40 | 0 | 35 | 0 | 15 | 0 |

O modelo seguido é o método multicritério usado para classificar regiões de pouso da Artemis III (Peña-Asensio et al. 2025) [S37]. Não encontramos nenhum método publicado que combine o teor de ³He com fatores de engenharia.

### 10. Cenário de mineração

A calculadora responde à pergunta "o que uma máquina produziria aqui, sob estas premissas?". É um cenário, não uma reserva, e nunca uma previsão.

**Valores padrão.**

| Dado de entrada | Padrão | Fonte |
|---|---|---|
| Teor C | valor central do LHA-1 no local | seção 2 |
| Profundidade de escavação d | 3 m | mineradoras Wisconsin Mark II e III [S34, S35] |
| Densidade aparente ρ | 1,66 t/m³ | [S33]; bate com a vala da Mark II (1.258 t/h ÷ (11 m × 3 m × 23 m/h)) [S34] |
| Ritmo de escavação R | 100 t/h | meta de projeto da escavadeira da Interlune, não demonstrada [S40] |
| Horas por ano H | 3.942 h (só de dia, calor solar) | [S22, S35] |
| Peneiramento dos finos | ligado: mantém 45% da massa e 90% do ³He | [S22, S34] |
| Temperatura de aquecimento | 700 °C | [S22, S34] |
| Fração liberada | pela curva abaixo; 0,85 a 700 °C | [S22, S43] |
| Captura e separação isotópica | 0,90 | premissa, escolhida para que a cadeia reproduza a produção da Mark II |
| Recuperação de calor | 85% | [S22, S34] |
| Capacidade térmica | 0,78 kJ/(kg·K) | derivada do aquecedor de Wisconsin (82 MW para 157 kg/s aquecidos em 670 K) [S22] |
| Eletricidade | 0,28 kWh por tonelada escavada | derivada da Mark III (350 kW para 1.258 t/h) [S35] |
| Litros por kg | 7.430 L/kg | massa molar de 3,016 g/mol, 22,414 L/mol |

**Curva de liberação** (³He liberado acumulado, com retas entre os pontos): 0 a 20 °C, 0,50 a 500 °C, 0,70 a 600 °C (interpolado, não medido), 0,85 a 700 °C, 0,95 a 800 °C, 0,96 a 900 °C. Pontos medidos: cerca de 50% até 500 °C e cerca de 95% até 800 °C para o solo 10084 da Apollo 11 (Pepin et al. 1970) [S42], e de 80% a 90% a 700 °C (Gibson 1971) [S43].

**Fórmulas.**

```
dug      = n × R × H                                 tonnes per year
area     = dug / (ρ × d × 10⁶)                       km² per year
heated   = dug × 0.45                                tonnes per year (sieving on)
η        = 0.90 × release(T) × 0.90                  overall recovery (0.69 at 700 °C)
He3      = dug × 1000 × C × 10⁻⁹ × η                 kg per year
liters   = He3 × 7430
heat     = heated × 1000 × 0.78 × (T - 30) × (1 - 0.85) / 3.6×10⁶   MWh (thermal) per year
power    = heat / H                                  MW while running
electric = dug × 0.28 / 1000                         MWh per year
gas_i    = He3 × k_i
```

Subprodutos k (kg liberados por kg de ³He, num solo da Apollo 11 aquecido a 700 °C, apenas indicativo) [S22]: hidrogênio 6.100; hélio-4 3.100; água 3.300; monóxido de carbono 1.900; dióxido de carbono 1.700; metano 1.600; nitrogênio 500.

**Coerência.** Com os dados da Mark II (1.258 t/h, 3.942 h, 10 ppb), a calculadora dá cerca de 34 kg por ano, cerca de 1 km² por ano e cerca de 48 GWh de calor, perto dos 33 kg por ano publicados [S34, S35]. Isso é uma calibração, não um teste independente: o fator de captura foi escolhido para bater com esse número.

**O que uma máquina de 100 t/h produz** (só de dia, valores padrão): cerca de 2,7 kg por ano com 10 ppb e 5,4 kg por ano com 20 ppb. Para dar escala, 10.000 litros por ano, a maior compra anunciada, são cerca de 1,35 kg.

**Não incluído.** Custo de lançamento e entrega, desgaste e reparo das máquinas, operação noturna, poeira lunar, e a energia e o custo de enviar o produto para a Terra. A liberação mecânica (moagem ou agitação no lugar do aquecimento) não é modelada: funcionou em laboratório com simulante implantado com hélio, mas não foi demonstrada em solo lunar real [S22].

### 11. Reprodutibilidade

- O código do modelo está no pipeline aberto (`pipeline/he3_model.py`), e cada grade publicada traz no seu manifesto o id do modelo (LHA-1.1) e seus dados de entrada.
- Qualquer mudança nos coeficientes, nos dados de entrada ou na tabela de calibração gera uma nova versão do modelo e uma nota datada dizendo o que mudou e por quê.

### 12. O que mudaria este mapa

**Verificações independentes.** Dois solos lunares ficaram fora do ajuste e servem de teste. O ³He deles vem das quantidades de ⁴He e das razões ³He/⁴He publicadas.

| Local | ³He medido (ppb) | Central do mapa (ppb) | Faixa do mapa (ppb) | Dentro da faixa? |
|---|---|---|---|---|
| Chang'e-5 (2020, Oceano das Tempestades), Li et al. 2023 | 3,74 (2,53 a 4,56) | 8,3 | 5,0 a 13,9 | não |
| Chang'e-5, Zhang et al. 2024 | 11,2 (cerca de 10,1 a 12,3) | 8,3 | 5,0 a 13,9 | sim |
| Chang'e-6 (2024, lado oculto), Zhang et al. 2026 | 4,42 (2,69 a 5,99) | 9,9 | 4,6 a 13,2 | não |

Na Chang'e-6, o mapa mostra cerca de 2,2 vezes o valor medido, fora da faixa mostrada [S46]. Na Chang'e-5, as duas medições publicadas discordam em cerca de três vezes: 3,7 ppb (Li et al. 2023) e 11,2 ppb (Zhang et al. 2024), ambas em solo bruto medido do mesmo jeito, em porções diferentes coletadas com a pá [S32, S49]. Os 8,3 ppb do mapa ficam entre elas, então a Chang'e-5 nem confirma nem rejeita o mapa até que uma terceira medição decida.

**Quanto do erro vem do titânio.** Rodamos o mapa de novo em cada local com o TiO₂ medido no solo trazido à Terra no lugar do valor orbital, com a mesma fluência e a mesma regra de faixa [S51, S52]. Na Chang'e-5 (mapa 6,8% em massa, solo 5,0%), o mapa daria 6,3 ppb: o titânio explica cerca de 45% do erro em relação a Li et al. 2023, e o resto é provavelmente uma retenção de hélio menor em solo jovem e pouco desenvolvido. Na Chang'e-6 (mapa 6,1% em massa, solo 2,7%, diluído por material ejetado de fora do mar) daria 4,8 ppb, perto dos 4,42 medidos: o titânio explica cerca de 93% do erro.

**Vento solar no lado oculto.** Zhang et al. (2026) encontram na Chang'e-6 cerca de 2,5 vezes menos hélio que no solo da Chang'e-5 medido no mesmo laboratório, com cerca de 2,8 vezes menos ilmenita, e concluem que o hélio acompanha a ilmenita. Nosso termo de fluência dá ao local da Chang'e-6 cerca de 1,3 vez o vento solar da Chang'e-5, o que afasta a razão prevista da medida. Um único par de locais não decide a questão, mas é um indício contra a fluência a mais no lado oculto na versão A (e a favor da versão B, que não tem esse termo) [S46, S49]. O LHA-1.1 ainda não incorpora isso.

Acrescentar a maturidade do solo (OMAT, da Kaguya) como segunda pista não ajudou: como termo linear, ela elevou o erro de validação de 3,34 para 4,30 ppb. Leia os valores altos em planícies de lava jovens com isso em mente.

**O que pode mudá-lo a seguir.**

- Instrumentos em módulos de pouso que aquecem o solo e medem o gás liberado. O espectrômetro de massa MSOLO, da NASA, reservado pela Magna Petra num módulo de pouso da ispace (agora na Missão 4 ou posterior, prevista para 2029), e a carga útil de extração da Interlune, financiada pela NASA, prevista para um módulo de pouso comercial em 2028 [S47, S53]. Dados de solo aquecido também testariam a curva de liberação e o fator de captura (seção 10).
- Valores de hélio-3 medidos em laboratório em amostras trazidas à Terra: mais solo da Chang'e-5 e da Chang'e-6 e futuras missões de retorno de amostras. A Chang'e-7 e a Chang'e-8 não trazem solo de volta.

O que não vai testá-lo: a Griffin-1 (não antes de janeiro de 2027) pousa perto do polo sul, dentro da área acima de 70° onde o mapa não afirma nada. E câmeras, em órbita ou num rover como o da Interlune na Griffin-1, leem titânio e maturidade do solo, as mesmas pistas do modelo, então suas estimativas não conseguem verificar um mapa feito com essas pistas [S47].

Cada nova medição é comparada com o mapa publicado, e qualquer mudança no modelo gera uma nova versão (seção 11).

## Fontes

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 a 167. https://doi.org/10.1177/0309133314567585 (preprint https://arxiv.org/abs/1410.6865)
- **S2** Fegley, B. e Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. Em *Resources of Near-Earth Space*, University of Arizona Press. Citado via S1.
- **S4** Wittenberg, L. J., Santarius, J. F. e Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 a 178. https://doi.org/10.13182/FST86-A24972
- **S5** Fa, W. e Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 a 23. https://doi.org/10.1016/j.icarus.2007.03.014
- **S6** Fa, W. e Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 a 4009. https://doi.org/10.1007/s11434-010-4198-9
- **S7** Johnson, J. R., Swindle, T. D. e Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 a 388. https://doi.org/10.1029/1998GL900305
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth's plasmasheet. *Annales Geophysicae* 25, 2037 a 2044. https://doi.org/10.5194/angeo-25-2037-2007
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. e Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 a 325. https://doi.org/10.1016/j.icarus.2016.08.012
- **S8** NASA Science (2008). The Moon and the magnetotail ("takes about six days to cross", ou seja, leva cerca de seis dias para atravessar; o modelo usa os 4,5 dias de Hapgood, passo 2). https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail
- **S12** NASA JPL, PIA00302, Nearside of Earth's Moon as seen by Clementine (os mares cobrem cerca de 16% da superfície). https://www.jpl.nasa.gov/images/pia00302-nearside-of-earths-moon-as-seen-by-the-clementine-spacecraft
- **S13** Li et al. (2022). Taking advantage of glass: capturing and retaining the helium gas on the Moon. *Materials Futures* 1, 035101. https://doi.org/10.1088/2752-5724/ac74af. Bolhas de hélio na ilmenita da Chang'e-5. Cobertura na imprensa: Academia Chinesa de Ciências (2026-07-24), https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S14** Contrato de fornecimento da Maybell Quantum com a Interlune. The Quantum Insider, 2025-05-08. https://thequantuminsider.com/2025/05/08/maybell-quantum-secures-helium-3-supply-from-interlune-for-scalable-cryogenics/. Cada refrigerador de diluição contém cerca de 5 a 40 litros (PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. AIAA ASCEND 2021, NASA KSC. https://ntrs.nasa.gov/citations/20210022801 (cita Hintenberger et al. 1970 para o solo 10084 e Pepin et al. 1970 para a liberação conforme a temperatura)
- **S23** Slyuta, E. N., Abdrakhimov, A. M. e Galimov, E. M. (2007). The estimation of helium-3 probable reserves in lunar regolith. LPSC XXXVIII, resumo 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf
- **S24** Shukla, S., Tolpekin, V., Kumar, S. e Stein, A. (2020). *Remote Sensing* 12, 3350. https://doi.org/10.3390/rs12203350
- **S25** Ding, C. et al. (2023). *IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing* 16, 2764 a 2776. https://doi.org/10.1109/JSTARS.2023.3253499
- **S26** Sato, H. et al. (2017). Lunar mare TiO₂ abundances estimated from UV/Vis reflectance. *Icarus* 296, 216 a 238. https://doi.org/10.1016/j.icarus.2017.06.013
- **S27** Lemelin, M. et al. (2016). Mapas minerais do Multiband Imager da Kaguya (FeO, maturidade óptica), 4 pixels por grau. LPSC 47, resumo 2994. Hospedados pelo USGS Astrogeology: https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/index.html. Artigo complementar: Lemelin, M. et al. (2019), *Planetary and Space Science* 165, 230 a 243, https://doi.org/10.1016/j.pss.2018.10.003
- **S28** Prettyman, T. H. et al. (2006). Elemental composition of the lunar surface: analysis of gamma ray spectroscopy data from Lunar Prospector. *Journal of Geophysical Research* 111, E12007. https://doi.org/10.1029/2005JE002656. Dados: PDS Geosciences Node (conversão para SIG do USGS), https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html
- **S29** Smith, D. E. et al. (2010). LOLA gridded data records, LRO-L-LOLA-4-GDR-V1.0. PDS Geosciences Node. https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/
- **S30** Speyerer, E. J. et al. (2011). LROC WAC global morphology mosaic. PDS Imaging Node. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/BDR/WAC_GLOBAL/
- **S31** Mazarico, E. et al. (2011). Illumination conditions of the lunar polar regions using LOLA topography. *Icarus* 211, 1066 a 1081. https://doi.org/10.1016/j.icarus.2010.10.030. Dados: https://pgda.gsfc.nasa.gov/products/69
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). Weak influence of the secondary surface processes on the regolith of Chang'E-5 landing site. *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. ³He/⁴He de (4,02 ± 0,11) × 10⁻⁴; ³He em solo bruto de 3,74 ppb (2,53 a 4,56), a partir de três solos brutos, cálculo nosso com base nos Supplementary Data 1.
- **S33** Carrier, W. D., Olhoeft, G. R. e Mendell, W. (1991). Physical properties of the lunar surface. Em *Lunar Sourcebook*, Cambridge University Press.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf
- **S35** Gajda, M. E. (2006). A lunar volatiles miner. Dissertação de mestrado, UWFDM-1304, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/fdm1304.pdf
- **S37** Peña-Asensio, E., Neira-Acosta, A.-S. e Sánchez-Lozano, J. M. (2025). Evaluating potential landing sites for the Artemis III mission using a multi-criteria decision making approach. *Acta Astronautica* 226, 469 a 478. https://doi.org/10.1016/j.actaastro.2024.10.049 (preprint https://arxiv.org/abs/2406.19863)
- **S39** Rajšić, A. et al. (2026). New constraints on the spatial and temporal evolution of the lunar surface regolith. *Planetary Science Journal* 7, 166. https://doi.org/10.3847/PSJ/ae7a6f. Código e dados: https://github.com/mattjsquared/lunar-surface-regolith
- **S40** Protótipo de escavadeira em escala real da Interlune e da Vermeer, projetado para 100 t de regolito por hora (declaração da empresa, 2025). https://www.equipmentworld.com/technology/article/15746296/vermeer-helps-build-interlune-lunar-excavator-to-harvest-helium3
- **S42** Pepin, R. O. et al. (1970). Rare gases in Apollo 11 lunar material. Citado via S22.
- **S43** Gibson, E. K. (1971). Citado via S34.
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). Deeper solar wind penetration on the Moon's farside from noble gas records. *Nature Geoscience* 19, 887 a 892. https://doi.org/10.1038/s41561-026-02042-w. Regolito da Chang'e-6: ³He de 4,42 ppb (2,69 a 5,99), cálculo nosso a partir do ⁴He e do ³He/⁴He publicados. ⁴He cerca de 2,5 vezes e ilmenita cerca de 2,8 vezes menores que na Chang'e-5.
- **S47** Instrumentos da Interlune: câmera multiespectral no rover FLIP da Astrolab, a bordo do Griffin-1 da Astrobotic (Astrolab, 2025-08-05), https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; carga útil financiada pela NASA num módulo de pouso comercial em 2028 (Interlune, 2026-05-04), https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1: não antes de janeiro de 2027 (NASA e Voyager, fim de 2026, via Wikipédia, consultada em 2026-12-19; a última atualização da Astrobotic, de 2025-10-24, indicava uma janela em julho de 2026), https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). Presence of non-solar derived krypton and xenon unveiled by Chang'e-5 lunar soils. *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. Nove subamostras de solo coletado com a pá da Chang'e-5: ³He de 11,2 ppb, cálculo nosso a partir do ⁴He (19,85 ± 2,1) × 10⁻² cm³ STP/g e do ³He/⁴He (4,20 ± 0,02) × 10⁻⁴.
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 a 7432. https://doi.org/10.1016/j.gca.2009.09.013. ³He/⁴He do vento solar de (4,64 ± 0,09) × 10⁻⁴.
- **S51** Li, C. et al. (2022). *National Science Review* 9, nwab188. https://doi.org/10.1093/nsr/nwab188. TiO₂ do solo bruto da Chang'e-5 de cerca de 5,0% em massa (XRF, tabela 1).
- **S52** Li, C. et al. (2024). *National Science Review* 11, nwae328. https://doi.org/10.1093/nsr/nwae328. Solos coletados com a pá da Chang'e-6 com 2,7% em massa de TiO₂ (tabela 2); basalto local com 5,08% em massa.
- **S53** Teleconferência de resultados do primeiro trimestre do ano fiscal de 2026 da ispace (2026-08-12): a carga útil da Magna Petra passou da Missão 3 (agora em 2028) para a Missão 4 ou posterior (2029). https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Data: Diviner rock abundance, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, with the local-slope correction of Bandfield et al. (2016).

---
id: methodology
title: "Como o mapa é feito"
lang: pt-BR
status: draft
updated: 2026-12-22
model: "{{model}}"
---

# Como o mapa é feito

## A versão curta

Ninguém mediu o hélio-3 na Lua inteira. Valores de laboratório de {{fitN}} locais de pouso das missões Apollo e Luna servem para testar o mapa, todos no lado voltado para a Terra. Os solos da Chang'e-5 e da Chang'e-6 também foram medidos, e ficam fora do ajuste. Em todo o resto, estimamos.

Nosso modelo, o {{model}}, lê o hélio-3 a partir de uma só pista: o titânio, mapeado da órbita. Solos ricos em ilmenita, o mineral de titânio, são os que melhor retêm o hélio. A relação entre titânio e hélio-3 é ajustada em {{fitSoils}} solos de {{fitSites}} locais das Apollo. O titânio agora vem de dois mapas feitos com a sonda japonesa Kaguya.

No {{model}} mudou aquilo com que comparamos o mapa. As versões anteriores eram avaliadas com valores por local compilados em 2007, que na maioria dos locais das Apollo são mais altos que os solos medidos ali. O {{model}} usa a média das medições de solo publicadas em cada local. Com esses valores, o mapa anterior, {{prevModel}}, marca alto demais em quase todo lugar.

Quanto ele pode errar? Nos {{fitN}} locais de pouso, deixando um por vez fora do ajuste (os três das Luna nunca entram nele), o mapa erra em cerca de {{looB1}} ppb. Na Chang'e-6, o único local novo que podemos avaliar, ele erra em {{e.ce6}} ppb. Na Chang'e-5, duas medições publicadas discordam (3,7 e 11,2 ppb), então não a avaliamos até que uma terceira decida.

O que a faixa quer dizer: no mesmo teste, todos os {{fitN}} locais e a Chang'e-6 ficaram dentro da sua faixa. Nove locais não mostram com que frequência uma faixa desse tipo acerta, então leia a faixa como um intervalo provável, não como uma certeza. O limite inferior da faixa nunca fica abaixo de {{floor}} ppb, a menor média por estação medida, na Apollo 16. Acima de {{maxLat}}° de latitude, onde os mapas de titânio terminam, o mapa não mostra nada.

## Descrição técnica

### 1. O que é mapeado

| Grandeza | Símbolo | Unidade |
|---|---|---|
| Concentração de ³He no regolito superior misturado | C | ppb em massa (ng/g) |
| Extremos inferior e superior da faixa | C_low, C_high | ppb em massa |
| Incerteza de um sigma do valor central | s | ppb em massa |
| Código de qualidade (qual fonte de titânio) | Q | 0, 1 (vazio acima de {{maxLat}}°) |
| Relação alternativa declarada (ajuste dentro dos locais) | C_A | ppb em massa |
| ³He por unidade de área até 3 m de profundidade | I | g/m² (1 g/m² = 1 t/km²) |
| Inventário de uma região | M = Σ I · A_cell | toneladas |

### 2. Modelo {{model}}

O LHA-1 partiu da estrutura de Fa e Jin (2007) [S5] e Johnson et al. (1999) [S7]: o ³He cresce linearmente com o TiO₂. Desde a versão 1.2, o mapa central não tem termo de fluência de vento solar. O {{model}} mantém essa forma e muda três coisas: os valores com que é avaliado, o mapa de titânio e a forma de ajustar a relação (seção 13).

**Passo 1. Titânio, T (% em massa).** A média de dois mapas de TiO₂ do Multiband Imager da Kaguya, usados como publicados: Yang et al. (2023), a versão no figshare sem os solos da Chang'e-5, e Zhang et al. (2023) [S55, S56]. Os dois cobrem de 65° S a 65° N, e o mapa de hélio-3 termina ali. Entre uma órbita e outra, os dois mapas têm lacunas estreitas. Nelas, um conjunto de seis produtos de TiO₂ preenche o que falta, com a sua própria incerteza, mas só onde o valor preenchido fica no máximo {{cut.step}} ppb de hélio-3 acima da célula de maior valor da Kaguya a até {{cut.window}}° de latitude e de longitude; as outras células das lacunas ficam vazias. O código de qualidade diz que fonte cada célula usa: 0 = média da Kaguya, 1 = preenchimento pelo conjunto. A incerteza do titânio usada na faixa é de {{sigT}}% em massa em 0,25°. Acima de {{maxLat}}° de latitude, todas as camadas de hélio-3, inclusive o código de qualidade, ficam vazias.

Até a versão de dados 1.3.1, o conjunto também preenchia a banda de 65° a 70° de latitude. Ele punha valores altos falsos em solo das terras altas pobre em titânio, por isso retiramos essa banda (seção 13).

Os dois mapas da Kaguya foram treinados pelos seus autores com solos das Apollo e Luna trazidos à Terra, e o de Zhang et al. (2023) também com solos da Chang'e-5. Então, nos {{fitN}} locais de pouso, o titânio não é uma leitura independente. A Chang'e-6 é o único local onde ele é (seção 5).

**Passo 2. A relação entre titânio e hélio-3.** Ela é ajustada em {{fitSoils}} solos brutos de {{fitSites}} locais das Apollo, com um intercepto por local (um modelo misto). A inclinação vem das diferenças entre as médias dos locais, a escala em que o mapa trabalha (uma inclinação entre locais, ou de Mundlak) [S58]:

```
C = {{fx.c0}} + {{fx.c1}} · T
```

Dentro de um local a inclinação é menor ({{fx.bw}}). A dispersão das médias dos locais em torno da reta é τ = {{tau}} ppb. Os locais das Luna não entram no ajuste, porque o conjunto de dados não tem, para eles, hélio em solo bruto e química do solo amostra por amostra; eles são avaliados como os locais das Apollo (seção 5).

**Passo 3. Relações alternativas.** Mantemos outros três ajustes defensáveis aos mesmos solos:

| Relação | Fórmula | Uso |
|---|---|---|
| Entre locais, {{model}} (central) | {{fx.c0}} + {{fx.c1}}·T | Mapa central |
| Dentro dos locais (intercepto aleatório, REML) | {{fx.r0}} + {{fx.r1}}·T | Alternativa declarada, camada he3_alt_a; amplia a faixa e dá o topo da faixa dos totais |
| Agrupada, uma reta por todos os solos | {{fx.p0}} + {{fx.p1}}·T | Sensibilidade |
| Só médias dos locais | {{fx.o0}} + {{fx.o1}}·T | Sensibilidade |

A relação central foi fixada antes da rodada e tem o menor erro nos locais de pouso deixados de fora um por vez ({{looB}} ppb, contra {{alt.reml.loo}} do ajuste dentro dos locais). O ajuste dentro dos locais tem a melhor pontuação de intervalo ({{alt.reml.score}} contra {{score}}), e por isso define o topo da faixa dos totais (seção 4).

**Passo 4. Faixa.** Em cada célula:

```
s²     = τ² + Var(a + b·T) + b²·σ_T² + s_struct²
C_low  = max({{floor}}, C - 1.645·s)
C_high = C + 1.645·s
```

Var(a + b·T) é a incerteza da reta ajustada nesse valor de titânio, σ_T a incerteza do titânio, e s_struct = |C_A - C| / 1,645 acrescenta a distância até a relação alternativa onde as duas discordam. O s de um sigma é publicado como he3_sigma.

**O piso, {{floor}} ppb,** é a menor média por estação medida num local de pouso (Apollo 16, Estação 11). Sem ele, o limite inferior chegaria a 0 ppb na maior parte das terras altas, um valor que nenhum solo lunar já mostrou. O limite inferior fica no piso em {{floorArea}}% da área mapeada, e o piso responde por {{floorShare}}% do total baixo (seção 4).

**Passo 5. Maturidade.** Fa e Jin (2007) e Johnson et al. (1999) incluem a maturidade do solo. Não tivemos acesso a nenhum coeficiente publicado, por isso o {{model}} deixa a maturidade de fora. O mapa de maturidade óptica (OMAT) aparece como uma camada separada, só para contexto.

**Passo 6. Sinalizações.**
- Valores acima de 18 ppb seriam marcados como extrapolação, e nenhum solo bruto medido passa disso [S58]. Com o {{model}}, nenhuma célula chega lá.
- Acima de {{maxLat}}° de latitude, todas as camadas de hélio-3 ficam vazias: nas grades, nos GeoTIFFs, nos blocos do mapa e nos downloads. Os mapas de titânio da Kaguya param ali, não há amostras e ninguém sabe se o solo polar muito frio retém hélio extra (seção 8). Os totais são para a Lua abaixo de {{maxLat}}°.

### 3. Dados de entrada

A grade de análise é de 0,25° (1.440 × 720 células), em projeção cilíndrica simples, sobre a esfera lunar da IAU de raio 1.737,4 km, com longitude positiva para leste de -180° a 180°. Uma célula tem cerca de 7,6 km de lado no equador.

| Dado de entrada | Conjunto de dados | Resolução nativa e cobertura | Crédito |
|---|---|---|---|
| TiO₂ % em massa (entrada do He-3) | TiO₂ do Multiband Imager da Kaguya, Yang et al. (2023), figshare 24081438 [S55] | 59 m, lido em 237 m, de 65° S a 65° N | Yang et al.; JAXA/SELENE |
| TiO₂ % em massa (entrada do He-3) | TiO₂ do Multiband Imager da Kaguya, Zhang et al. (2023), Zenodo 7264329 [S56] | 59 m, lido em 237 m, de 65° S a 65° N | Zhang et al.; JAXA/SELENE |
| TiO₂ % em massa (só preenchimento das lacunas entre órbitas) | Conjunto de seis produtos de TiO₂: os dois acima, LROC WAC (Sato et al. 2017) [S26], Lunar Prospector (Prettyman et al. 2006) [S28], Clementine e a feição de Christiansen do Diviner | 0,25° | veja o README da versão |
| TiO₂ % em massa (camada de titânio mostrada no mapa) | LROC WAC TiO₂ (Sato et al. 2017) [S26]. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/ | 400 m, de 70° S a 70° N | NASA/GSFC/Arizona State University |
| FeO e maturidade (camadas de contexto) | FeO e maturidade óptica do Multiband Imager da Kaguya (Lemelin et al.) [S27]. https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/ | 0,25°, de 50° S a 50° N | JAXA/SELENE; hospedado pelo USGS Astrogeology |
| Mapa de base | Mosaico global LROC WAC, 64 pixels por grau [S30] | cerca de 474 m, global | NASA/GSFC/Arizona State University |
| Altitude, declive | Registro de dados em grade do LOLA, LDEM_64 [S29] | cerca de 474 m, global | Equipe científica do LOLA, NASA/GSFC |
| Luz solar, sombra permanente | Mapas de iluminação média e de regiões permanentemente sombreadas do LOLA (Mazarico et al. 2011) [S31]. https://imbrium.mit.edu/EXTRAS/ILLUMINATION/ | fonte de 240 m, com média para cerca de 950 m, acima de 65° de latitude | NASA/GSFC |
| Temperatura | Máxima e mínima bolométricas do Diviner (Williams et al. 2017) [S45] | 0,5°, global | NASA/GSFC/UCLA |
| Valores de calibração | Análises publicadas de ³He em solo bruto, estação por estação (seção 5) [S58] | pontual | veja a seção 5 |

**Produto de detalhe do lado visível (he3_fine).** Um segundo mapa de hélio-3 usa o mesmo modelo ({{model}}, os mesmos coeficientes, sem novo ajuste) com a média do titânio da Kaguya em cerca de 400 m (1/76°), em vez de 0,25°. Ele cobre de 60° S a 60° N e de 90° O a 90° L, os mares do lado visível para onde olham as empresas lunares. O recorte não tem máscara de mares, então as terras altas dentro dele também são calculadas. O atlas o desenha quando você aproxima o mapa ali. Os relatórios e a triagem de locais continuam tirando os números da grade de 0,25°. A média dele é de {{fine.mean}} ppb. Com a média refeita em células de 0,25°, ele bate com a grade publicada com diferença de até 0,5 ppb em {{fine.share}}% das células. Ele pode ser baixado à parte na página de dados (he3_fine e suas camadas de faixa), fora do zip por causa do tamanho. Seus limites:

- A incerteza não é menor. A faixa continua sendo a do {{model}}, com o piso de {{floor}} ppb; a incerteza do titânio é de {{sigTFine}}% em massa nessa escala. Um pixel de 400 m não tem um erro de 400 m.
- O ajuste usou médias por estação. Aplicá-lo a pixels de 400 m supõe que o hélio-3 acompanha o titânio do mesmo jeito nas duas escalas; nada testa isso ainda.
- Não há termo de maturidade, então crateras recentes, que guardam menos hélio, não são penalizadas. Em 400 m isso pesa mais do que em 7,6 km.
- Valores acima de 18 ppb são extrapolação, como no mapa principal. Um pixel isolado muito claro é mais provavelmente um erro do mapa de titânio do que um solo rico.
- A verificação na Chang'e-6 do mapa de 0,25° vale sem mudança.

### 4. Da concentração ao inventário

Os testemunhos de sondagem das Apollo mostram os gases implantados em níveis mais ou menos constantes nos 2 a 3 m superiores, porque pequenos impactos não param de revolver o solo [S1, S2]. Todos os projetos de mineração publicados também trabalham até 3 m [S22, S34]. Para o inventário, o atlas usa:

```
I [g/m²] = C [ppb] × 1e-9 × ρ × d
ρ = 1660 kg/m³ (Carrier et al. 1991, via Crawford 2015) [S33, S1]
d = 3 m
```

Isso dá cerca de 5 mg/m² por ppb (5 kg por km² por ppb). Na mediana do Mar da Tranquilidade ({{med.tranq}} ppb), são cerca de {{kg.tranq}} kg por km²; com 20 ppb, as maiores estimativas publicadas por modelos [S1, S5], são cerca de 100 kg por km².

**Resultados ({{model}}, 3 m superiores).**

| Área | Mediana de ³He (ppb) | Solo medido na área (ppb) |
|---|---|---|
| Mar da Tranquilidade | {{med.tranq}} | Apollo 11: {{s.a11.m}}, média dos solos brutos [S58] |
| Oeste do Oceano das Tempestades | {{med.proc}} | Chang'e-5: 3,7 e 11,2, dois estudos [S32, S49] |
| Terras altas do lado oculto | {{med.far}} | nenhum |

Total até 3 m para a Lua abaixo de {{maxLat}}° de latitude, somado nas camadas baixa, central e alta: cerca de {{t.low}} t na baixa, {{t.central}} t na central e {{t.high}} t na alta. Para comparação, Fa e Jin (2007) dão cerca de 650.000 t para a Lua inteira [S5]. Acima de {{maxLat}}° o mapa não tem estimativa, então não dá nenhum total ali.

- **O total central depende da relação.** Com as relações defensáveis da seção 2, o total central vai de {{t.rangeLo}} t (entre locais, o mapa central) a {{t.rangeHi}} t (dentro dos locais); só as médias dos locais dão {{t.siteOls}} t.
- **Deixando um local de fora por vez,** o total central vai de {{t.lsoLo}} a {{t.lsoHi}} t com a relação central e de {{t.lsoRemlLo}} a {{t.lsoRemlHi}} t com a relação dentro dos locais. Seis locais das Apollo não fixam um total global com mais precisão do que isso, e essas dispersões não incluem os erros dos mapas de titânio.
- **Baixa e alta são somas do extremo de cada célula,** então não são a faixa do total: elas põem todas as células no seu extremo de 5% ou de 95% ao mesmo tempo.
- Cerca de {{highland}}% do total central fica em células de baixo titânio (TiO₂ abaixo de 2% em massa, sobretudo terras altas). Ali o valor depende principalmente do intercepto do ajuste.
- O total baixo depende do piso de {{floor}} ppb (seção 2, passo 4): o piso responde por {{floorShare}}% dele. Sem piso, o total baixo seria de cerca de {{t.lowNoFloor}} t.

Escolhas que mudam o total:
- Uma densidade que varia com a profundidade (perfil de Carrier) dá 5.440 kg por m² de coluna até 3 m, em vez de 4.980, cerca de 9% a mais [S33].
- O regolito completo é mais espesso que 3 m: cerca de 4 a 8 m nos mares (4,4 a 8,1 m) e cerca de 10 m nas terras altas [S23], ou cerca de 4 m e 6 m num mapa de 2026 baseado em crateras [S39]. Contar a profundidade completa aumentaria os totais, sobretudo nas terras altas.

É por isso que os totais globais publicados diferem em cerca de quatro vezes (seção 7). O atlas informa totais só até 3 m, e diz isso.

### 5. Calibração e validação

**Dados.** Para cada local das Apollo, o valor medido é a média das análises publicadas de solo bruto de superfície e de trincheira, estação por estação, e depois a média entre as estações (chamamos isso de T\*v2) [S58]. Ficam de fora testemunhos de sondagem, frações por tamanho de grão, separados minerais e linhas de médias, e também uma análise da Apollo 11 impressa sem a correção de discriminação. A Luna 20 usa a única análise de solo bruto publicada (Eugster et al. 1975) [S57]. A Luna 16 e a Luna 24 mantêm os valores compilados por Slyuta et al. (2007), porque não há outro valor de solo bruto [S23]. Cada local tem a sua própria incerteza de medição, σ_truth. O valor do mapa num local é o modelo com média sobre as mesmas estações, para que mapa e medição cubram o mesmo terreno. Uma célula de 0,25° do he3.tif para download cobre uma área maior e pode diferir (Apollo 11: {{a11.cell}} ppb na sua célula, {{s.a11.c}} aqui).

**Por que os valores medidos mudaram.** As versões anteriores eram avaliadas com Slyuta et al. (2007), uma seleção compilada de estudos anteriores. Para seis locais das Apollo e para a Luna 20, esses valores não são médias de solo bruto; na Apollo 11, o valor de 15,1 ppb fica acima de 10 das 11 análises de solo bruto do solo 10084.

| Local | Valor antigo (Slyuta 2007) | Média de solo bruto, T\*v2 (ppb) | σ_truth (ppb) |
|---|---|---|---|
| Apollo 11 | {{s.a11.old}} | {{s.a11.m}} | {{s.a11.sig}} |
| Apollo 12 | {{s.a12.old}} | {{s.a12.m}} | {{s.a12.sig}} |
| Apollo 14 | {{s.a14.old}} | {{s.a14.m}} | {{s.a14.sig}} |
| Apollo 15 | {{s.a15.old}} | {{s.a15.m}} | {{s.a15.sig}} |
| Apollo 16 | {{s.a16.old}} | {{s.a16.m}} | {{s.a16.sig}} |
| Apollo 17 | {{s.a17.old}} | {{s.a17.m}} | {{s.a17.sig}} |
| Luna 16 | {{s.l16.old}} | {{s.l16.m}} (Slyuta, sem mudança) | {{s.l16.sig}} |
| Luna 20 | {{s.l20.old}} | {{s.l20.m}} (Eugster et al. 1975, uma análise) | {{s.l20.sig}} |
| Luna 24 | {{s.l24.old}} | {{s.l24.m}} (Slyuta, sem mudança) | {{s.l24.sig}} |
| Chang'e-6 (teste, nunca ajustada) | {{s.ce6.old}} | {{s.ce6.m}} | {{s.ce6.sig}} |

Apollo 12, 14 e 15 se apoiam em poucos solos ou num só laboratório.

**O mapa diante dos {{fitN}} locais ({{model}}, como publicado).**

| Local | ³He medido (ppb) | Mapa, valor central (ppb) | Faixa do mapa (ppb) | TiO₂ do mapa (% em massa) | Dentro da faixa? |
|---|---|---|---|---|---|
| Apollo 11 | {{s.a11.m}} | {{s.a11.c}} | {{s.a11.lo}} a {{s.a11.hi}} | {{s.a11.ti}} | sim |
| Apollo 12 | {{s.a12.m}} | {{s.a12.c}} | {{s.a12.lo}} a {{s.a12.hi}} | {{s.a12.ti}} | sim |
| Apollo 14 | {{s.a14.m}} | {{s.a14.c}} | {{s.a14.lo}} a {{s.a14.hi}} | {{s.a14.ti}} | sim |
| Apollo 15 | {{s.a15.m}} | {{s.a15.c}} | {{s.a15.lo}} a {{s.a15.hi}} | {{s.a15.ti}} | sim |
| Apollo 16 | {{s.a16.m}} | {{s.a16.c}} | {{s.a16.lo}} a {{s.a16.hi}} | {{s.a16.ti}} | sim |
| Apollo 17 | {{s.a17.m}} | {{s.a17.c}} | {{s.a17.lo}} a {{s.a17.hi}} | {{s.a17.ti}} | sim |
| Luna 16 | {{s.l16.m}} | {{s.l16.c}} | {{s.l16.lo}} a {{s.l16.hi}} | {{s.l16.ti}} | sim |
| Luna 20 | {{s.l20.m}} | {{s.l20.c}} | {{s.l20.lo}} a {{s.l20.hi}} | {{s.l20.ti}} | sim |
| Luna 24 | {{s.l24.m}} | {{s.l24.c}} | {{s.l24.lo}} a {{s.l24.hi}} | {{s.l24.ti}} | sim |

Os locais das Apollo estão no ajuste, então este não é o teste justo. O teste justo é o de deixar um local de fora, logo abaixo.

**O {{prevModel}}, avaliado com os novos valores.** O valor do mapa é o do {{prevModel}} como publicado, então só o valor medido muda. O {{prevModel}} foi ajustado com os valores antigos, que eram altos demais nos locais de mar; com as médias de solo bruto, ele marca alto em quase todo lugar. Nesta seção, os erros com sinal são o valor do mapa menos o medido; o placar usa o medido menos o do mapa.

| Local | Mapa do {{prevModel}} (ppb) | Erro com o valor antigo | Erro com o valor novo |
|---|---|---|---|
| Apollo 11 | {{p.s.a11.c}} | {{p.eOld.a11}} | {{p.e.a11}} |
| Apollo 12 | {{p.s.a12.c}} | {{p.eOld.a12}} | {{p.e.a12}} |
| Apollo 14 | {{p.s.a14.c}} | {{p.eOld.a14}} | {{p.e.a14}} |
| Apollo 15 | {{p.s.a15.c}} | {{p.eOld.a15}} | {{p.e.a15}} |
| Apollo 16 | {{p.s.a16.c}} | {{p.eOld.a16}} | {{p.e.a16}} |
| Apollo 17 | {{p.s.a17.c}} | {{p.eOld.a17}} | {{p.e.a17}} |
| Luna 16 | {{p.s.l16.c}} | {{p.eOld.l16}} | {{p.e.l16}} |
| Luna 20 | {{p.s.l20.c}} | {{p.eOld.l20}} | {{p.e.l20}} |
| Luna 24 | {{p.s.l24.c}} | {{p.eOld.l24}} | {{p.e.l24}} |
| Chang'e-6 | {{p.s.ce6.c}} | {{p.eOld.ce6}} | {{p.e.ce6}} |

**Deixar um local de fora.** Cada um dos {{fitN}} locais de pouso é previsto por um ajuste sem ele, com todas as larguras reajustadas; a Chang'e-5 e a Chang'e-6 nunca entram no ajuste. A nota é a pontuação média de intervalo no nível de 90% (Gneiting e Raftery 2007: largura mais 20 vezes qualquer erro fora da faixa; quanto menor, melhor) nos {{fitN}} locais e na Chang'e-6, com cada faixa ampliada pelo σ_truth do local, para que um valor medido impreciso não conte como erro. As regras e o teste foram registrados no repositório antes da rodada.

| Modelo, produto de 0,25° | Erro, deixando um local de fora | Pontuação de intervalo, 10 testes | O mesmo, sem a Chang'e-6 | Erro na Chang'e-6, mapa menos medido |
|---|---|---|---|---|
| {{model}} | {{looB}} ppb | {{score}} | {{score9}} | {{ce6.err}} ppb |
| {{prevModel}}, como publicado | {{p.loo}} ppb | {{p.score}} | {{p.score9}} | {{p.ce6.err}} ppb |
| Fórmula do {{prevModel}} reajustada com os novos valores | {{rf.loo}} ppb | {{rf.score}} | {{rf.score9}} | fora da sua faixa |

No produto de 400 m do lado visível, a pontuação de intervalo é {{scoreFine}} ({{score9Fine}} sem a Chang'e-6).

**Quanta certeza temos.**
- **O ganho sobre o {{prevModel}} é claro.** Avaliado do mesmo jeito com os novos valores, o {{model}} é melhor em todos os resumos: um erro menor quando cada local fica de fora ({{looB}} contra {{p.loo}} ppb), uma pontuação de intervalo melhor ({{score}} contra {{p.score}}) e um erro muito menor na Chang'e-6 ({{ce6.err}} contra {{p.ce6.err}} ppb).
- **O ganho sobre um reajuste do {{prevModel}} depende da Chang'e-6.** Só nos {{fitN}} locais das Apollo e Luna, o reajuste pontua melhor que o {{model}} em 0,25° ({{rf.score9}} contra {{score9}}). O {{model}} fica na frente ({{score}} contra {{rf.score}}, uma margem de {{margin}}) só porque a faixa do reajuste na Chang'e-6 não contém a medição. O produto de 400 m do lado visível do {{model}} marca {{scoreFine}} com a Chang'e-6 e {{score9Fine}} sem ela, à frente das pontuações do reajuste em 0,25° ({{rf.score}} e {{rf.score9}}).
- **Os mapas de titânio aprenderam com esses locais.** Os dois mapas da Kaguya foram treinados com solos das Apollo e Luna trazidos à Terra, então os testes nos {{fitN}} locais não são independentes quanto ao titânio, e as notas acima favorecem o modelo. A Chang'e-6 é o único teste limpo, e é um ponto só.
- **Nove locais não bastam para mostrar que uma faixa de 90% é mesmo de 90%.** Sem a incerteza de medição, a faixa contém {{cov.ns}} de {{cov.nsN}} locais em 0,25° e {{cov.fineNs}} de {{cov.fineNsN}} no detalhe de 400 m. Nove em nove é compatível com qualquer faixa que acerte de verdade entre cerca de 66% e 100% das vezes. A dispersão entre locais τ se apoia em {{fitSites}} locais.
- **A faixa da Chang'e-6 tem duas versões.** O mapa publica ali de {{s.ce6.lo}} a {{s.ce6.hi}} ppb. Para a avaliação, ampliamos a faixa pela incerteza da própria medição ({{ce6.sig}} ppb), o que dá de {{ce6.sLo}} a {{ce6.sHi}} ppb. O intervalo mais largo só é usado na avaliação.
- **Sem o vidro laranja da Apollo 17.** Refazer o ajuste sem o solo de vidro vulcânico laranja 74220 leva à mesma escolha e ao mesmo resultado: pontuação de intervalo {{shorty.score}}, total central de {{t.shorty}} t ({{t.shorty}} a {{t.shortyHi}} t entre as relações).

**O que isso quer dizer, em palavras simples.**
- Deixando-os fora do ajuste, o mapa erra em cerca de {{looB1}} ppb nos {{fitN}} locais de pouso. Na Chang'e-6, o único local novo que podemos avaliar, ele erra em {{e.ce6}} ppb.
- Os {{fitN}} locais estão todos no lado visível, em latitudes baixas a médias, e a maioria em mares. Nada calibra o lado oculto nem os polos.
- O mapa compara uma média sobre as estações de um local de pouso com alguns gramas de cada estação.
- Os valores em solo bruto escondem fortes efeitos do tamanho dos grãos. A maior parte do hélio está em grãos menores que 100 µm. Num solo da Apollo 17, o ³He cai de 8,8 ppb na fração mais fina para 1,0 ppb nos grãos grossos [S24].
- Um geólogo do programa Apollo argumentou que as amostras perderam hélio durante a coleta e o armazenamento, o que deixaria os valores de laboratório baixos demais, talvez em até 40% [S1]. Ninguém mediu essa perda. Se ela for real, a calibração e todos os valores do mapa também estão baixos demais.

**Fora do ajuste.** Os solos da Chang'e-5 (Oceano das Tempestades, 2020) e da Chang'e-6 (lado oculto, 2024) não entram no ajuste e servem de verificação independente (seção 12) [S32, S46, S49]. A Chang'e-5 também não é avaliada, porque Zhang et al. (2023) treinaram o seu mapa de titânio com ela. Incluir qualquer uma delas no ajuste criaria uma nova versão do modelo.

### 6. Resolução

- Grade de análise: 0,25° (cerca de 7,6 km no equador).
- Detalhe do lado visível: cerca de 400 m, com a mesma fórmula (seção 3).
- O detalhe real é mais grosseiro que os pixels: um modelo ajustado em médias por estação de {{fitSites}} locais não consegue resolver variações locais. Leia o mapa na escala de uma planície de lava, não de uma cratera.

### 7. Incerteza

- A faixa mostrada é o valor central mais e menos 1,645 vez s em cada célula, onde s combina a dispersão das médias dos locais, a incerteza da reta ajustada, a incerteza do titânio e a distância até a relação alternativa, com piso de {{floor}} ppb (seção 2, passo 4).
- **Que probabilidade ela tem.** Ela é construída como uma faixa de 90%. Deixando um local de pouso por vez fora do ajuste, {{cov.cal}} de {{cov.calN}} ficaram dentro dela, e a Chang'e-6 também. Nove locais e um local novo são poucos demais para dizer se ela acerta 90% das vezes.
- Ela não inclui a possível perda de hélio das amostras (valores de laboratório baixos demais, talvez em até 40%) nem os erros dos mapas de titânio que o seu treinamento esconde. Como avaliação grosseira, e não como intervalo calculado, os valores nos mares podem errar em cerca de metade, e os das terras altas por um fator de dois ou mais.
- Os totais globais publicados variam em cerca de quatro vezes, principalmente por causa das escolhas de profundidade e densidade: cerca de 650.000 a 660.000 t (Fa e Jin 2007 e 2010) [S5, S6], cerca de 1 milhão de t (Wittenberg et al. 1986) [S4] e cerca de 2,5 milhões de t (Slyuta et al. 2007, com 87% disso em solo espesso das terras altas, contando de 4,4 a 10,1 m de regolito com 1.900 a 2.000 kg/m³) [S23]. Nosso total central de {{t.central}} t ({{t.rangeLo}} a {{t.rangeHi}} t entre as relações; baixa de {{t.low}} t, alta de {{t.high}} t) conta só os 3 m superiores abaixo de {{maxLat}}° de latitude e não é diretamente comparável com totais da Lua inteira em profundidade completa.

### 8. Limitações

1. **Os polos são desconhecidos.** Alguns autores argumentam que o solo polar muito frio poderia reter o dobro de hélio ou mais (até cerca de 44 ppb numa estimativa teórica sem referência, de hélio fracamente ligado) [S23]; Crawford (2015) afirma que isso "is not currently known" (ainda não se sabe) [S1]. Procuramos na literatura de 2015 a 2026 um valor medido do hélio retido em solo frio ou sombreado e não encontramos nenhum que pudéssemos usar como limite. Os mapas de titânio que usamos também terminam em {{maxLat}}°. Por isso todas as camadas de hélio-3 ficam vazias acima de {{maxLat}}°. Uma camada polar precisa de uma medição de hélio em solo polar ou frio, feita por um módulo de pouso que aqueça o solo ou em amostras polares trazidas à Terra.
2. **A latitude quase não foi testada.** Os {{fitN}} locais de pouso ficam todos a menos de 27° do equador. A Chang'e-6, a 41,6° S, fica dentro da faixa. O modelo supõe que a retenção de hélio-3 não muda com a latitude até {{maxLat}}°. Nenhuma amostra que possamos avaliar testa isso além de cerca de 42°.
3. **Os melhores pontos não têm amostras.** Os maiores valores centrais estão em lugares sem amostras.
4. **O titânio faz as vezes da ilmenita.** Solo vítreo e rico em titânio pode guardar pouco hélio: o solo laranja da Apollo 17, vidro vulcânico quase sem ilmenita solta e com pouquíssima exposição [S63], tem 8,6% em massa de TiO₂, mas só 1,1 ppb na fração mais fina [S24]. Trabalhos com a Chang'e-5 encontraram hélio preso em bolhas nas bordas vítreas de grãos de ilmenita [S13].
5. **Os mapas de titânio são treinados com os mesmos solos.** Os erros deles nos locais de pouso são menores do que em outros lugares, então os testes da seção 5 são otimistas.
6. **Sem termo de maturidade.** Material ejetado de crateras recentes provavelmente tem menos hélio do que o mapa mostra.
7. **Concentração não é reserva.** O mapa mostra o que pode estar no solo, não o que poderia ser recuperado ou vendido. As ferramentas de cenário (seções 9 e 10) são cenários sob premissas.
8. **O retrato é estático.** O modelo não simula a perda de hélio ao longo do tempo.
9. **O mapa tem listras tênues.** Os mapas de titânio da Kaguya trazem listras tênues de norte a sul, separadas por cerca de 1,1°, a distância entre uma órbita e a seguinte. Nosso mapa as mantém. Nas planícies do oeste, elas mudam a estimativa em no máximo cerca de 0,3 ppb, para mais ou para menos, muito menos que a largura da faixa.

### 9. Pontuação de prospecção

A pontuação de prospecção classifica lugares sob premissas declaradas, de 0 a 100. Não é uma estimativa de recurso; um recurso mineral classificado exige amostragem no terreno. Todos os pesos podem ser editados, e o link os codifica para que um mapa compartilhado possa ser reproduzido.

**Não validada.** A pontuação classifica lugares sob as premissas do modelo. Nenhuma medição testou essa classificação. As células de análise de 0,25° (cerca de 7,6 km) servem só para reconhecimento.

**Filtros.** Um lugar fica sem pontuação se qualquer uma destas condições for verdadeira (quando a camada existe): menos de 20% do círculo é trabalhável (declive de no máximo 10°; onde essa parcela não existe, declive médio acima de 15°), rochas cobrindo mais de 5% da superfície, regolito com menos de 1 m (este filtro nunca dispara: a espessura modelada é de pelo menos 2,5 m em toda parte). Também não há pontuação onde o ³He não é estimado (acima de {{maxLat}}° de latitude e nas células das lacunas deixadas vazias): os outros fatores não substituem o teor.

**Fatores.** Cada fator vira um número de 0 a 1 por meio de uma rampa linear limitada, `s = clamp((x - x0) / (x1 - x0), 0, 1)`.

| Fator | Dado de entrada | Nota 0 em | Nota 1 em | Peso padrão | Por quê |
|---|---|---|---|---|---|
| Teor | ³He central do {{model}} (ppb) | 3 ppb | 18 ppb | 35 | A produção cresce junto com o teor; 18 ppb fica acima de todo solo bruto medido, e acima disso é extrapolação |
| Profundidade lavrável | min(espessura do regolito, 3 m), camada modelada de regolito (Rajšić et al. 2026) [S39] | 1 m | 3 m | 0 | Os projetos escavam até 3 m [S22, S34]. A espessura modelada é de pelo menos 2,5 m em toda parte, então o fator daria de 0,75 a 1 em qualquer lugar e não distingue lugares: peso 0 |
| Terreno | a menor entre a nota de área trabalhável (parcela do círculo com declive de no máximo 10°, a partir de pixels de 237 m do LOLA: 30% dá 0, 90% dá 1) e a nota de rochas (cobertura de rochas do Diviner: 0,5% ou menos dá 1, 2% ou mais dá 0) [S29, S54] | | | 30 | Um lugar rico, mas acidentado, não é um prospecto; usar a menor nota impede que um lugar plano, mas cheio de rochas, pontue bem. Uma média de célula acima de 2% de rochas indica material ejetado recente em algum ponto da célula |
| Amostra medida por perto | qualidade do dado de ³He (titânio da Kaguya 1, preenchimento pelo conjunto 0,5) × distância até o local mais próximo com ³He medido (1 até 100 km, caindo para 0,3 a 1.500 km ou mais) | | | 10 | Lugares longe de qualquer solo medido, ou no preenchimento mais grosseiro, valem menos; o fator não sobe com o teor |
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
| Teor C | valor central do {{model}} no local | seção 2 |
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

**O que uma máquina de 100 t/h produz** (só de dia, valores padrão): cerca de 2,0 kg por ano com {{med.tranq}} ppb, a mediana do Mar da Tranquilidade, 2,7 kg com 10 ppb e 5,4 kg com 20 ppb. Para dar escala, 10.000 litros por ano, a maior compra anunciada, são cerca de 1,35 kg.

**Não incluído.** Custo de lançamento e entrega, desgaste e reparo das máquinas, operação noturna, poeira lunar, e a energia e o custo de enviar o produto para a Terra. A liberação mecânica (moagem ou agitação no lugar do aquecimento) não é modelada: funcionou em laboratório com simulante implantado com hélio, mas não foi demonstrada em solo lunar real [S22].


### 11. Reprodutibilidade

- O código (pipeline, conjunto de dados de calibração e scripts) e as notas de pesquisa por trás de cada versão são públicos em https://github.com/no-donut-for-you/lunar-he3 . Cada grade publicada traz no seu manifesto o id do modelo ({{model}}) e seus dados de entrada, e esta página dá as fórmulas, os coeficientes e os valores dos locais necessários para recalcular o mapa central a partir dos mapas de entrada públicos.
- Antes de o {{model}} ser calculado, suas regras e o teste que ele precisava passar foram escritos e registrados no repositório; o resultado foi registrado depois, qualquer que fosse. As versões anteriores continuam disponíveis para download sem mudanças (seção 13).
- Qualquer mudança nos coeficientes, nos dados de entrada ou na tabela de calibração gera uma nova versão do modelo e uma nota datada dizendo o que mudou e por quê. Uma mudança só nos arquivos de dados, como deixar células vazias, gera uma nova versão de dados (agora a {{dataset}}) do mesmo modelo.

### 12. O que mudaria este mapa

**Verificações independentes.** Dois solos lunares ficaram fora do ajuste e servem de teste. O ³He deles vem das quantidades de ⁴He e das razões ³He/⁴He publicadas.

| Local | ³He medido (ppb) | Central do mapa (ppb) | Faixa do mapa (ppb) | Dentro da faixa? |
|---|---|---|---|---|
| Chang'e-5 (2020, Oceano das Tempestades), Li et al. 2023 | 3,74 (2,53 a 4,56) | {{s.ce5.c}} | {{s.ce5.lo}} a {{s.ce5.hi}} | não avaliada |
| Chang'e-5, Zhang et al. 2024 | 11,2 (cerca de 10,1 a 12,3) | {{s.ce5.c}} | {{s.ce5.lo}} a {{s.ce5.hi}} | não avaliada |
| Chang'e-6 (2024, lado oculto), Zhang et al. 2026 | {{s.ce6.m}} (σ_truth {{ce6.sig}}) | {{s.ce6.c}} | {{s.ce6.lo}} a {{s.ce6.hi}} | sim |

Na Chang'e-6, o mapa marca {{s.ce6.c}} ppb contra {{s.ce6.m}} medidos, dentro da faixa mostrada [S46]; o {{prevModel}} marcava {{p.s.ce6.c}} ppb ali. Na Chang'e-5, as duas medições publicadas discordam em cerca de três vezes: 3,7 ppb (Li et al. 2023) e 11,2 ppb (Zhang et al. 2024), ambas em solo bruto medido do mesmo jeito, em porções diferentes coletadas com a pá [S32, S49]. **Como a Chang'e-5 é contada em todo este site.** Um local com dois valores publicados. Nós a contamos uma vez e não a avaliamos, nem dentro nem fora, até que uma terceira medição decida qual valor vale. Ela também não é um teste limpo do {{model}}, porque Zhang et al. (2023) treinaram o seu mapa de titânio com solos da Chang'e-5. Os {{s.ce5.c}} ppb do mapa ficam entre os dois valores.

**Vento solar no lado oculto.** Zhang et al. (2026) encontram na Chang'e-6 cerca de 2,5 vezes menos hélio que no solo da Chang'e-5 medido no mesmo laboratório, com cerca de 2,8 vezes menos ilmenita, e relatam que a ilmenita tem um papel crucial na quantidade de hélio que o solo guarda [S46, S49]. Que o lado oculto não mostra nenhum ganho com o vento solar a mais é leitura nossa desses números, e é por isso que o mapa não tem termo de vento solar para o lado oculto desde o {{prevModel}}.

**Um teste em que o mapa não vai bem.** Medido no mesmo laboratório, o solo da Chang'e-5 tem cerca de {{ce56.lab}} vezes o hélio do solo da Chang'e-6. Nosso mapa dá cerca de {{ce56.map}} vezes ({{s.ce5.c}} contra {{s.ce6.c}} ppb). O mapa mostra menos contraste entre esses dois solos do que as medições.

Acrescentar a maturidade do solo (OMAT, da Kaguya) como segunda pista não ajudou quando foi testado numa versão anterior: como termo linear, ela elevou o erro de validação. Leia os valores altos em planícies de lava jovens com isso em mente.

**O que pode mudá-lo a seguir.**

- Instrumentos em módulos de pouso que aquecem o solo e medem o gás liberado. O espectrômetro de massa MSOLO, da NASA, reservado pela Magna Petra num módulo de pouso da ispace (agora na Missão 4 ou posterior, prevista para 2029), e a carga útil de extração da Interlune, financiada pela NASA, prevista para um módulo de pouso comercial em 2028 [S47, S53]. Dados de solo aquecido também testariam a curva de liberação e o fator de captura (seção 10).
- Valores de hélio-3 medidos em laboratório em amostras trazidas à Terra: mais solo da Chang'e-5 e da Chang'e-6 e futuras missões de retorno de amostras. A Chang'e-7 e a Chang'e-8 não trazem solo de volta.
- Mais análises de solo bruto nas Apollo 12, 14 e 15 e nas Luna 16 e 24, onde o valor medido se apoia em poucos solos.

O que não vai testá-lo: a Griffin-1 (não antes de janeiro de 2027) pousa perto do polo sul, dentro da área acima de {{maxLat}}° onde o mapa não dá nenhuma estimativa de hélio-3. E câmeras, em órbita ou num rover, como a da Interlune na Griffin-1, leem o titânio, a pista do próprio modelo, e a maturidade do solo, então suas estimativas não conseguem verificar um mapa feito a partir do titânio [S47].

Cada nova medição é comparada com o mapa publicado, e qualquer mudança no modelo gera uma nova versão (seção 11).

### 13. O que mudou no {{model}}

O {{model}} ({{modelDate}}) substitui o {{prevModel}} ({{prevDate}}). As regras foram escritas e registradas no repositório antes da rodada, assim como o teste que ele precisava passar contra o {{prevModel}} e contra um reajuste do {{prevModel}} com os novos valores (seção 5). O que mudou, e por quê:

- **Os valores medidos com que comparamos.** Médias de solo bruto por local (T\*v2) no lugar dos valores compilados por Slyuta et al. (2007), que em seis locais das Apollo e na Luna 20 não são médias de solo bruto. A Luna 16 e a Luna 24 mantêm os valores de Slyuta. Cada local agora tem a sua própria incerteza de medição, e os erros do {{prevModel}} foram recalculados com os novos valores (seção 5).
- **Uma relação ajustada entre locais.** He-3 = {{fx.c0}} + {{fx.c1}} × TiO₂, ajustada em {{fitSoils}} solos brutos de {{fitSites}} locais das Apollo, para que a inclinação venha das diferenças entre locais. O ajuste dentro dos locais ({{fx.r0}} + {{fx.r1}} × TiO₂) é a alternativa declarada e amplia a faixa onde os dois discordam.
- **Um novo mapa de titânio.** A média de dois mapas do Multiband Imager da Kaguya (Yang et al. 2023; Zhang et al. 2023), no lugar da mistura de LROC WAC e Lunar Prospector. Os dois foram treinados com solos das Apollo e Luna, então os testes nos locais são otimistas (seção 5).
- **Valores mais baixos nos mares e mais altos nas terras altas do lado oculto.** A mediana das terras altas do lado oculto vai de {{p.med.far}} para {{med.far}} ppb. Na Chang'e-6, o valor central cai de {{p.s.ce6.c}} para {{s.ce6.c2}} ppb ({{s.ce6.m}} medidos), e a faixa ali, de {{s.ce6.lo}} a {{s.ce6.hi}} ppb, agora contém a medição. As faixas são mais estreitas no geral.
- **O total fica mais ou menos igual.** Central de {{t.central}} t contra {{p.t.central}} t do {{prevModel}} na mesma área, publicado com a sua faixa entre as relações, de {{t.rangeLo}} a {{t.rangeHi}} t. O total alto cai de {{p.t.high}} para {{t.high}} t.
- **O piso** agora é a menor média por estação medida num local de pouso ({{floor}} ppb, Apollo 16, Estação 11), não uma suposição.
- **Detalhe do lado visível.** O mapa de 400 m também é feito com a nova fórmula, então seus valores mudaram junto.
- **O que não mudou.** O modelo continua sem termo de maturidade e sem termo de vento solar.

**Versão de dados {{dataset}} (22 de dezembro de 2026): o mesmo modelo num mapa menor.** A fórmula, os testes, as notas e todos os valores lidos dos mapas da Kaguya não mudaram. Dois grupos de células preenchidas agora estão vazios:

- **A banda de 65° a 70° de latitude.** Os mapas de titânio da Kaguya terminam em {{maxLat}}°. Dali em diante, os arquivos anteriores usavam o conjunto sem nenhum mapa da Kaguya. Os valores mais altos do mapa inteiro estavam ali, em solo das terras altas pobre em titânio, e nenhum solo trazido à Terra pode testá-los. Eles apareciam como pontinhos claros perto dos polos.
- **{{cut.cells}} células abaixo de {{maxLat}}°.** Nas lacunas entre as órbitas da Kaguya, um valor preenchido agora só fica se marcar no máximo {{cut.step}} ppb acima da célula de maior valor da Kaguya a até {{cut.window}}° de latitude e de longitude. As células retiradas marcavam até {{cut.top}} ppb, enquanto nenhuma célula da Kaguya dentro dessa distância passa de {{cut.around}}. As outras {{cut.kept}} das {{cut.filled}} células preenchidas continuam, com o código de qualidade 1.

A parte deixada de fora tinha cerca de {{cut.t}} t, então o total central vai de {{cut.before}} para {{t.central}} t. O mapa de 400 m do lado visível segue a mesma regra. Desta versão em diante, o modelo só muda quando uma nova medição ou uma revisão externa der motivo.

**Versões.**

| | {{model}} ({{modelDate}}) | {{prevModel}} ({{prevDate}}) |
|---|---|---|
| Valores medidos de comparação | médias de solo bruto por local (T\*v2) | Slyuta et al. (2007) |
| Relação central | entre locais, {{fx.c0}} + {{fx.c1}} × TiO₂ | só titânio, ajustada em 9 valores por local |
| Titânio de entrada | média do Multiband Imager da Kaguya | mistura de LROC WAC e Lunar Prospector |
| Faixa | central ± 1,645 s, piso de {{floor}} ppb | dispersão de três versões ampliada por uma largura fixa, piso de {{p.floor}} ppb |
| Acima de {{maxLat}}° de latitude | vazio em todas as camadas | valores até 70°, vazio acima disso |
| Erro deixando um local de fora, valores novos | {{looB}} ppb | {{p.loo}} ppb |
| Pontuação de intervalo, 10 testes, valores novos | {{score}} | {{p.score}} |
| Central na Chang'e-6 (medido {{s.ce6.m}}) | {{s.ce6.c2}} ppb, faixa de {{s.ce6.lo}} a {{s.ce6.hi}} | {{p.s.ce6.c}} ppb, faixa de {{p.s.ce6.lo}} a {{p.s.ce6.hi}} |
| Mediana do Mar da Tranquilidade | {{med.tranq}} ppb | {{p.med.tranq}} ppb |
| Total, 3 m superiores, abaixo de {{maxLat}}° (baixa, central, alta) | {{t.low}}, {{t.central}}, {{t.high}} t | {{p.t.low}}, {{p.t.central}}, {{p.t.high}} t |
| Arquivos | [downloads/lha-1.3.2](/downloads/lha-1.3.2/SHA256SUMS); versões de dados anteriores [1.3.1](/downloads/lha-1.3.1/SHA256SUMS) e [1.3](/downloads/lha-1.3/SHA256SUMS), mantidas sem mudança | [downloads/lha-1.2](/downloads/lha-1.2/SHA256SUMS) e [downloads/lha-1.1](/downloads/lha-1.1/SHA256SUMS), mantidos sem mudança |

O placar de previsões mantém todos os valores com que foi registrado. Os valores do {{model}} foram registrados como um segundo conjunto em 22 de dezembro de 2026, ao lado do primeiro, feito por um modelo anterior. Cada conjunto é avaliado como previsão do seu próprio modelo, e os valores de outras versões aparecem só para comparação.

## Fontes

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 a 167. https://doi.org/10.1177/0309133314567585 (preprint https://arxiv.org/abs/1410.6865)
- **S2** Fegley, B. e Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. Em *Resources of Near-Earth Space*, University of Arizona Press. Citado via S1.
- **S4** Wittenberg, L. J., Santarius, J. F. e Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 a 178. https://doi.org/10.13182/FST86-A24972
- **S5** Fa, W. e Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 a 23. https://doi.org/10.1016/j.icarus.2007.03.014
- **S6** Fa, W. e Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 a 4009. https://doi.org/10.1007/s11434-010-4198-9
- **S7** Johnson, J. R., Swindle, T. D. e Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 a 388. https://doi.org/10.1029/1998GL900305
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth's plasmasheet. *Annales Geophysicae* 25, 2037 a 2044. https://doi.org/10.5194/angeo-25-2037-2007
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. e Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 a 325. https://doi.org/10.1016/j.icarus.2016.08.012
- **S8** NASA Science (2008). The Moon and the magnetotail ("takes about six days to cross", ou seja, leva cerca de seis dias para atravessar). https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail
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
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Dados: Diviner rock abundance, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, com a correção de declive local de Bandfield et al. (2016).
- **S55** Yang, C. et al. (2023). *Nature Communications* 14, 7554. Mapas de elementos do Multiband Imager da Kaguya por aprendizado profundo. https://doi.org/10.1038/s41467-023-43358-0. Mapa de TiO₂ usado: a versão sem os solos da Chang'e-5, figshare https://doi.org/10.6084/m9.figshare.24081438
- **S56** Zhang, L. et al. (2023). *Icarus* 397, 115505. https://doi.org/10.1016/j.icarus.2023.115505. Mapa de TiO₂ do Multiband Imager da Kaguya, calibrado com solos das Apollo, das Luna e da Chang'e-5. Dados: https://doi.org/10.5281/zenodo.7264329
- **S57** Eugster, O. et al. (1975). Proceedings of the 6th Lunar Science Conference, 1989 a 2007. Solo bruto da Luna 20, uma alíquota: 2,33 ppb de ³He.
- **S58** Conjunto de dados de calibração por amostra do Helunar (2026): 685 análises de hélio publicadas, de 106 amostras, em 32 artigos, com estações, transcrição e correções, em data/calibration/ de https://github.com/no-donut-for-you/lunar-he3 . Química dos solos do Handbook of Lunar Soils (Morris et al. 1983, JSC 19069), https://www.lpi.usra.edu/lunar/samples/LunarSoils.pdf
- **S63** NASA Lunar Sample Compendium (Meyer, 2010), amostra 74220, o solo laranja da Apollo 17: de 66 a 84% de vidro laranja, de 7 a 29% de vidro preto, no máximo 0,3% de grãos de ilmenita e um índice de exposição (Is/FeO) de 1, extremamente imaturo. https://curator.jsc.nasa.gov/lunar/lsc/74220.pdf

# Helunar: painel de especialistas, memorando de decisão (2026-12-19)

Autor: diretor de produto e ciência. Base: 7 revisões independentes (ciência planetária, indústria espacial, divulgação científica, produto/UX, crescimento, cético, educação), mais verificação própria nos arquivos e no site ao vivo nos pontos em que os revisores discordam.

## 1) Veredito honesto em 3 frases

Faz sentido, mas ainda não para quem a gente imaginava: hoje o Helunar não é ferramenta de escolha de local para mineradoras, é a referência aberta mais honesta sobre hélio-3 lunar, com mapa baixável e faixa de erro em cada célula. Para professores, jornalistas e analistas que acompanham o mercado, já é útil. Para um cientista ou um investidor sério, ainda parece "bleh" por quatro motivos que dá para corrigir: site anônimo e sem contato, sem DOI nem código, um modelo central que os próprios dados preferem não usar e uma frase sobre Chang'e-5 que muda de um arquivo para outro.

## 2) Notas por especialista

| Especialista | Nota (0 a 10) | Veredito | Em uma linha |
|---|---|---|---|
| Ciência planetária | 6,0 | promissor, mas fraco | Honesto como explicação. Um parecerista não aceitaria como mapa de recurso: 9 pontos, e o modelo central (A) prevê pior que o mais simples (B). |
| Indústria espacial | 5,5 | promissor, mas fraco | Entra em apresentação para investidor, não serve para escolher local. Células de cerca de 7,6 km, sem contato para comprar. |
| Divulgação científica | 6,5 | promissor, mas fraco | O explicador mais honesto que leu. A notícia (já tem gente pagando por um gás que ninguém coletou) só aparece no capítulo 7. |
| Produto / UX | 7,0 | faz sentido | O momento "uau" chega em 2 cliques pelo atlas. A home esconde esse caminho atrás de uma Lua cinza. |
| Crescimento | 5,5 | promissor, mas fraco | O conteúdo tem substância. Falta tudo de distribuição: atlas que o Google não lê, compartilhamento genérico, nada que traga a pessoa de volta. |
| Cético | 4,5 | promissor, mas fraco | Uma reembalagem honesta de modelos de 1999 e 2007, e o mapa erra os dois testes independentes. |
| Educação | 7,0 | faz sentido | Usaria no próximo semestre. A fórmula é curta e o site mostra onde erra. Mas nada foi feito pensando no professor. |
| **Média** | **6,0** | | |

## 3) Onde concordam

### Forte (os 7 citam, de um jeito ou de outro)

- **A honestidade é o maior ativo.** Todos citam a frase "At Chang'e-6 it reads about 2.2 times the measured value" e a tabela de mapa contra amostra em /en/learn/. Até o cético põe isso em primeiro lugar.
- **Os dados existem e abrem.** O he3.tif tem 1440x720, Float32, CRS IAU_2015:30100 (dois revisores conferiram com gdalinfo), vem com SHA256SUMS e CITATION.cff, sob CC BY 4.0. Conferi: o zip responde HTTP 200 (33,6 MB).
- **O rastreador de mercado é a parte mais útil hoje.** Os eventos têm data, etiqueta (Verified, Reported, Unconfirmed) e 66 fontes. Três revisores conferiram o acordo da Bluefors no press release original: "up to 10,000 liters" por ano, de 2028 a 2037.
- **As contas fecham.** 5 kg por km² para cada ppb, 130 t de solo por grama, 24 t de carvão por grama, 10.000 L igual a cerca de 1,35 kg. Três revisores refizeram as contas e chegaram no mesmo resultado.
- **As fontes são reais.** Os DOIs principais resolvem: Fa e Jin 2007 (10.1016/j.icarus.2007.03.014), Johnson 1999 (10.1029/1998GL900305), Li 2023 (10.1038/s43247-023-00937-9), Zhang 2024 (10.1016/j.epsl.2024.118725), Zhang 2026 (10.1038/s41561-026-02042-w), Crawford 2015 (10.1177/0309133314567585).

### Fraco (5 ou mais revisores apontam o mesmo problema)

- **Site anônimo e sem contato.** Conferi ao vivo em /en/learn/about/: "Contact address coming at launch." O site está no ar desde hoje. Seis dos sete revisores citam.
- **Sem DOI, sem repositório, sem código no pacote.** Conferi: a página de dados não tem nenhum link para GitHub ou Zenodo. A pasta data/release/lha-1.1/ só tem os GeoTIFFs, README, CHANGELOG, CITATION.cff e SHA256SUMS. O projeto não tem remoto git. Mesmo assim, a seção 11 da metodologia diz "The model code is in the open pipeline (pipeline/he3_model.py)". Hoje essa frase não é verdade para quem está de fora.
- **Nada traz a pessoa de volta.** "Remind me before each date" está marcado "soon". Não tem RSS, nem e-mail, nem calendário.
- **A abertura não vende o produto.** A home abre com uma Lua cinza e uma frase sobre a natureza. O mapa colorido só aparece no capítulo 4, no atlas e na imagem de compartilhamento (og/en.png).
- **Os números são incertos demais para uma decisão.** O total vai de 67.000 t a 1.320.000 t (20 vezes), e 61% dele depende do intercepto ajustado em 9 pontos.
- **Marcas de "(done)" erradas no HTML estático.** Conferi com curl em /en/: aparecem 4 "(done)" para um visitante novo.

## 4) Onde discordam, e minha decisão

Antes de decidir, conferi cada ponto nos arquivos ou no site.

**4.1 Chang'e-5: "2,2 vezes acima" ou "entre os dois estudos"?**
- O que conferi: methodology.md (linhas 18, 162 e 297) e story.md dizem que os 8,3 ppb do mapa ficam entre os dois estudos (3,7 e 11,2 ppb). Já o README do pacote (linhas 68 e 69: "about 2.2 times too high and outside the range shown") e o CHANGELOG (linha 10: "the map reads about 2.2 times high at both") dizem o contrário. A contradição existe, e ela está justamente no pacote que um parecerista vai baixar.
- Decisão: o certo é o texto da metodologia. Vou corrigir o README e o CHANGELOG e soltar como LHA-1.1.1, só com mudança de documentação. Além disso, um especialista vai ler os protocolos de Li 2023 e Zhang 2024 (peneiramento, alíquota, etapas de extração) e dizer se os dois valores são comparáveis. Enquanto isso não acontecer, Chang'e-5 não conta como teste que o mapa passou.

**4.2 O modelo central: A (com fluência) ou B (só TiO2)?**
- O que conferi: o CHANGELOG traz "A: ... leave-one-out RMSE 3.34 ppb. B: R2 0.739 ... leave-one-out RMSE 2.763 ppb". A linha 51 da metodologia diz que o melhor ajuste é "best with no shielding at all" e que o modelo fica com s = 0,77 "because the physics of the magnetotail requires some shielding". A seção 12 da metodologia diz que Chang'e-6 "is evidence against the extra far-side fluence in version A".
- Discordância: o especialista em ciência planetária quer B como central já. O cético quer A e B lado a lado antes de escolher.
- Decisão: no LHA-1.2, B passa a ser o central e A fica como alternativa declarada. A escolha fica pré-registrada em decisions/log.md, com a regra de que volta para A se novas amostras favorecerem a fluência. É mudança de ciência e precisa de revisão antes de publicar. Até o LHA-1.2 sair, a página de método tem de dizer com todas as letras que o central é o modelo que prevê pior.

**4.3 Existe novidade? "Primeiro mapa aberto" ou "reembalagem"?**
- O que conferi: decisions/log.md diz "No public He-3 raster exists, so ours is the first open one". Não há registro de busca sistemática que sustente isso. O revisor de crescimento procurou e não achou outro mapa aberto, baixável e atual. O cético lembra que Johnson 1999 e Fa e Jin 2007 já publicaram distribuições globais.
- Decisão: os dois têm razão. A ciência não é nova. O que é novo é ser aberto, ter versão, trazer faixa por célula e publicar os próprios erros. No site e na comunicação, nunca escrever "primeiro mapa". Escrever "mapa aberto e versionado, com faixa de erro e os próprios erros publicados". A novidade que vale a pena construir é o placar público de previsões (item 7).

**4.4 Para quem é?**
- Discordância: a indústria quer uma grade paga em alta resolução. O cético diz que ninguém precisa. A educação diz que é para professores. A divulgação diz que é para jornalistas.
- O que conferi: o manifest.json só tem estas camadas: basemap, hillshade, elevation, slope, tio2, feo, omat, temp_max, temp_min, temperature, illumination, psr, he3, he3_low, he3_high, he3_quality. Não tem camada de regolito nem de rochas. Mesmo assim, score.ts e ProSection.tsx usam esses dois fatores. Com células de 7,6 km e erro de fator 2, o mapa não serve para escolher local.
- Decisão: o público principal agora é educação, imprensa e quem acompanha o mercado. Não vou construir produto pago de alta resolução antes de ter um usuário real que peça (ver seção 6). O índice de prospecção fica em segundo plano e precisa dizer de forma visível que faltam regolito e rochas.

**4.5 Polos: dar uma estimativa ou continuar sem dizer nada?**
- A indústria reclama do vazio acima de 70°. O especialista em ciência planetária elogia o vazio.
- O que conferi: en.json tem "notEstimated": "Helium-3 is not estimated above 70° latitude: no soil sample from the poles exists to check a model against." O problema de "0 ppb" nos polos, citado pelo revisor de crescimento a partir de uma crítica antiga, parece já corrigido no texto.
- Decisão: continuar sem estimativa nos polos. Acima de 70° não existe amostra, e qualquer número ali seria marketing.

**4.6 Valor em dólares no relatório do lugar.**
- O revisor de UX quer uma linha do tipo "US$ X a Y por km²" em cada relatório. O revisor de crescimento avisa que um print com "vale 60 milhões por ano" vira piada no Reddit.
- O que conferi: a calculadora de mineração já mostra "Value per year at today's price" (en.json, linha 695).
- Decisão: dólar não entra no relatório principal. A ligação com o mercado vai em unidades físicas ("dá X litros, ou N anos do contrato assinado pela Bluefors") com link para a página de mercado. O valor em dólar continua só dentro da calculadora, marcado como cenário.

**4.7 Oito idiomas: cortar ou manter?**
- O cético quer só inglês e mais um ou dois idiomas. A educação diz que oito idiomas é uma vantagem.
- Decisão: manter os 8 e não abrir nenhum novo. Toda mudança de número científico sai nos 8 idiomas na mesma versão, ou não sai.

**4.8 Faixa de preço.**
- O site usa US$ 1.900 a 2.600 por litro, com fontes da indústria (S17). O revisor de UX cita o Quantum Insider com US$ 2.000 a 15.000. Não consegui conferir nenhum desses valores numa tabela oficial.
- Decisão: manter a faixa marcada como "Claimed". Pedir a uma pessoa que confira as fontes primárias antes de qualquer divulgação.

## 5) Top 10 melhorias (ordem de impacto por esforço)

| # | O que é | Por que | Quem pediu | Esforço | Tipo |
|---|---|---|---|---|---|
| 1 | Pôr um nome responsável (pessoa ou organização), um e-mail de contato e uma linha dizendo que o projeto não tem ligação financeira com Interlune nem com nenhuma outra empresa. | Sem isso, nenhum jornalista, professor ou parecerista cita o site. "Contact address coming at launch" num site já lançado derruba a confiança. | Indústria, divulgação, crescimento, cético, educação, ciência | Pequeno | Só produto |
| 2 | Corrigir a frase sobre Chang'e-5 no README e no CHANGELOG (soltar como LHA-1.1.1) e passar um pente fino nos números entre as páginas (Apollo 11: 11,1 na tabela contra 10,77 numa célula do tif; explicar que um é média 3x3 e o outro é célula única). | É a primeira contradição que um parecerista vai citar, e está no pacote baixável. | Ciência, indústria, crescimento, educação | Pequeno | Texto de ciência (revisão leve) |
| 3 | Publicar o código (calibrate.py, he3_model.py) num repositório público, criar um DOI no Zenodo e colocar no zip: sites.csv (11 linhas com local, lat, lon, valor medido com DOI, T do mapa, T da amostra, Fn, central, low, high e se entrou no ajuste), mais as grades de T combinado e de Fn. Renomear o tio2.tif para tio2_wac_raw.tif, porque 23% das células estão no valor de reserva de 1,0. | Hoje ninguém consegue reproduzir o R² de 0,61 nem o LOO de 3,34. Um aluno que ajustar he3.tif contra tio2.tif chega a uma inclinação errada. E a metodologia promete um código aberto que não está publicado. | Ciência, educação, crescimento, cético, indústria | Pequeno a médio | Ciência (artefato, revisão leve) |
| 4 | Corrigir a confiança no atlas: (a) desenhar a faixa de 0 a 1,5 ppb em roxo fraco em vez de transparente, ou explicar isso na legenda (ramps.py, linha 23: "transparentBelow": 1.5/18); (b) na barra do relatório, dar contexto à amostra ("Apollo 11, uma amostra, a 337 km"); (c) tirar o "(done)" do HTML estático. | Quase metade da Lua aparece como se "não tivesse dado", e um ponto cinza com 1,5 ppb fica acima de 43% da Lua. O primeiro relatório, Tranquillitatis, parece errar quando não erra. | UX, cético, crescimento | Pequeno | Só produto |
| 5 | Trocar a abertura da home: o globo colorido do capítulo 4 no lugar da Lua cinza, também no celular; "Abrir o atlas" como botão principal; os 4 lugares com ppb logo abaixo do título; um título com tensão (já tem gente comprando gás da Lua; 130 t de solo por grama). Os números saem do próprio site. | O momento "uau" passa de minutos para um toque, e a imagem mais compartilhável deixa de ficar escondida. | Divulgação, UX | Médio | Só produto (texto passa pela revisão de copy) |
| 6 | Alertas de mercado: um .ics para cada data da linha do tempo, um feed RSS ou Atom dos eventos e um boletim mensal por e-mail. Esconder "Since your last visit" na primeira visita. Junto, criar eventos no GA4: toque em lugar, relatório aberto, comparação, download e inscrição. | É o único motivo para alguém voltar. A lista de e-mails é o melhor sinal que vamos ter para decidir a monetização. | Crescimento, cético, indústria, UX, divulgação | Pequeno a médio | Só produto |
| 7 | Placar público de previsões: uma página com valor previsto, faixa, valor medido e se o medido caiu dentro, para cada amostra. Registrar com data, antes de saírem os dados, as previsões para Griffin-1, Chang'e-7, MSOLO e o teste da Interlune em 2028. | Essa é a novidade de verdade: previsões com data, que depois se confirmam ou não. Nenhum artigo e nenhuma empresa privada oferece isso. E cada missão vira notícia para o site. | Cético, crescimento | Médio | Ciência (precisa de revisão antes de cada previsão) |
| 8 | Kit de ensino em /learn/teach/: um laboratório universitário de 90 minutos (ajustar 9 pontos, fazer leave-one-out, prever Chang'e-5 e Chang'e-6 e explicar o erro), uma folha de exercícios para o ensino médio com gabarito (as contas da fonte E1) e as faixas de série escolar. | O público estável e o motivo dos 8 idiomas. O material já existe, só falta empacotar. Depende do item 3. | Educação, crescimento | Médio | Produto (conteúdo usa os números existentes) |
| 9 | Páginas estáticas para cada lugar (lugares nomeados, as 11 amostras, os pousos planejados) em 8 idiomas, mais uma imagem de compartilhamento para cada estado do atlas, com o número e a versão do modelo, e um botão "Citar este valor". | O atlas não tem texto que o Google consiga ler (/en/atlas/ só tem "needs JavaScript"). Um card com número viaja nas redes, e o texto de citação vai parar em artigos. | Crescimento, cético, divulgação | Médio | Produto (os números saem do manifest) |
| 10 | LHA-1.2: B como central; uma faixa que inclua o erro entre o TiO2 do mapa e o das amostras (estimado nos 11 locais); um piso tirado dos dados no lugar do zero; o capítulo 3 reescrito para deixar claro que a maturidade não entra no modelo. | Responde aos dois ataques científicos mais fortes: o central é o modelo pior, e a faixa deixa de fora a maior fonte de erro (93% do erro em Chang'e-6). | Ciência, cético, educação | Médio | Ciência (revisão obrigatória) |

Depois dos 10 (grande, só com revisão externa): refazer o ajuste no nível de amostra, com cerca de 100 solos com 3He, TiO2 e Is/FeO, um efeito aleatório por local e erro nas variáveis. E conferir os 9 valores de Slyuta, um a um, nas fontes primárias. Isso é o que transforma a explicação em resumo para a LPSC.

## 6) O que NÃO fazer

- **Não chamar de "primeiro mapa".** Ninguém fez busca sistemática, e Johnson 1999 e Fa e Jin 2007 existem.
- **Não dar estimativa acima de 70°.** Não existe amostra polar.
- **Não construir agora uma grade paga de alta resolução, API ou plugin para QGIS.** Primeiro, um usuário real tem de pedir. Com erro de fator 2, uma célula de 400 m só passa uma precisão que o modelo não tem.
- **Não colocar dólares no relatório principal.** "Vale X milhões por ano" é o print que vira piada.
- **Não abrir novos idiomas** e não soltar mudança de número em um idioma só.
- **Não promover em lugar nenhum (Show HN, Reddit, imprensa) antes dos itens 1 a 4.** Uma única contradição achada no lançamento custa a reputação de honestidade.
- **Não esconder os erros para o site parecer mais forte.** A falha em Chang'e-6 é a melhor coisa do site.
- **Não aumentar o índice de prospecção** enquanto não houver camadas de regolito e de rochas. Hoje ele pesa fatores que não existem no manifest.
- **Não decidir a monetização agora.** Juntar 30 dias de dados (GA4, inscritos nos alertas, contatos recebidos) e conversar com uma pessoa de verdade de Interlune, Magna Petra, Bluefors, ispace ou de um jornal antes.

## Fontes e o que conferi eu mesmo

- No repositório: content/en/methodology.md (linhas 18, 51, 156, 162, 181, 284, 293 a 301), content/en/story.md (linhas 73, 197, 221, 222), data/release/lha-1.1/README.md (linhas 60, 68, 69), data/release/lha-1.1/CHANGELOG.md (linhas 9 e 10), pipeline/ramps.py (linha 23), data/grids/manifest.json (lista de camadas), decisions/log.md (linhas 38 e 43), web/src/i18n/locales/en.json (linhas 190 e 695).
- No site ao vivo (curl): /en/ (4 "(done)"), /en/learn/about/ ("Contact address coming at launch."), /en/learn/data/ (nenhum link para GitHub nem Zenodo), /downloads/lha-1.1/helunar-lha-1.1.zip (HTTP 200, 33,6 MB).
- Não conferi eu mesmo: a faixa de preço por litro, os volumes de busca, os 9 valores de Slyuta 2007 (a tabela não foi extraída) e o conteúdo completo de Zhang 2026. Os DOIs e o press release da Bluefors foram conferidos pelos revisores, não por mim.

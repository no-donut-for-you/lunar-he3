# Helunar: painel de especialistas, rodada 2 (2026-12-20)

Base: 5 revisões independentes sobre o site ao vivo e o pacote LHA-1.2 (ciência planetária, engenheiro de mineradora escolhendo local, jornalista de ciência, produto/UX, cético). Rodada 1: `expert-panel-2026-12-19.md`.

## 1) Veredito em 2 frases

A ciência e o produto melhoraram de verdade (modelo B central, máscara de 70 graus, faixa com piso declarado, placar de previsões, páginas de lugar, feed e calendário). A nota quase não subiu porque os dois itens mais baratos da rodada 1 (identidade e contato; código, DOI e sites.csv) continuam em zero, e o site ainda afirma que o código é aberto.

## 2) Notas, rodada 1 vs rodada 2

| Especialista | Rodada 1 | Rodada 2 | Variação |
|---|---|---|---|
| Ciência planetária | 6,0 | 6,5 | +0,5 |
| Indústria / engenheiro de local | 5,5 | 6,0 | +0,5 |
| Divulgação / jornalista | 6,5 | 6,5 | 0 |
| Produto / UX | 7,0 | 6,5 | -0,5 |
| Cético | 4,5 | 6,0 | +1,5 |
| **Média (mesmas 5 lentes)** | **5,9** | **6,3** | **+0,4** |

Crescimento e educação não entraram na rodada 2 (rodada 1: 5,5 e 7,0).

## 3) O que melhorou (consenso)

- Modelo B (só TiO2, LOO 2,76 ppb) virou o central; A fica como `he3_alt_a`; LHA-1.1 continua baixável com checksums.
- Toda camada de He-3 vira NaN acima de 70 graus (GeoTIFF, grades, COG, tiles), e os totais valem só abaixo disso.
- Piso de 0,85 ppb declarado como premissa, com a alternativa de 0,47 e a parte do total baixo (66%). Spread do total caiu de cerca de 20x para cerca de 6x.
- Contradição de Chang'e-5 corrigida (LHA-1.1.1). Nota de ponto vs célula do Apollo 11 no README.
- Placar de previsões com LOO das 12 medições, erros visíveis e `predictions.json` congelado.
- 26 páginas de lugar x 8 idiomas, com og image, declividade, rochas, regolito e "Cite this value".
- Mercado virou dado: CSV/JSON CC BY, Atom, .ics por data e calendário completo.
- Home com tensão no título, quatro lugares com ppb e "Open the atlas" como botão principal. Números do texto vêm do manifest no build, com teste.

## 4) O que continua fraco (consenso)

- **5 de 5:** site anônimo, "Contact address coming at launch.", sem declaração de conflito de interesse.
- **5 de 5:** sem repo público, sem DOI, sem código nem sites.csv no zip; a seção 11 do método diz algo falso ("The model code is in the open pipeline").
- **5 de 5:** Chang'e-5 contado de três jeitos (1 de 2, 1 de 3, "nem confirma nem rejeita"); a regra de sobreposição conta como acerto o que o painel decidiu não contar.
- **5 de 5:** placar sem nada pontuável: só IM-3 tem número, IM-3 não mede He-3, e o valor é do LHA-1.1, aposentado no mesmo dia. "Congelado" sem carimbo externo.
- **4 de 5:** página de Chang'e-6 se contradiz (título 6,6 com média de área "dentro", linha de baixo 9,6 "fora"); o mesmo lugar mostra números diferentes entre páginas (CE-5 9,7 vs 10,5; Tranquilidade 11,6 vs 11,0).
- **4 de 5:** "Off by about 2.8 ppb at untested sites" é o LOO de calibração; o único local realmente novo (CE-6) erra 5,2 ppb.
- **3 de 5:** Chang'e-6 (e CE-5) alimenta o piso de 0,85, mas aparece como "never used to tune".
- **2 de 5:** a faixa não tem probabilidade declarada (pontuada como 90%, cobertura real cerca de 67 a 73%).
- Engenheiro: o filtro devolve "os mares do lado visível"; top 10 dentro de 1,8 ppb, menor que o erro; ranking em mare é só ranking de TiO2. Camadas operacionais (rochas, workable, regolito, he3_fine) aparecem no site mas não estão no download.
- Menores: CSV do mercado com volume e preço num blob JSON e linha `#` que quebra o pandas; todas as entradas do Atom com a mesma data; "Since your last visit" no HTML estático; /learn/teach/ 404; sem e-mail; regolito de 554 km mostrado como número; capítulo 3 ensina maturidade sem dizer que ela não está no modelo; 4 versões do modelo em 2 dias.

## 5) Top 8 próximas mudanças, por valor/esforço

| # | Mudança | Valor | Esforço | Precisa do dono? |
|---|---|---|---|---|
| 1 | Página About com pessoa ou organização responsável, e-mail que funciona e linha de "sem vínculo financeiro com Interlune ou outra empresa de He-3"; mesmo nome no CITATION.cff | Muito alto (trava todas as notas) | Muito baixo | **Sim** (nome, e-mail, declaração) |
| 2 | Enquanto não houver repo: apagar já a frase falsa da seção 11 do método | Alto | Mínimo | Não |
| 3 | Repo público (calibrate.py, he3_model.py, regras de piso e largura, decisions/log.md), tag lha-1.2; sites.csv e grades T/Fn no zip; renomear tio2.tif para tio2_wac_raw.tif; Zenodo DOI para LHA-1.1 e 1.2 nas strings de citação. Prazo: LPSC, 2027-01-05 | Muito alto | Baixo a médio | **Sim** (tornar repo público, conta Zenodo, autoria) |
| 4 | Passe de coerência: uma contagem só para Chang'e-5 ("não pontuado" até reconciliar Li 2023 e Zhang 2024) em placar, método, changelog, home e 8 idiomas; CE-6 com o mesmo valor no título e no veredito; rótulo em cada faixa (célula, área, LOO); um valor por lugar em chip, relatório, página e og; teste de build que falha se divergir | Alto | Baixo a médio | Não |
| 5 | Trocar "Off by about 2.8 ppb at untested sites" por LOO de calibração + erro do CE-6 lado a lado; declarar CE-5/CE-6 como entradas do piso (ou tirá-los do piso) | Alto | Baixo | Não |
| 6 | Dar significado à faixa: intervalo preditivo declarado a partir dos resíduos LOO (por exemplo 80%, fator t com n=9) e cobertura nominal vs real ao lado de cada faixa, ou largar o interval score e chamar de spread | Médio a alto | Médio | Não (mudança de modelo vira LHA-1.2.1, com congelamento de 1 mês depois) |
| 7 | Placar pontuável e verificável: re-registrar IM-3 no LHA-1.2 (célula do pouso) com ressalva de Reiner Gamma (blindagem magnética e imaturidade puxam para baixo, direção pré-registrada); entradas para a área de Tranquilidade da Black Moon e o "mare equatorial" da Interlune; latitude como explicação rival para o erro do CE-6; carimbo externo (Zenodo + OpenTimestamps) com hash na página | Alto | Médio | Parcial (carimbo usa a conta do item 3) |
| 8 | Download das camadas operacionais (rocks, workable5/10, slope_median, regolith, he3_fine) e um filtro que diferencia: ranking pelo limite baixo ou P(central > X), faixas sobrepostas viram um nível, TiO2 por grupo, recorte em blocos de 50 km, mínimo noturno do Diviner; suprimir regolito com estimativa a mais de ~200 km | Médio | Médio a alto | Não |

Fora do top 8, baratos: CSV do mercado com colunas L/kg/preço/contraparte e sem linha `#`; datas reais no Atom; `<link rel=alternate>` no mercado; esconder "Since your last visit" no estático; capítulo 3 dizendo que maturidade foi testada e não entrou. Inscrição em e-mail mensal depende do dono (provedor e remetente).

## 6) O que não fazer

- Não lançar feature nova nem divulgar (Reddit, imprensa, LPSC) antes dos itens 1 a 3.
- Não publicar LHA-1.3 com mudança de modelo agora; depois do 1.2.1, congelar pelo menos 1 mês e dizer isso no site.
- Não contar sobreposição de faixa como acerto, nem escolher média de área quando ela faz um erro virar acerto.
- Não editar `predictions.json` do LHA-1.1; só adicionar entradas novas do 1.2.
- Não citar um total único de toneladas como manchete; sempre a faixa e a parte que vem do piso.
- Não mostrar em 400 m (he3_fine) o que não está no download, nem vender o filtro como escolha de local.
- Não usar "first map" nem dar a entender vínculo com Interlune ou qualquer empresa.

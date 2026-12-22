---
id: methodology
title: "지도를 만드는 방법"
lang: ko
status: draft
updated: 2026-12-22
model: "{{model}}"
---

# 지도를 만드는 방법

## 짧게 보기

달 전체의 헬륨-3를 측정한 사람은 없습니다. 지도를 검증하는 데는 아폴로와 루나의 {{fitN}}개 착륙 지점에서 얻은 실험실 측정값을 쓰며, 모두 지구를 향한 면에 있습니다. 창어 5호와 창어 6호의 흙도 측정되었지만, 맞춤에는 넣지 않았습니다. 나머지 모든 곳은 추정값입니다.

Helunar 모델 {{model}}은 한 가지 단서, 곧 궤도에서 지도로 그린 티타늄으로 헬륨-3를 추정합니다. 티타늄 광물인 일메나이트가 풍부한 흙이 헬륨을 가장 잘 붙잡습니다. 티타늄과 헬륨-3의 관계는 아폴로 {{fitSites}}개 지점의 흙 {{fitSoils}}개로 맞춥니다. 티타늄은 이제 일본의 Kaguya 탐사선으로 만든 지도 두 개에서 가져옵니다.

{{model}}에서는 비교 기준이 바뀌었습니다. 이전 버전은 2007년에 정리된 지점 값으로 채점했는데, 대부분의 아폴로 지점에서 이 값은 그곳에서 측정된 흙보다 높습니다. {{model}}은 각 지점에서 발표된 흙 측정값의 평균을 씁니다. 이 값으로 보면 이전 지도인 {{prevModel}} 모델은 거의 모든 곳에서 값이 너무 높습니다.

얼마나 틀릴 수 있을까요? 착륙 지점 {{fitN}}곳을 하나씩 맞춤에서 빼고 그곳을 예측하면(루나 지점 3곳은 처음부터 맞춤에 들어 있지 않습니다), 지도는 측정값과 약 {{looB1}} ppb 차이가 납니다. 채점할 수 있는 유일한 새 지점인 창어 6호에서는 {{e.ce6}} ppb 차이가 납니다. 창어 5호는 발표된 두 측정값이 서로 달라(3.7 ppb와 11.2 ppb), 세 번째 측정으로 결론이 날 때까지 채점하지 않습니다.

범위의 의미: 같은 검증에서 {{fitN}}곳 모두와 창어 6호가 각자의 범위 안에 들었습니다. 9곳만으로는 이런 범위가 얼마나 자주 맞는지 알 수 없으므로, 확실한 값이 아니라 실제 값이 들어 있을 가능성이 높은 범위로 읽어 주세요. 범위의 하한은 {{floor}} ppb 아래로 내려가지 않으며, 이는 측정된 스테이션 평균 가운데 가장 낮은 값으로, 아폴로 16호에서 나왔습니다. 티타늄 지도가 끝나는 위도 {{maxLat}}° 이상에서는 지도에 아무것도 표시하지 않습니다.

## 기술적 설명

### 1. 무엇을 지도로 그리는가

| 물리량 | 기호 | 단위 |
|---|---|---|
| 잘 섞인 상부 레골리스의 ³He 농도 | C | 질량 기준 ppb (ng/g) |
| 범위의 하한과 상한 | C_low, C_high | 질량 기준 ppb |
| 중심값의 1시그마 불확실성 | s | 질량 기준 ppb |
| 품질 코드 (티타늄 출처) | Q | 0, 1 (위도 {{maxLat}}° 이상은 비어 있음) |
| 밝혀 둔 대안 관계식 (지점 내 맞춤) | C_A | 질량 기준 ppb |
| 깊이 3 m까지 단위 면적당 ³He | I | g/m² (1 g/m² = 1 t/km²) |
| 지역의 부존량 | M = Σ I · A_cell | 톤 |

### 2. 모델 {{model}}

LHA-1은 Fa and Jin (2007) [S5]과 Johnson et al. (1999) [S7]의 구조에서 출발했습니다. ³He는 TiO₂에 따라 선형으로 증가합니다. 버전 1.2부터 중심 지도에는 태양풍 플루언스 항이 없습니다. {{model}}은 이 형태를 유지하면서 세 가지를 바꿉니다. 채점 기준이 되는 값, 티타늄 지도, 관계식을 맞추는 방식입니다(13절).

**1단계. 티타늄, T (wt%).** Kaguya Multiband Imager TiO₂ 지도 두 개의 평균을 발표된 그대로 씁니다. Yang et al. (2023)의 창어 5호 흙을 넣지 않은 figshare 릴리스와 Zhang et al. (2023)입니다 [S55, S56]. 둘 다 남위 65°에서 북위 65°까지를 덮으며, 헬륨-3 지도도 거기서 끝납니다. 두 지도에는 궤도와 궤도 사이에 좁은 빈틈이 있습니다. 빈틈은 TiO₂ 제품 여섯 개의 앙상블로 채우며, 앙상블에는 자체 불확실성을 따로 적용합니다. 다만 채울 값이, 위도와 경도 {{cut.window}}° 이내에서 가장 높은 Kaguya 칸의 헬륨-3 값에 {{cut.step}} ppb를 더한 값을 넘지 않는 곳만 채웁니다. 나머지 빈틈 칸은 비워 둡니다. 품질 코드는 각 칸이 어느 출처를 쓰는지 알려 줍니다. 0 = Kaguya 평균, 1 = 앙상블로 채움. 범위에 쓰는 티타늄 불확실성은 0.25°에서 {{sigT}} wt%입니다. 위도 {{maxLat}}° 이상에서는 품질 코드를 포함한 모든 헬륨-3 레이어가 비어 있습니다.

데이터 버전 1.3.1까지는 앙상블이 위도 65°에서 70° 사이의 띠도 채웠습니다. 티타늄이 적은 고지대 흙에 잘못된 높은 값을 넣었기 때문에 이 부분을 뺐습니다(13절).

두 Kaguya 지도는 모두 제작자들이 귀환한 아폴로와 루나 흙으로 학습시켰고, Zhang et al. (2023)은 창어 5호 흙도 썼습니다. 그래서 {{fitN}}개 착륙 지점에서 티타늄은 독립된 측정값이 아닙니다. 독립된 곳은 창어 6호뿐입니다(5절).

**2단계. 티타늄과 헬륨-3의 관계.** 아폴로 {{fitSites}}개 지점의 전체 흙 {{fitSoils}}개로 맞추며, 지점마다 절편을 하나씩 둡니다(혼합 모델). 기울기는 지점 평균들 사이의 차이, 곧 지도가 다루는 규모에서 나옵니다(지점 간 기울기, 또는 Mundlak 기울기) [S58]:

```
C = {{fx.c0}} + {{fx.c1}} · T
```

지점 안에서는 기울기가 더 낮습니다({{fx.bw}}). 직선 주위로 지점 평균이 흩어진 정도는 τ = {{tau}} ppb입니다. 루나 지점들은 데이터셋에 시료별 전체 흙 헬륨과 흙 화학 자료가 없어 맞춤에 넣지 않으며, 아폴로 지점과 같은 방식으로 채점합니다(5절).

**3단계. 대안 관계식.** 같은 흙에 대한 다른 타당한 맞춤 세 가지를 남겨 둡니다.

| 관계식 | 공식 | 용도 |
|---|---|---|
| 지점 간, {{model}} (중심) | {{fx.c0}} + {{fx.c1}}·T | 중심 지도 |
| 지점 내 (REML 무작위 절편) | {{fx.r0}} + {{fx.r1}}·T | 밝혀 둔 대안, 레이어 he3_alt_a. 범위를 넓히고 전체 양 범위의 상단을 정함 |
| 통합, 모든 흙을 지나는 직선 하나 | {{fx.p0}} + {{fx.p1}}·T | 민감도 |
| 지점 평균만 | {{fx.o0}} + {{fx.o1}}·T | 민감도 |

중심 관계식은 실행 전에 정해 두었으며, 착륙 지점을 하나씩 뺐을 때 오차가 가장 작습니다({{looB}} ppb, 지점 내 맞춤은 {{alt.reml.loo}}). 지점 내 맞춤은 구간 점수가 가장 좋으며({{alt.reml.score}}, 중심은 {{score}}), 그래서 전체 양 범위의 상단을 정합니다(4절).

**4단계. 범위.** 각 칸에서:

```
s²     = τ² + Var(a + b·T) + b²·σ_T² + s_struct²
C_low  = max({{floor}}, C - 1.645·s)
C_high = C + 1.645·s
```

Var(a + b·T)는 그 티타늄 값에서 맞춘 직선의 불확실성, σ_T는 티타늄 불확실성이며, s_struct = |C_A - C| / 1.645는 두 관계식이 서로 다른 곳에서 대안 관계식과의 차이를 더합니다. 1시그마 s는 he3_sigma로 공개합니다.

**하한값 {{floor}} ppb**는 착륙 지점에서 측정된 가장 낮은 스테이션 평균입니다(아폴로 16호, 스테이션 11). 이 값이 없으면 고지대 대부분에서 하한이 0 ppb가 되는데, 그런 값을 보인 달 흙은 없습니다. 지도 면적의 {{floorArea}}%에서 하한이 이 값에 걸리며, 하한 전체 양의 {{floorShare}}%를 이 하한값이 차지합니다(4절).

**5단계. 성숙도.** Fa and Jin (2007)과 Johnson et al. (1999)은 흙의 성숙도를 포함합니다. 쓸 수 있는 발표된 계수가 없어서 {{model}}은 성숙도를 뺐습니다. 광학 성숙도(OMAT) 지도는 참고용 별도 레이어로만 보여 줍니다.

**6단계. 표시.**
- 18 ppb를 넘는 값은 외삽으로 표시하게 되어 있으며, 그보다 높은 전체 흙 측정값은 없습니다 [S58]. {{model}}에서는 이 값에 이르는 칸이 없습니다.
- 위도 {{maxLat}}° 이상에서는 격자, GeoTIFF, 지도 타일, 내려받기 파일 모두에서 헬륨-3 레이어가 전부 비어 있습니다. Kaguya 티타늄 지도가 거기서 끝나고, 그곳에는 시료가 없으며, 매우 차가운 극지방 흙이 헬륨을 더 많이 간직하는지 아무도 모릅니다 (8절). 전체 양은 위도 {{maxLat}}° 아래의 달에 대한 값입니다.

### 3. 입력 자료

분석 격자는 0.25° (1440 × 720칸), 단순 원통 도법이며, 반지름 1,737.4 km인 IAU 달 구 위에서 경도는 동쪽을 양수로 -180°에서 180°까지입니다. 한 칸은 적도에서 약 7.6 km입니다.

| 입력 | 데이터 | 원래 해상도와 범위 | 출처 표기 |
|---|---|---|---|
| TiO₂ wt% (헬륨-3 입력) | Kaguya Multiband Imager TiO₂, Yang et al. (2023), figshare 24081438 [S55] | 59 m, 237 m로 읽음, 남위 65°에서 북위 65° | Yang et al.; JAXA/SELENE |
| TiO₂ wt% (헬륨-3 입력) | Kaguya Multiband Imager TiO₂, Zhang et al. (2023), Zenodo 7264329 [S56] | 59 m, 237 m로 읽음, 남위 65°에서 북위 65° | Zhang et al.; JAXA/SELENE |
| TiO₂ wt% (궤도 사이 빈틈 채움 전용) | TiO₂ 제품 여섯 개의 앙상블: 위의 두 지도, LROC WAC (Sato et al. 2017) [S26], Lunar Prospector (Prettyman et al. 2006) [S28], Clementine, Diviner 크리스티안센 특징 | 0.25° | 릴리스 README 참고 |
| TiO₂ wt% (지도에 보이는 티타늄 레이어) | LROC WAC TiO₂ (Sato et al. 2017) [S26]. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/ | 400 m, 남위 70°에서 북위 70° | NASA/GSFC/Arizona State University |
| FeO와 성숙도 (참고 레이어) | Kaguya Multiband Imager FeO와 광학 성숙도 (Lemelin et al.) [S27]. https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/ | 0.25°, 남위 50°에서 북위 50° | JAXA/SELENE; USGS Astrogeology 제공 |
| 기본 지도 | LROC WAC 달 전체 모자이크, 도당 64픽셀 [S30] | 약 474 m, 달 전체 | NASA/GSFC/Arizona State University |
| 고도, 경사 | LOLA 격자 데이터 LDEM_64 [S29] | 약 474 m, 달 전체 | NASA/GSFC LOLA Science Team |
| 일조, 영구 음영 | LOLA 평균 일조 및 영구 음영 지역 지도 (Mazarico et al. 2011) [S31]. https://imbrium.mit.edu/EXTRAS/ILLUMINATION/ | 원본 240 m를 약 950 m로 평균, 위도 65° 이상 | NASA/GSFC |
| 온도 | Diviner 볼로미터 최고 및 최저 온도 (Williams et al. 2017) [S45] | 0.5°, 달 전체 | NASA/GSFC/UCLA |
| 보정 값 | 발표된 전체 흙 ³He 분석, 스테이션별 (5절) [S58] | 점 | 5절 참고 |

**앞면 상세 자료(he3_fine).** 두 번째 헬륨-3 지도는 같은 모델({{model}}, 같은 계수, 다시 맞추지 않음)을 쓰되, Kaguya 티타늄 평균을 0.25° 대신 약 400 m(1/76°)로 씁니다. 남위 60°에서 북위 60°, 서경 90°에서 동경 90°까지로, 달 기업들이 주목하는 앞면의 바다를 덮습니다. 바다만 골라내는 마스크가 없어서 이 범위 안의 고지도 계산합니다. 그곳을 확대하면 아틀라스가 이 지도를 그립니다. 보고서와 후보지 거르기의 수치는 계속 0.25° 격자에서 구합니다. 평균은 {{fine.mean}} ppb입니다. 0.25° 칸으로 다시 평균하면 {{fine.share}}%의 칸에서 공개 격자와 0.5 ppb 이내로 일치합니다. 크기 때문에 zip에는 넣지 않았으며, 데이터 페이지에서 따로 내려받을 수 있습니다(he3_fine과 범위 레이어). 한계는 다음과 같습니다.

- 불확실성은 줄지 않았습니다. 범위는 여전히 {{model}}의 범위이며 {{floor}} ppb 하한값을 둡니다. 이 규모에서 티타늄 불확실성은 {{sigTFine}} wt%입니다. 400 m 화소라고 해서 오차가 400 m 수준인 것은 아닙니다.
- 맞춤에는 스테이션 평균을 썼습니다. 이를 400 m 화소에 쓰는 것은 헬륨-3가 두 규모에서 똑같이 티타늄을 따른다고 가정하는 것이며, 아직 이를 검증한 것은 없습니다.
- 성숙도 항이 없어서, 헬륨이 적은 신선한 크레이터도 낮게 평가되지 않습니다. 400 m에서는 7.6 km에서보다 이 영향이 큽니다.
- 18 ppb를 넘는 값은 주 지도와 마찬가지로 외삽입니다. 홀로 밝은 화소는 풍부한 흙보다는 티타늄 지도의 오류일 가능성이 높습니다.
- 0.25° 지도의 창어 6호 검증은 그대로 적용됩니다.

### 4. 농도에서 부존량으로

아폴로 시추 코어를 보면 주입된 기체가 상부 2에서 3 m에 걸쳐 거의 일정한 농도로 나타납니다. 작은 충돌이 흙을 계속 뒤섞기 때문입니다 [S1, S2]. 발표된 채굴 설계도 모두 3 m까지 작업합니다 [S22, S34]. 부존량 계산에는 다음을 씁니다.

```
I [g/m²] = C [ppb] × 1e-9 × ρ × d
ρ = 1,660 kg/m³ (Carrier et al. 1991, via Crawford 2015) [S33, S1]
d = 3 m
```

이렇게 하면 ppb당 약 5 mg/m² (ppb당 km²당 5 kg)입니다. 고요의 바다 중앙값({{med.tranq}} ppb)에서는 km²당 약 {{kg.tranq}} kg이고, 발표된 최고 모델 추정값인 20 ppb [S1, S5]에서는 km²당 약 100 kg입니다.

**결과 ({{model}}, 표층 3 m).**

| 지역 | ³He 중앙값 (ppb) | 지역 내 측정된 흙 (ppb) |
|---|---|---|
| 고요의 바다 | {{med.tranq}} | 아폴로 11호: {{s.a11.m}}, 전체 흙 평균 [S58] |
| 폭풍의 대양 서부 | {{med.proc}} | 창어 5호: 3.7과 11.2, 두 연구 [S32, S49] |
| 뒷면 고지대 | {{med.far}} | 없음 |

위도 {{maxLat}}° 아래 달의 3 m까지 전체 양(하한, 중심, 상한 레이어를 합산): 하한 약 {{t.low}} t, 중심 약 {{t.central}} t, 상한 약 {{t.high}} t. 비교하면 Fa and Jin (2007)은 달 전체에 대해 약 650,000 t을 제시합니다 [S5]. 위도 {{maxLat}}° 이상에는 지도의 추정값이 없으므로, 그곳의 전체 양도 내지 않습니다.

- **중심 전체 양은 관계식에 따라 달라집니다.** 2절의 타당한 관계식들로 보면 중심 전체 양은 {{t.rangeLo}} t(지점 간, 중심 지도)에서 {{t.rangeHi}} t(지점 내)까지이며, 지점 평균만 쓰면 {{t.siteOls}} t입니다.
- **지점을 하나씩 빼 보면** 중심 전체 양은 중심 관계식으로 {{t.lsoLo}}에서 {{t.lsoHi}} t, 지점 내 관계식으로 {{t.lsoRemlLo}}에서 {{t.lsoRemlHi}} t입니다. 아폴로 지점 6곳으로는 달 전체의 양을 이보다 좁게 정할 수 없으며, 이 폭에는 티타늄 지도의 오차가 들어 있지 않습니다.
- **하한과 상한은 각 칸의 끝값을 더한 것**이므로 전체 양의 범위가 아닙니다. 모든 칸을 동시에 5% 또는 95% 끝에 두는 셈입니다.
- 중심 전체 양의 약 {{highland}}%는 티타늄이 적은 셀(TiO₂ 2 wt% 미만, 대부분 고지대)에 있습니다. 이곳의 값은 주로 맞춤의 절편에 기대고 있습니다.
- 하한 전체 양은 {{floor}} ppb 하한값에 달려 있습니다(2절, 4단계). 이 값이 하한 전체 양의 {{floorShare}}%를 차지합니다. 하한값이 없으면 하한 전체 양은 약 {{t.lowNoFloor}} t입니다.

전체 양을 바꾸는 선택:
- 깊이에 따라 달라지는 밀도(Carrier 분포)를 쓰면 3 m까지 기둥 m²당 4,980 kg 대신 5,440 kg으로, 약 9% 많아집니다 [S33].
- 레골리스 전체는 3 m보다 두껍습니다. 월해에서 약 4에서 8 m(4.4에서 8.1 m), 고지대에서 약 10 m [S23], 또는 2026년 크레이터 기반 지도에서 약 4 m와 6 m [S39]입니다. 전체 깊이를 세면 특히 고지대에서 전체 양이 늘어납니다.

발표된 전체 양이 약 네 배까지 차이 나는 이유가 여기에 있습니다 (7절). 이 지도는 3 m까지의 전체 양만 보고하며, 그 점을 밝힙니다.

### 5. 보정과 검증

**데이터.** 아폴로 각 지점의 측정값은 표면 흙과 도랑 흙에 대해 발표된 전체 흙 분석을 스테이션별로 평균한 뒤, 다시 스테이션들에 대해 평균한 값입니다(T\*v2라고 부릅니다) [S58]. 코어, 입자 크기별 분획, 광물 분리물, 평균값 행은 빼고, 분별 보정 없이 인쇄된 아폴로 11호 분석 한 건도 뺍니다. 루나 20호는 발표된 전체 흙 분석 한 건(Eugster et al. 1975)을 씁니다 [S57]. 루나 16호와 루나 24호는 다른 전체 흙 값이 없어서 Slyuta et al. (2007)이 정리한 값을 그대로 씁니다 [S23]. 각 지점은 자체 측정 불확실성 σ_truth를 가집니다. 한 지점의 지도 값은 같은 스테이션들에 대해 모델을 평균한 값이므로, 지도와 측정값은 같은 땅을 다룹니다. 내려받을 수 있는 he3.tif의 0.25° 칸 하나는 더 넓은 영역을 덮으므로 다를 수 있습니다(아폴로 11호: 해당 칸 {{a11.cell}} ppb, 여기서는 {{s.a11.c}}).

**측정값이 바뀐 이유.** 이전 버전은 Slyuta et al. (2007)로 채점했는데, 이는 이전 연구들에서 골라 정리한 값입니다. 아폴로 6개 지점과 루나 20호에서 이 값은 전체 흙 평균이 아닙니다. 아폴로 11호의 15.1 ppb는 흙 10084의 전체 흙 분석 11건 가운데 10건보다 높습니다.

| 지점 | 이전 값 (Slyuta 2007) | 전체 흙 평균, T\*v2 (ppb) | σ_truth (ppb) |
|---|---|---|---|
| 아폴로 11호 | {{s.a11.old}} | {{s.a11.m}} | {{s.a11.sig}} |
| 아폴로 12호 | {{s.a12.old}} | {{s.a12.m}} | {{s.a12.sig}} |
| 아폴로 14호 | {{s.a14.old}} | {{s.a14.m}} | {{s.a14.sig}} |
| 아폴로 15호 | {{s.a15.old}} | {{s.a15.m}} | {{s.a15.sig}} |
| 아폴로 16호 | {{s.a16.old}} | {{s.a16.m}} | {{s.a16.sig}} |
| 아폴로 17호 | {{s.a17.old}} | {{s.a17.m}} | {{s.a17.sig}} |
| 루나 16호 | {{s.l16.old}} | {{s.l16.m}} (Slyuta, 그대로) | {{s.l16.sig}} |
| 루나 20호 | {{s.l20.old}} | {{s.l20.m}} (Eugster et al. 1975, 분석 한 건) | {{s.l20.sig}} |
| 루나 24호 | {{s.l24.old}} | {{s.l24.m}} (Slyuta, 그대로) | {{s.l24.sig}} |
| 창어 6호 (검증용, 맞춤에 넣지 않음) | {{s.ce6.old}} | {{s.ce6.m}} | {{s.ce6.sig}} |

아폴로 12, 14, 15호는 적은 수의 흙이나 실험실 한 곳에 기대고 있습니다.

**{{fitN}}개 지점과 지도 비교 ({{model}}, 공개된 그대로).**

| 지점 | 측정 ³He (ppb) | 지도 중심값 (ppb) | 지도 범위 (ppb) | 지도 TiO₂ (wt%) | 범위 안? |
|---|---|---|---|---|---|
| 아폴로 11호 | {{s.a11.m}} | {{s.a11.c}} | {{s.a11.lo}}에서 {{s.a11.hi}} | {{s.a11.ti}} | 예 |
| 아폴로 12호 | {{s.a12.m}} | {{s.a12.c}} | {{s.a12.lo}}에서 {{s.a12.hi}} | {{s.a12.ti}} | 예 |
| 아폴로 14호 | {{s.a14.m}} | {{s.a14.c}} | {{s.a14.lo}}에서 {{s.a14.hi}} | {{s.a14.ti}} | 예 |
| 아폴로 15호 | {{s.a15.m}} | {{s.a15.c}} | {{s.a15.lo}}에서 {{s.a15.hi}} | {{s.a15.ti}} | 예 |
| 아폴로 16호 | {{s.a16.m}} | {{s.a16.c}} | {{s.a16.lo}}에서 {{s.a16.hi}} | {{s.a16.ti}} | 예 |
| 아폴로 17호 | {{s.a17.m}} | {{s.a17.c}} | {{s.a17.lo}}에서 {{s.a17.hi}} | {{s.a17.ti}} | 예 |
| 루나 16호 | {{s.l16.m}} | {{s.l16.c}} | {{s.l16.lo}}에서 {{s.l16.hi}} | {{s.l16.ti}} | 예 |
| 루나 20호 | {{s.l20.m}} | {{s.l20.c}} | {{s.l20.lo}}에서 {{s.l20.hi}} | {{s.l20.ti}} | 예 |
| 루나 24호 | {{s.l24.m}} | {{s.l24.c}} | {{s.l24.lo}}에서 {{s.l24.hi}} | {{s.l24.ti}} | 예 |

아폴로 지점들은 맞춤에 들어 있으므로 이것은 공정한 검증이 아닙니다. 공정한 검증은 아래의 지점 하나 빼기 검증입니다.

**새 값으로 채점한 {{prevModel}}.** 지도 값은 공개된 그대로의 {{prevModel}} 값이므로 측정값만 바뀝니다. {{prevModel}} 모델은 이전 값에 맞췄는데, 월해 지점에서 그 값이 너무 높았습니다. 전체 흙 평균과 비교하면 거의 모든 곳에서 값이 높게 나옵니다. 이 절에서 부호가 붙은 오차는 지도값에서 측정값을 뺀 값이며, 예측 성적표에서는 측정값에서 지도값을 뺍니다.

| 지점 | {{prevModel}} 지도 (ppb) | 이전 값 대비 오차 | 새 값 대비 오차 |
|---|---|---|---|
| 아폴로 11호 | {{p.s.a11.c}} | {{p.eOld.a11}} | {{p.e.a11}} |
| 아폴로 12호 | {{p.s.a12.c}} | {{p.eOld.a12}} | {{p.e.a12}} |
| 아폴로 14호 | {{p.s.a14.c}} | {{p.eOld.a14}} | {{p.e.a14}} |
| 아폴로 15호 | {{p.s.a15.c}} | {{p.eOld.a15}} | {{p.e.a15}} |
| 아폴로 16호 | {{p.s.a16.c}} | {{p.eOld.a16}} | {{p.e.a16}} |
| 아폴로 17호 | {{p.s.a17.c}} | {{p.eOld.a17}} | {{p.e.a17}} |
| 루나 16호 | {{p.s.l16.c}} | {{p.eOld.l16}} | {{p.e.l16}} |
| 루나 20호 | {{p.s.l20.c}} | {{p.eOld.l20}} | {{p.e.l20}} |
| 루나 24호 | {{p.s.l24.c}} | {{p.eOld.l24}} | {{p.e.l24}} |
| 창어 6호 | {{p.s.ce6.c}} | {{p.eOld.ce6}} | {{p.e.ce6}} |

**지점 하나 빼기.** {{fitN}}개 착륙 지점 각각을 그 지점을 뺀 맞춤으로 예측하며, 모든 폭도 다시 맞춥니다. 창어 5호와 창어 6호는 한 번도 맞춤에 넣지 않습니다. 점수는 {{fitN}}개 지점과 창어 6호에 대한 90% 수준의 평균 구간 점수입니다(Gneiting and Raftery 2007. 폭에 벗어난 양의 20배를 더한 값으로, 낮을수록 좋음). 측정값의 잡음이 벗어남으로 세어지지 않도록, 각 범위는 그 지점의 σ_truth만큼 넓힙니다. 규칙과 검증은 실행 전에 기록해 두었습니다.

| 모델, 0.25° 제품 | 지점 하나 빼기 오차 | 구간 점수, 검증 10개 | 같은 점수, 창어 6호 제외 | 창어 6호 오차(지도값 빼기 측정값) |
|---|---|---|---|---|
| {{model}} | {{looB}} ppb | {{score}} | {{score9}} | {{ce6.err}} ppb |
| {{prevModel}}, 공개된 그대로 | {{p.loo}} ppb | {{p.score}} | {{p.score9}} | {{p.ce6.err}} ppb |
| 새 값으로 다시 맞춘 {{prevModel}} 공식 | {{rf.loo}} ppb | {{rf.score}} | {{rf.score9}} | 범위 밖 |

400 m 앞면 제품의 구간 점수는 {{scoreFine}}입니다(창어 6호 제외 시 {{score9Fine}}).

**얼마나 확신할 수 있는가.**
- **{{prevModel}}보다 나아진 점은 분명합니다.** 새 값으로 같은 방식으로 채점하면 {{model}}은 모든 요약 지표에서 더 낫습니다. 지점을 하나씩 뺐을 때 오차가 더 작고({{looB}} ppb, 이전 모델은 {{p.loo}} ppb), 구간 점수가 더 좋으며({{score}}, 이전 모델은 {{p.score}}), 창어 6호 오차가 훨씬 작습니다({{ce6.err}} ppb, 이전 모델은 {{p.ce6.err}} ppb).
- **다시 맞춘 {{prevModel}}보다 낫다는 결과는 창어 6호에 달려 있습니다.** 아폴로와 루나 {{fitN}}개 지점만 보면, 0.25°에서 다시 맞춘 공식의 점수({{rf.score9}})가 {{model}}의 점수({{score9}})보다 좋습니다. {{model}}이 앞서는 것({{score}}, 다시 맞춘 공식은 {{rf.score}}, 차이 {{margin}})은 다시 맞춘 공식의 창어 6호 범위가 측정값을 담지 못하기 때문일 뿐입니다. {{model}}의 400 m 앞면 제품은 창어 6호를 넣으면 {{scoreFine}}, 빼면 {{score9Fine}}로, 다시 맞춘 공식의 0.25° 점수({{rf.score}}와 {{rf.score9}})보다 앞섭니다.
- **티타늄 지도는 이 지점들로 학습했습니다.** 두 Kaguya 지도는 모두 귀환한 아폴로와 루나 흙으로 학습했으므로, {{fitN}}개 지점 검증은 티타늄에 대해 독립적이지 않고, 위의 점수는 모델을 실제보다 좋게 보이게 합니다. 깨끗한 검증은 창어 6호뿐이며, 그것도 점 하나입니다.
- **9곳으로는 90% 범위가 정말 90% 범위인지 알 수 없습니다.** 측정 불확실성을 빼면 범위는 0.25°에서 {{cov.nsN}}곳 중 {{cov.ns}}곳, 400 m 상세 자료에서 {{cov.fineNsN}}곳 중 {{cov.fineNs}}곳을 담습니다. 9곳 중 9곳이라는 결과는, 실제로 맞는 비율이 약 66%에서 100% 사이인 범위라면 어느 것과도 어긋나지 않습니다. 지점 사이의 흩어짐 τ는 {{fitSites}}개 지점에 기댑니다.
- **창어 6호 범위에는 두 가지 판이 있습니다.** 지도는 그곳에서 {{s.ce6.lo}}에서 {{s.ce6.hi}} ppb를 공개합니다. 채점할 때는 측정값 자체의 불확실성({{ce6.sig}} ppb)만큼 넓혀 {{ce6.sLo}}에서 {{ce6.sHi}} ppb가 됩니다. 넓힌 구간은 채점에만 씁니다.
- **아폴로 17호 주황색 유리를 빼면.** 화산성 주황색 유리 흙 74220을 빼고 다시 맞추어도 같은 선택과 같은 결과가 나옵니다. 구간 점수 {{shorty.score}}, 중심 전체 양 {{t.shorty}} t(관계식에 따라 {{t.shorty}}에서 {{t.shortyHi}} t)입니다.

**쉽게 말하면.**
- 착륙 지점 {{fitN}}곳을 하나씩 맞춤에서 빼고 그곳을 예측하면 측정값과 약 {{looB1}} ppb 차이가 납니다. 채점할 수 있는 유일한 새 지점인 창어 6호에서는 {{e.ce6}} ppb 차이가 납니다.
- {{fitN}}개 지점은 모두 앞면의 저위도에서 중위도에 있고, 대부분 월해입니다. 뒷면과 극지방을 보정하는 자료는 없습니다.
- 지도는 한 착륙 지점의 스테이션들에 대한 평균을 스테이션마다 몇 그램의 흙과 비교합니다.
- 전체 흙 값에는 입자 크기의 큰 영향이 감춰져 있습니다. 헬륨 대부분은 100 µm보다 고운 알갱이에 있습니다. 아폴로 17호의 한 흙에서 ³He는 가장 고운 부분의 8.8 ppb에서 굵은 알갱이의 1.0 ppb까지 떨어집니다 [S24].
- 아폴로 지질학자 한 명은 시료가 채취와 보관 중에 헬륨을 잃어 실험실 값이 실제보다 낮으며, 많게는 40%까지 낮을 수 있다고 주장했습니다 [S1]. 그 손실을 측정한 사람은 없습니다. 사실이라면 보정과 지도의 모든 값도 실제보다 낮은 셈입니다.

**맞춤에 넣지 않은 자료.** 창어 5호(폭풍의 대양, 2020)와 창어 6호(뒷면, 2024)의 흙은 맞춤에 넣지 않고 독립 검증에 씁니다(12절) [S32, S46, S49]. 창어 5호는 채점도 하지 않습니다. Zhang et al. (2023)이 그 흙으로 티타늄 지도를 학습시켰기 때문입니다. 둘 중 하나라도 맞춤에 넣으면 새 모델 버전이 됩니다.

### 6. 해상도

- 분석 격자: 0.25° (적도에서 약 7.6 km).
- 앞면 상세 자료: 약 400 m, 같은 공식으로 계산(3절).
- 실제 세밀함은 픽셀보다 거칩니다. {{fitSites}}개 지점의 스테이션 평균으로 맞춘 모델은 국지적 변화를 구분할 수 없습니다. 지도는 크레이터 하나가 아니라 용암 평원 규모로 읽어 주세요.

### 7. 불확실성

- 표시한 범위는 각 칸에서 중심값에 1.645 × s를 더하고 뺀 것입니다. s는 지점 평균의 흩어짐, 맞춘 직선의 불확실성, 티타늄의 불확실성, 대안 관계식과의 차이를 합친 값이며, 하한값은 {{floor}} ppb입니다(2절, 4단계).
- **범위가 뜻하는 확률.** 90% 범위로 만들었습니다. 착륙 지점을 하나씩 맞춤에서 빼 보면 {{cov.calN}}곳 중 {{cov.cal}}곳이 범위 안에 들었고, 창어 6호도 들었습니다. 9곳과 새 지점 1곳으로는 이 범위가 90%의 경우에 맞는지 말하기에 너무 적습니다.
- 시료에서 헬륨이 빠져나갔을 가능성(실험실 값이 실제보다 낮으며, 많게는 40%까지 낮을 수 있음)과, 학습 과정 때문에 드러나지 않는 티타늄 지도의 오차는 포함하지 않습니다. 계산된 구간이 아닌 대략적인 판단으로, 월해 값은 절반 정도, 고지대 값은 두 배 이상 틀릴 수 있습니다.
- 발표된 전체 양은 주로 깊이와 밀도 선택 때문에 약 네 배까지 차이가 납니다. 약 650,000에서 660,000 t (Fa and Jin 2007, 2010) [S5, S6], 약 100만 t (Wittenberg et al. 1986) [S4], 약 250만 t (Slyuta et al. 2007, 그중 87%가 두꺼운 고지대 흙이며, 4.4에서 10.1 m의 레골리스와 1,900에서 2,000 kg/m³로 계산) [S23]입니다. Helunar의 중심값 {{t.central}} t(관계식에 따라 {{t.rangeLo}}에서 {{t.rangeHi}} t, 하한 {{t.low}} t, 상한 {{t.high}} t)은 위도 {{maxLat}}° 아래의 표층 3 m만 센 값이므로 달 전체, 전체 깊이 값과 직접 비교할 수 없습니다.

### 8. 한계

1. **극지방은 알 수 없습니다.** 일부 연구자는 매우 차가운 극지방 흙이 헬륨을 두 배 이상 간직할 수 있다고 주장합니다 (한 이론적 추정에서는 최대 약 44 ppb이며, 약하게 결합된 값이고 근거 문헌이 없음) [S23]. Crawford (2015)는 이것이 "현재 알려져 있지 않다"고 밝힙니다 [S1]. 차갑거나 그늘진 흙에 남는 헬륨의 측정값을 2015년부터 2026년까지의 문헌에서 찾아보았지만, 상한이나 하한으로 쓸 수 있는 값은 찾지 못했습니다. 우리가 쓰는 티타늄 지도도 {{maxLat}}°에서 끝납니다. 그래서 위도 {{maxLat}}° 이상에서는 모든 헬륨-3 레이어가 비어 있습니다. 극지방 레이어를 만들려면 극지방이나 차가운 흙의 헬륨 측정값이 필요합니다. 흙을 가열하는 착륙선이나 귀환한 극지방 시료에서 얻어야 합니다.
2. **위도는 거의 검증되지 않았습니다.** {{fitN}}개 착륙 지점은 모두 적도에서 27° 이내에 있습니다. 남위 41.6°의 창어 6호는 범위 안에 듭니다. 모델은 위도 {{maxLat}}°까지 헬륨-3 보존이 위도에 따라 달라지지 않는다고 가정합니다. 약 42°를 넘는 곳에는 채점할 수 있는 시료가 없어 이 가정을 검증하지 못했습니다.
3. **가장 좋은 곳은 시료가 없습니다.** 중심값이 가장 높은 곳에는 시료가 없습니다.
4. **티타늄은 일메나이트의 대리 지표입니다.** 유리질이면서 티타늄이 풍부한 흙에는 헬륨이 적을 수 있습니다. 아폴로 17호의 주황색 흙은 낱알로 된 일메나이트가 거의 없고 노출도 매우 적었던 화산 유리로 [S63], TiO₂가 8.6 wt%이지만 가장 고운 부분에서도 1.1 ppb에 그칩니다 [S24]. 창어 5호 연구에서는 일메나이트 알갱이의 유리질 가장자리 속 기포에 헬륨이 갇혀 있는 것을 발견했습니다 [S13].
5. **티타늄 지도는 같은 흙으로 학습했습니다.** 착륙 지점에서의 오차가 다른 곳보다 작으므로, 5절의 검증은 낙관적입니다.
6. **성숙도 항이 없습니다.** 신선한 크레이터 분출물은 지도가 보여 주는 것보다 헬륨이 적을 가능성이 높습니다.
7. **농도는 매장량이 아닙니다.** 지도는 흙 속에 있을 수 있는 양을 보여 줄 뿐, 회수하거나 팔 수 있는 양이 아닙니다. 시나리오 도구(9절과 10절)는 가정에 따른 시나리오입니다.
8. **정적인 그림입니다.** 모델은 시간에 따른 헬륨 손실을 시뮬레이션하지 않습니다.
9. **지도에 희미한 줄무늬가 있습니다.** Kaguya 티타늄 지도에는 남북 방향의 희미한 줄무늬가 약 1.1° 간격으로 나타나는데, 이는 한 궤도와 다음 궤도 사이의 거리입니다. 우리 지도에도 이 줄무늬가 그대로 남아 있습니다. 서쪽 평원에서 줄무늬가 추정값을 올리거나 내리는 폭은 최대 약 0.3 ppb로, 추정 범위보다 훨씬 작습니다.

### 9. 유망도 점수

유망도 점수는 밝힌 가정에 따라 장소를 0에서 100으로 순위를 매깁니다. 자원량 추정이 아니며, 분류된 광물 자원량을 얻으려면 현장 시료 채취가 필요합니다. 모든 가중치는 바꿀 수 있고, 링크에 가중치가 담기므로 공유한 지도를 그대로 재현할 수 있습니다.

**검증되지 않음.** 이 점수는 모델의 가정 아래에서 장소의 순위를 매깁니다. 어떤 측정도 이 순위를 검증하지 않았습니다. 0.25° 분석 셀(약 7.6 km)은 정찰용으로만 써야 합니다.

**조건.** 다음 중 하나라도 해당하면(해당 레이어가 있는 경우) 점수를 매기지 않습니다. 원 안에서 작업 가능한 면적(경사 10° 이하)이 20% 미만(이 비율이 없으면 평균 경사 15° 초과), 암석이 표면의 5% 넘게 덮음, 레골리스 두께 1 m 미만(이 조건은 실제로 적용되지 않습니다. 모델 두께가 어디서나 2.5 m 이상이기 때문입니다). ³He를 추정하지 않는 곳(위도 {{maxLat}}° 이상, 그리고 비워 둔 빈틈 칸)에도 점수를 매기지 않습니다. 다른 요인이 품위를 대신할 수 없기 때문입니다.

**요인.** 각 요인은 범위를 제한한 선형 램프 `s = clamp((x - x0) / (x1 - x0), 0, 1)`로 0에서 1 사이 숫자가 됩니다.

| 요인 | 입력 | 점수 0 기준 | 점수 1 기준 | 기본 가중치 | 이유 |
|---|---|---|---|---|---|
| 품위 | {{model}} 중심 ³He (ppb) | 3 ppb | 18 ppb | 35 | 생산량은 품위에 비례해 늘어남. 18 ppb는 측정된 모든 전체 흙보다 높으며, 그 이상은 외삽 |
| 채굴 가능 깊이 | min(레골리스 두께, 3 m), 모델 레골리스 레이어(Rajšić et al. 2026) [S39] | 1 m | 3 m | 0 | 설계안은 3 m까지 굴착 [S22, S34]. 모델 두께가 어디서나 2.5 m 이상이라 이 요인은 모든 곳에서 0.75에서 1 사이가 되어 장소를 구별하지 못함. 그래서 가중치 0 |
| 지형 | 작업 가능 점수(원 안에서 경사 10° 이하인 면적 비율, LOLA 237 m 픽셀 기준: 30%는 0, 90%는 1)와 암석 점수(Diviner 암석 피복률: 0.5% 이하는 1, 2% 이상은 0) 중 낮은 값 [S29, S54] | | | 30 | 풍부하지만 험한 곳은 유망지가 아님. 낮은 점수를 택해 평탄하지만 암석이 많은 곳이 높은 점수를 받지 않게 함. 셀 평균 암석이 2%를 넘으면 셀 어딘가에 새로운 분출물이 있다는 뜻 |
| 가까운 실측 시료 | ³He 입력 품질(Kaguya 티타늄 1, 앙상블 채움 0.5) × ³He를 측정한 가장 가까운 지점까지의 거리(100 km 이내 1, 1,500 km 이상에서 0.3까지 감소) | | | 10 | 측정된 흙에서 멀거나 더 거친 채움 자료를 쓰는 곳은 할인. 품위가 높다고 오르지 않음 |
| 지구와의 교신 | 지구 직하점에서 잰 경도: 80° 이내는 1, 80°에서 100°는 0.5, 그 너머는 0 | | | 10 | 지구와 직접 무선 교신하면 중계 위성이 필요 없음 |
| 일조 | 평균 일조, 위도 60° 이상에서만 사용 | 40% | 90% | 5 | 적도 부근은 어디나 일조가 약 50%여서 장소를 구분하지 못함 |

**입력.** 2026-12-20부터 지형 요인은 궤도에서 측정한 두 레이어를 씁니다. LOLA 237 m 픽셀 중 경사 10° 이하인 비율과 Diviner 암석 피복률(약 1 m 이상 암석)입니다 [S54]. 둘 다 0.25° 셀(약 7.6 km)의 평균이고, 경사 기준 거리 474 m로는 바위와 작은 크레이터가 보이지 않으므로 실제 지면은 더 거칩니다. 작업 가능 비율이 없는 곳에서는 평균 경사 셀을 씁니다. 일조는 위도 60° 이상에서만 씁니다(설계상 제외, 표 참고).

그래서 극지방이 아닌 곳에서 균형 가중치는 품위 35, 지형 30, 가까운 실측 시료 10, 지구와의 교신 10만 남고, 비율로는 41%, 35%, 12%, 12%가 됩니다.

**결합.** `Score = 100 × Σ(wᵢ · sᵢ) / Σwᵢ`. 그 장소에 입력 레이어가 있는 요인만 계산합니다. 레이어가 없으면 그 요인을 빼고 가중치를 다시 조정하며, 장소 보고서에 빠진 요인을 밝힙니다.

**사전 설정.**

| 사전 설정 | 품위 | 깊이 | 지형 | 가까운 실측 시료 | 지구와의 교신 | 일조 |
|---|---|---|---|---|---|---|
| 균형 (기본) | 35 | 0 | 30 | 10 | 10 | 5 |
| 품위만 | 100 | 0 | 0 | 0 | 0 | 0 |
| 안전 착륙 | 25 | 0 | 50 | 10 | 10 | 0 |
| 적도 채취기 | 40 | 0 | 35 | 0 | 15 | 0 |

이 틀은 아르테미스 III 착륙 지역의 순위를 매기는 데 쓰인 다기준 방법(Peña-Asensio et al. 2025) [S37]을 본떴습니다. ³He 품위와 공학적 요인을 결합한 발표된 방법은 찾지 못했습니다.

### 10. 채굴 시나리오

이 계산기는 "이런 가정에서 기계 한 대가 이곳에서 얼마나 생산할까?"에 답합니다. 매장량이 아닌 시나리오이며, 결코 예측이 아닙니다.

**기본값.**

| 입력 | 기본값 | 출처 |
|---|---|---|
| 품위 C | 해당 장소의 {{model}} 중심값 | 2절 |
| 굴착 깊이 d | 3 m | Wisconsin Mark II와 III 채굴기 [S34, S35] |
| 겉보기 밀도 ρ | 1.66 t/m³ | [S33]; Mark II 굴착 고랑과 일치 (1,258 t/h ÷ (11 m × 3 m × 23 m/h)) [S34] |
| 굴착 속도 R | 100 t/h | Interlune 굴착기 설계 목표, 입증되지 않음 [S40] |
| 연간 가동 시간 H | 3,942 h (낮 동안만, 태양열) | [S22, S35] |
| 고운 입자 선별 | 켬: 질량의 45%와 ³He의 90%를 남김 | [S22, S34] |
| 가열 온도 | 700 °C | [S22, S34] |
| 방출 비율 | 아래 곡선에서; 700 °C에서 0.85 | [S22, S43] |
| 포집과 동위원소 분리 | 0.90 | 가정, 전체 과정이 Mark II 생산량을 재현하도록 정함 |
| 열 회수 | 85% | [S22, S34] |
| 비열 | 0.78 kJ/(kg·K) | Wisconsin 가열기(157 kg/s를 670 K 가열하는 데 82 MW)에서 유도 [S22] |
| 전력 | 굴착 톤당 0.28 kWh | Mark III(1,258 t/h에 350 kW)에서 유도 [S35] |
| kg당 리터 | 7,430 L/kg | 몰 질량 3.016 g/mol, 22.414 L/mol |

**방출 곡선** (누적 ³He 방출 비율, 점 사이는 직선): 20 °C에서 0, 500 °C에서 0.50, 600 °C에서 0.70 (측정이 아닌 보간), 700 °C에서 0.85, 800 °C에서 0.95, 900 °C에서 0.96. 측정점: 아폴로 11호 흙 10084에서 500 °C까지 약 50%, 800 °C까지 약 95% (Pepin et al. 1970) [S42], 700 °C에서 80%에서 90% (Gibson 1971) [S43].

**공식.**

```
dug      = n × R × H                                 tonnes per year
area     = dug / (ρ × d × 10⁶)                       km² per year
heated   = dug × 0.45                                tonnes per year (sieving on)
η        = 0.90 × release(T) × 0.90                  overall recovery (0.69 at 700 °C)
He3      = dug × 1000 × C × 10⁻⁹ × η                 kg per year
liters   = He3 × 7,430
heat     = heated × 1000 × 0.78 × (T - 30) × (1 - 0.85) / 3.6×10⁶   MWh (thermal) per year
power    = heat / H                                  MW while running
electric = dug × 0.28 / 1000                         MWh per year
gas_i    = He3 × k_i
```

부산물 k (³He 1 kg당 방출되는 kg, 700 °C로 가열한 아폴로 11호 흙 하나 기준, 참고용) [S22]: 수소 6,100; 헬륨-4 3,100; 물 3,300; 일산화탄소 1,900; 이산화탄소 1,700; 메탄 1,600; 질소 500.

**일관성 확인.** Mark II 입력값(1,258 t/h, 3,942 h, 10 ppb)을 넣으면 계산기는 연간 약 34 kg, 연간 약 1 km², 약 48 GWh의 열을 내놓으며, 발표된 연간 33 kg과 가깝습니다 [S34, S35]. 포집 계수를 이 값에 맞춰 정했으므로, 독립적인 시험이 아니라 보정입니다.

**100 t/h 기계 한 대의 생산량** (낮 동안만, 기본값): 고요의 바다 중앙값인 {{med.tranq}} ppb에서 연간 약 2.0 kg, 10 ppb에서 2.7 kg, 20 ppb에서 5.4 kg. 비교하자면, 발표된 최대 구매량인 연간 10,000리터는 약 1.35 kg입니다.

**포함하지 않은 것.** 발사와 운송 비용, 기계 마모와 수리, 야간 가동, 달 먼지, 생산물을 지구로 보내는 에너지와 비용. 기계적 방출(가열 대신 분쇄나 교반)은 모델에 넣지 않았습니다. 헬륨을 주입한 모사토에서는 실험실에서 효과가 있었지만 실제 달 흙에서는 입증되지 않았습니다 [S22].


### 11. 재현성

- 코드(처리 과정, 보정 데이터셋, 스크립트)와 각 버전의 바탕이 된 연구 기록은 https://github.com/no-donut-for-you/lunar-he3 에 공개되어 있습니다. 공개된 각 격자의 매니페스트에는 모델 id({{model}})와 입력 자료가 담겨 있고, 이 페이지에는 공개 입력 지도로 중심 지도를 다시 계산하는 데 필요한 공식, 계수, 지점 값을 실었습니다.
- {{model}}을 계산하기 전에 그 규칙과 통과해야 할 검증을 적어 커밋했으며, 결과는 어떻게 나오든 그 뒤에 기록했습니다. 이전 버전은 바꾸지 않은 채 계속 내려받을 수 있습니다(13절).
- 계수, 입력 자료, 보정 표가 바뀌면 새 모델 버전이 되고, 무엇이 왜 바뀌었는지 날짜와 함께 기록합니다. 칸을 비우는 것처럼 데이터 파일만 바뀌면 같은 모델의 새 데이터 버전(현재 {{dataset}})이 됩니다.

### 12. 이 지도를 바꿀 수 있는 것

**독립 검증.** 달 흙 두 곳을 맞춤에서 빼고 검증에 썼습니다. ³He 값은 발표된 ⁴He 양과 ³He/⁴He 비율로 계산했습니다.

| 지점 | 측정 ³He (ppb) | 지도 중심값 (ppb) | 지도 범위 (ppb) | 범위 안? |
|---|---|---|---|---|
| 창어 5호 (2020, 폭풍의 대양), Li et al. 2023 | 3.74 (2.53에서 4.56) | {{s.ce5.c}} | {{s.ce5.lo}}에서 {{s.ce5.hi}} | 채점하지 않음 |
| 창어 5호, Zhang et al. 2024 | 11.2 (약 10.1에서 12.3) | {{s.ce5.c}} | {{s.ce5.lo}}에서 {{s.ce5.hi}} | 채점하지 않음 |
| 창어 6호 (2024, 뒷면), Zhang et al. 2026 | {{s.ce6.m}} (σ_truth {{ce6.sig}}) | {{s.ce6.c}} | {{s.ce6.lo}}에서 {{s.ce6.hi}} | 예 |

창어 6호에서 지도는 측정값 {{s.ce6.m}} ppb에 대해 {{s.ce6.c}} ppb를 보이며, 표시 범위 안에 있습니다 [S46]. {{prevModel}} 모델은 그곳에서 {{p.s.ce6.c}} ppb를 보였습니다. 창어 5호에서는 발표된 두 측정값이 약 세 배 차이 납니다. 3.7 ppb(Li et al. 2023)와 11.2 ppb(Zhang et al. 2024)로, 둘 다 전체 흙을 같은 방법으로 측정했지만 서로 다른 채취분입니다 [S32, S49]. **이 사이트 전체에서 창어 5호를 세는 방법.** 발표된 값이 두 개인 한 지점입니다. 한 번만 세며, 세 번째 측정으로 어느 값이 맞는지 가려질 때까지 범위 안이든 밖이든 채점하지 않습니다. 또 Zhang et al. (2023)이 창어 5호 흙으로 티타늄 지도를 학습시켰으므로, {{model}}에 대한 깨끗한 검증도 아닙니다. 지도의 {{s.ce5.c}} ppb는 두 값 사이에 있습니다.

**뒷면의 태양풍.** Zhang et al. (2026)은 창어 6호 흙의 헬륨이 같은 실험실에서 측정한 창어 5호 흙의 약 2.5분의 1 수준이고 일메나이트는 약 2.8분의 1 수준이라는 것을 밝히고, 흙이 헬륨을 얼마나 품는지에 일메나이트가 핵심적인 역할을 한다고 보고합니다 [S46, S49]. 뒷면에서 추가 태양풍의 효과가 보이지 않는다는 것은 이 수치에 대한 우리의 해석이며, {{prevModel}}부터 지도에 뒷면 태양풍 항이 없는 이유입니다.

**지도가 잘 통과하지 못하는 검증.** 한 실험실에서 측정했을 때 창어 5호 흙의 헬륨은 창어 6호 흙의 약 {{ce56.lab}}배입니다. 우리 지도는 약 {{ce56.map}}배로 봅니다({{s.ce5.c}} ppb와 {{s.ce6.c}} ppb). 두 흙의 차이가 지도에서는 측정값보다 작게 나타납니다.

흙의 성숙도(Kaguya OMAT)를 두 번째 단서로 넣어도 나아지지 않았습니다. 이전 버전에서 시험했을 때, 선형 항으로 넣으면 leave-one-out 오차가 커졌습니다. 젊은 용암 평원의 높은 값은 이 점을 염두에 두고 읽어 주세요.

**다음에 지도를 바꿀 것.**

- 착륙선에서 흙을 가열하고 나오는 기체를 측정하는 장비. Magna Petra가 ispace 착륙선(지금 일정으로는 미션 4 이후, 2029년 계획)에 예약한 NASA의 MSOLO 질량분석기, 그리고 2028년 상업 착륙선에 실릴 NASA 지원 Interlune 추출 탑재체입니다 [S47, S53]. 가열한 흙의 자료는 방출 곡선과 포집 계수도 검증합니다(10절).
- 귀환 시료의 실험실 헬륨-3 값: 창어 5호와 창어 6호 흙의 추가 측정, 그리고 앞으로의 시료 귀환 임무. 창어 7호와 창어 8호는 흙을 가져오지 않습니다.
- 측정값이 적은 흙에 기대는 아폴로 12, 14, 15호와 루나 16, 24호의 전체 흙 분석 추가.

지도를 검증하지 못하는 것: Griffin-1(빨라야 2027년 1월)은 남극 근처, 지도가 헬륨-3를 추정하지 않는 위도 {{maxLat}}° 이상 지역에 착륙합니다. 또 궤도에 있든, Griffin-1에 실리는 로버의 Interlune 카메라처럼 표면에 있든, 카메라는 흙의 성숙도와, 모델이 쓰는 단서인 티타늄을 읽습니다. 따라서 그 추정값으로는 티타늄으로 만든 지도를 검증할 수 없습니다 [S47].

새 측정값은 모두 공개된 지도와 비교하며, 모델이 바뀌면 새 버전이 됩니다(11절).

### 13. {{model}}에서 바뀐 점

{{model}} 모델({{modelDate}})은 {{prevModel}} 모델({{prevDate}})을 대신합니다. 규칙은 실행 전에 적어 커밋했으며, {{prevModel}} 모델과 새 값으로 다시 맞춘 {{prevModel}} 모델에 대해 통과해야 할 검증도 마찬가지였습니다(5절). 바뀐 점과 그 이유는 다음과 같습니다.

- **비교 기준이 되는 측정값.** Slyuta et al. (2007)이 정리한 값 대신 지점별 전체 흙 평균(T\*v2)을 씁니다. Slyuta 값은 아폴로 6개 지점과 루나 20호에서 전체 흙 평균이 아닙니다. 루나 16호와 루나 24호는 Slyuta 값을 그대로 씁니다. 이제 각 지점은 자체 측정 불확실성을 가지며, {{prevModel}}의 오차도 새 값으로 다시 계산했습니다(5절).
- **지점 간으로 맞춘 관계식.** He-3 = {{fx.c0}} + {{fx.c1}} × TiO₂. 아폴로 {{fitSites}}개 지점의 전체 흙 {{fitSoils}}개로 맞추어, 기울기가 지점 사이의 차이에서 나오게 했습니다. 지점 내 맞춤({{fx.r0}} + {{fx.r1}} × TiO₂)은 밝혀 둔 대안이며, 두 관계식이 서로 다른 곳에서 범위를 넓힙니다.
- **새 티타늄 지도.** LROC WAC와 Lunar Prospector를 섞은 지도 대신 Kaguya Multiband Imager 지도 두 개(Yang et al. 2023; Zhang et al. 2023)의 평균을 씁니다. 둘 다 아폴로와 루나 흙으로 학습했으므로 지점 검증은 낙관적입니다(5절).
- **월해 값은 낮아지고 뒷면 고지대 값은 높아집니다.** 뒷면 고지대의 중앙값은 {{p.med.far}}에서 {{med.far}} ppb로 올라갑니다. 창어 6호에서 중심값은 {{p.s.ce6.c}}에서 {{s.ce6.c2}} ppb로 내려가며(측정값 {{s.ce6.m}}), 그곳의 범위 {{s.ce6.lo}}에서 {{s.ce6.hi}} ppb는 이제 측정값을 담습니다. 범위는 전반적으로 좁아졌습니다.
- **전체 양은 거의 같습니다.** 중심 {{t.central}} t으로, 같은 면적에서 {{prevModel}}의 {{p.t.central}} t과 비슷하며, 관계식에 따른 범위 {{t.rangeLo}}에서 {{t.rangeHi}} t과 함께 공개합니다. 상한 전체 양은 {{p.t.high}} t에서 {{t.high}} t으로 줄어듭니다.
- **하한값**은 이제 가정이 아니라 착륙 지점에서 측정된 가장 낮은 스테이션 평균({{floor}} ppb, 아폴로 16호 스테이션 11)입니다.
- **앞면 상세 지도.** 400 m 지도도 새 공식으로 만들어서 값이 함께 바뀌었습니다.
- **바뀌지 않은 것.** 성숙도 항과 태양풍 항이 없습니다.

**데이터 버전 {{dataset}}(2026년 12월 22일): 같은 모델, 더 작은 지도.** 공식, 검증, 점수, 그리고 Kaguya 지도에서 읽은 모든 값은 그대로입니다. 채워 넣은 칸 가운데 두 무리가 이제 비어 있습니다.

- **위도 65°에서 70° 사이의 띠.** Kaguya 티타늄 지도는 {{maxLat}}°에서 끝납니다. 그 너머에서 이전 파일은 Kaguya 지도가 들어 있지 않은 앙상블을 썼습니다. 지도 전체에서 가장 높은 값이 그곳, 티타늄이 적은 고지대 흙에 있었으며, 귀환 시료로는 이를 검증할 수 없습니다. 이 값들은 극 근처의 밝은 점으로 보였습니다.
- **위도 {{maxLat}}° 아래의 칸 {{cut.cells}}개.** Kaguya 궤도 사이의 빈틈에 채운 값은 이제, 위도와 경도 {{cut.window}}° 이내에서 가장 높은 Kaguya 칸의 값에 {{cut.step}} ppb를 더한 값을 넘지 않을 때만 남습니다. 뺀 칸은 최대 {{cut.top}} ppb였는데, 그만큼 가까운 Kaguya 칸 가운데 {{cut.around}} ppb를 넘는 곳은 없습니다. 채운 칸 {{cut.filled}}개 가운데 나머지 {{cut.kept}}개는 남아 있으며, 품질 코드 1로 표시합니다.

빠진 부분에는 약 {{cut.t}} t이 들어 있었으므로, 중심 전체 양은 {{cut.before}} t에서 {{t.central}} t으로 바뀝니다. 400 m 앞면 지도도 같은 규칙을 따릅니다. 이 버전부터는 새 측정이나 외부 검토가 근거를 줄 때만 모델을 바꿉니다.

**버전 비교.**

| | {{model}} ({{modelDate}}) | {{prevModel}} ({{prevDate}}) |
|---|---|---|
| 비교 기준 측정값 | 지점별 전체 흙 평균 (T\*v2) | Slyuta et al. (2007) |
| 중심 관계식 | 지점 간, {{fx.c0}} + {{fx.c1}} × TiO₂ | 티타늄만, 지점 값 9개로 맞춤 |
| 티타늄 입력 | Kaguya Multiband Imager 평균 | LROC WAC와 Lunar Prospector 혼합 |
| 범위 | 중심 ± 1.645 s, 하한값 {{floor}} ppb | 세 버전의 차이를 고정 폭만큼 넓힘, 하한값 {{p.floor}} ppb |
| 위도 {{maxLat}}° 이상 | 모든 레이어에서 비어 있음 | 70°까지 값이 있고, 그 위는 비어 있음 |
| 지점 하나 빼기 오차, 새 값 | {{looB}} ppb | {{p.loo}} ppb |
| 구간 점수, 검증 10개, 새 값 | {{score}} | {{p.score}} |
| 창어 6호 중심값 (측정 {{s.ce6.m}}) | {{s.ce6.c2}} ppb, 범위 {{s.ce6.lo}}에서 {{s.ce6.hi}} | {{p.s.ce6.c}} ppb, 범위 {{p.s.ce6.lo}}에서 {{p.s.ce6.hi}} |
| 고요의 바다 중앙값 | {{med.tranq}} ppb | {{p.med.tranq}} ppb |
| 전체 양, 표층 3 m, 위도 {{maxLat}}° 아래 (하한, 중심, 상한) | {{t.low}}, {{t.central}}, {{t.high}} t | {{p.t.low}}, {{p.t.central}}, {{p.t.high}} t |
| 파일 | [downloads/lha-1.3.2](/downloads/lha-1.3.2/SHA256SUMS). 이전 데이터 버전 [1.3.1](/downloads/lha-1.3.1/SHA256SUMS)과 [1.3](/downloads/lha-1.3/SHA256SUMS)은 바꾸지 않고 보관 | [downloads/lha-1.2](/downloads/lha-1.2/SHA256SUMS)와 [downloads/lha-1.1](/downloads/lha-1.1/SHA256SUMS), 바꾸지 않고 보관 |

예측 성적표는 등록할 때의 값을 모두 그대로 둡니다. {{model}}의 값은 2026년 12월 22일에 두 번째 묶음으로 등록했으며, 이전 모델이 만든 첫 번째 묶음과 나란히 둡니다. 각 묶음은 그 모델의 예측으로 채점하고, 다른 버전의 값은 비교용으로만 보여 줍니다.

## 출처

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 to 167. https://doi.org/10.1177/0309133314567585 (프리프린트 https://arxiv.org/abs/1410.6865)
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. S1을 통해 인용.
- **S4** Wittenberg, L. J., Santarius, J. F. and Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 to 178. https://doi.org/10.13182/FST86-A24972
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 to 23. https://doi.org/10.1016/j.icarus.2007.03.014
- **S6** Fa, W. and Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 to 4009. https://doi.org/10.1007/s11434-010-4198-9
- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 to 388. https://doi.org/10.1029/1998GL900305
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth's plasmasheet. *Annales Geophysicae* 25, 2037 to 2044. https://doi.org/10.5194/angeo-25-2037-2007
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. and Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 to 325. https://doi.org/10.1016/j.icarus.2016.08.012
- **S8** NASA Science (2008). The Moon and the magnetotail ("takes about six days to cross", 통과하는 데 약 6일). https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail
- **S12** NASA JPL, PIA00302, Nearside of Earth's Moon as seen by Clementine (월해가 표면의 약 16%를 덮음). https://www.jpl.nasa.gov/images/pia00302-nearside-of-earths-moon-as-seen-by-the-clementine-spacecraft
- **S13** Li et al. (2022). Taking advantage of glass: capturing and retaining the helium gas on the Moon. *Materials Futures* 1, 035101. https://doi.org/10.1088/2752-5724/ac74af. 창어 5호 일메나이트의 헬륨 기포. 언론 보도: 중국과학원(2026-07-24), https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S14** Maybell Quantum과 Interlune의 공급 계약. The Quantum Insider, 2025-05-08. https://thequantuminsider.com/2025/05/08/maybell-quantum-secures-helium-3-supply-from-interlune-for-scalable-cryogenics/. 희석 냉동기 한 대에 약 5에서 40리터가 들어 있음(PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. AIAA ASCEND 2021, NASA KSC. https://ntrs.nasa.gov/citations/20210022801 (흙 10084는 Hintenberger et al. 1970, 온도에 따른 방출은 Pepin et al. 1970 인용)
- **S23** Slyuta, E. N., Abdrakhimov, A. M. and Galimov, E. M. (2007). The estimation of helium-3 probable reserves in lunar regolith. LPSC XXXVIII, abstract 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf
- **S24** Shukla, S., Tolpekin, V., Kumar, S. and Stein, A. (2020). *Remote Sensing* 12, 3350. https://doi.org/10.3390/rs12203350
- **S25** Ding, C. et al. (2023). *IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing* 16, 2764 to 2776. https://doi.org/10.1109/JSTARS.2023.3253499
- **S26** Sato, H. et al. (2017). Lunar mare TiO₂ abundances estimated from UV/Vis reflectance. *Icarus* 296, 216 to 238. https://doi.org/10.1016/j.icarus.2017.06.013
- **S27** Lemelin, M. et al. (2016). Kaguya Multiband Imager mineral maps (FeO, optical maturity), 도당 4픽셀. LPSC 47, abstract 2994. USGS Astrogeology 제공: https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/index.html. 관련 논문: Lemelin, M. et al. (2019), *Planetary and Space Science* 165, 230 to 243, https://doi.org/10.1016/j.pss.2018.10.003
- **S28** Prettyman, T. H. et al. (2006). Elemental composition of the lunar surface: analysis of gamma ray spectroscopy data from Lunar Prospector. *Journal of Geophysical Research* 111, E12007. https://doi.org/10.1029/2005JE002656. 데이터: PDS Geosciences Node (USGS GIS 변환), https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html
- **S29** Smith, D. E. et al. (2010). LOLA gridded data records, LRO-L-LOLA-4-GDR-V1.0. PDS Geosciences Node. https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/
- **S30** Speyerer, E. J. et al. (2011). LROC WAC global morphology mosaic. PDS Imaging Node. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/BDR/WAC_GLOBAL/
- **S31** Mazarico, E. et al. (2011). Illumination conditions of the lunar polar regions using LOLA topography. *Icarus* 211, 1066 to 1081. https://doi.org/10.1016/j.icarus.2010.10.030. 데이터: https://pgda.gsfc.nasa.gov/products/69
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). Weak influence of the secondary surface processes on the regolith of Chang'E-5 landing site. *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. ³He/⁴He (4.02 ± 0.11) × 10⁻⁴. 전체 흙 ³He 3.74 ppb(2.53에서 4.56)는 세 전체 흙 시료로 Supplementary Data 1을 바탕으로 Helunar가 계산한 값입니다.
- **S33** Carrier, W. D., Olhoeft, G. R. and Mendell, W. (1991). Physical properties of the lunar surface. In *Lunar Sourcebook*, Cambridge University Press.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf
- **S35** Gajda, M. E. (2006). A lunar volatiles miner. M.S. thesis, UWFDM-1304, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/fdm1304.pdf
- **S37** Peña-Asensio, E., Neira-Acosta, A.-S. and Sánchez-Lozano, J. M. (2025). Evaluating potential landing sites for the Artemis III mission using a multi-criteria decision making approach. *Acta Astronautica* 226, 469 to 478. https://doi.org/10.1016/j.actaastro.2024.10.049 (프리프린트 https://arxiv.org/abs/2406.19863)
- **S39** Rajšić, A. et al. (2026). New constraints on the spatial and temporal evolution of the lunar surface regolith. *Planetary Science Journal* 7, 166. https://doi.org/10.3847/PSJ/ae7a6f. 코드와 데이터: https://github.com/mattjsquared/lunar-surface-regolith
- **S40** Interlune과 Vermeer의 실물 크기 굴착기 시제품, 시간당 레골리스 100 t 처리 설계 (기업 발표, 2025). https://www.equipmentworld.com/technology/article/15746296/vermeer-helps-build-interlune-lunar-excavator-to-harvest-helium3
- **S42** Pepin, R. O. et al. (1970). Rare gases in Apollo 11 lunar material. S22를 통해 인용.
- **S43** Gibson, E. K. (1971). S34를 통해 인용.
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). Deeper solar wind penetration on the Moon's farside from noble gas records. *Nature Geoscience* 19, 887 to 892. https://doi.org/10.1038/s41561-026-02042-w. 창어 6호 레골리스: ³He 4.42 ppb(2.69에서 5.99), 발표된 ⁴He와 ³He/⁴He로 Helunar가 계산한 값입니다. 창어 6호의 ⁴He는 창어 5호의 약 2.5분의 1, 일메나이트는 약 2.8분의 1입니다.
- **S47** Interlune 장비: Astrobotic Griffin-1에 실리는 Astrolab FLIP 로버의 다중분광 카메라 (Astrolab, 2025-08-05), https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; NASA 자금으로 2028년 상업 착륙선에 실리는 탑재체 (Interlune, 2026-05-04), https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1: 빨라야 2027년 1월(NASA와 Voyager, 2026년 말, Wikipedia 경유, 2026-12-19 확인. Astrobotic의 마지막 업데이트(2025-10-24)는 2026년 7월 발사 기간을 제시), https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). Presence of non-solar derived krypton and xenon unveiled by Chang'e-5 lunar soils. *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. 창어 5호에서 퍼 온 흙의 하위 시료 9개: ³He 11.2 ppb, ⁴He (19.85 ± 2.1) × 10⁻² cm³ STP/g와 ³He/⁴He (4.20 ± 0.02) × 10⁻⁴로 Helunar가 계산한 값입니다.
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 to 7432. https://doi.org/10.1016/j.gca.2009.09.013. 태양풍 ³He/⁴He (4.64 ± 0.09) × 10⁻⁴.
- **S51** Li, C. et al. (2022). *National Science Review* 9, nwab188. https://doi.org/10.1093/nsr/nwab188. 창어 5호 전체 흙의 TiO₂ 약 5.0 wt%(XRF, 표 1).
- **S52** Li, C. et al. (2024). *National Science Review* 11, nwae328. https://doi.org/10.1093/nsr/nwae328. 창어 6호에서 퍼 온 흙의 TiO₂ 2.7 wt%(표 2). 현지 현무암은 5.08 wt%.
- **S53** ispace 2026 회계연도 1분기 실적 발표(2026-08-12): Magna Petra의 탑재체가 미션 3(현재 2028년)에서 미션 4 이후(2029년)로 옮겨졌습니다. https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Data: Diviner rock abundance, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, with the local-slope correction of Bandfield et al. (2016).
- **S55** Yang, C. et al. (2023). *Nature Communications* 14, 7554. 딥러닝으로 만든 Kaguya Multiband Imager 원소 지도. https://doi.org/10.1038/s41467-023-43358-0. 사용한 TiO₂ 지도: 창어 5호 흙을 넣지 않은 릴리스, figshare https://doi.org/10.6084/m9.figshare.24081438
- **S56** Zhang, L. et al. (2023). *Icarus* 397, 115505. https://doi.org/10.1016/j.icarus.2023.115505. 아폴로, 루나, 창어 5호 흙으로 보정한 Kaguya Multiband Imager TiO₂ 지도. 데이터: https://doi.org/10.5281/zenodo.7264329
- **S57** Eugster, O. et al. (1975). Proceedings of the 6th Lunar Science Conference, 1989 to 2007. 루나 20호 전체 흙, 분취 시료 한 개: ³He 2.33 ppb.
- **S58** Helunar 시료별 보정 데이터셋(2026): 논문 32편에서 모은 시료 106개의 발표된 헬륨 분석 685건으로, 스테이션, 전사 과정, 보정 내용을 담고 있으며 https://github.com/no-donut-for-you/lunar-he3 의 data/calibration/ 에 있습니다. 흙 화학 자료는 Handbook of Lunar Soils(Morris et al. 1983, JSC 19069)에서 가져왔습니다. https://www.lpi.usra.edu/lunar/samples/LunarSoils.pdf
- **S63** NASA Lunar Sample Compendium (Meyer, 2010), 시료 74220, 아폴로 17호 주황색 흙: 주황색 유리 66에서 84%, 검은색 유리 7에서 29%, 일메나이트 알갱이 최대 0.3%, 노출 지수(Is/FeO) 1로 극히 미성숙한 흙. https://curator.jsc.nasa.gov/lunar/lsc/74220.pdf

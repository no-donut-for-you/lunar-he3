---
id: methodology
title: "지도를 만드는 방법"
lang: ko
status: draft
updated: 2026-12-20
model: "{{model}}"
---

# 지도를 만드는 방법

## 짧게 보기

달 전체의 헬륨-3를 측정한 사람은 없습니다. 지도를 맞추는 데는 아폴로와 루나의 9개 착륙 지점에서 얻은 실험실 측정값을 쓰며, 모두 지구를 향한 면에 있습니다. 창어 5호와 창어 6호의 흙도 측정되었지만, 그 값은 아직 Helunar의 맞춤에 들어가지 않았습니다. 나머지 모든 곳은 추정값입니다.

Helunar 모델 {{model}}은 한 가지 단서, 곧 궤도에서 지도로 그린 티타늄으로 헬륨-3를 읽습니다. 티타늄 광물인 일메나이트가 풍부한 흙이 헬륨을 가장 잘 붙잡습니다. 이전 버전인 {{prevModel}}은 두 번째 단서로 그 장소가 받는 태양풍의 양을 더했고, 그래서 뒷면의 헬륨이 앞면보다 많게 나왔습니다. 시료는 이를 한 번도 뒷받침하지 않았고, 지금까지 측정된 유일한 뒷면 흙(창어 6호)은 일메나이트에 비례하는 헬륨을 담고 있습니다. 그래서 그 버전은 이제 대안 버전으로, 그리고 범위 안에만 남겨 둡니다.

얼마나 틀릴 수 있을까요? {{fitN}}곳의 착륙 지점을 하나씩 맞춤에서 빼 보면, 지도는 약 {{looB1}} ppb 차이가 납니다. 채점할 수 있는 유일한 새 지점인 창어 6호에서는 {{e.ce6}} ppb 차이가 납니다(측정값의 약 {{s.ce6.ratio}}배). 창어 5호는 발표된 두 측정값이 서로 달라(3.7 ppb와 11.2 ppb), 세 번째 측정으로 결론이 날 때까지 채점하지 않습니다.

범위의 의미: 같은 공정한 검증에서 착륙 지점 {{cov.calN}}곳 중 {{cov.cal}}곳이 범위 안에 들었고(약 {{cov.calPct}}%), 창어 6호는 범위 밖이었습니다. 범위는 대략 4분의 3 확률로 읽어 주세요. 확실한 것은 아닙니다. 범위의 하한은 {{floor}} ppb 아래로 내려가지 않으며, 이 값은 Helunar가 가정한 값입니다. 위도 70° 이상에서는 지도에 아무것도 표시하지 않습니다.

## 기술적 설명

### 1. 무엇을 지도로 그리는가

| 물리량 | 기호 | 단위 |
|---|---|---|
| 잘 섞인 상부 레골리스의 ³He 농도 | C | 질량 기준 ppb (ng/g) |
| 범위의 하한과 상한 | C_low, C_high | 질량 기준 ppb |
| 품질 코드 (티타늄 출처) | Q | 0, 1 (위도 70° 이상은 비어 있음) |
| 대안 버전 A (태양풍 플루언스 포함) | C_A | 질량 기준 ppb |
| 깊이 3 m까지 단위 면적당 ³He | I | g/m² (1 g/m² = 1 t/km²) |
| 지역의 부존량 | M = Σ I · A_cell | 톤 |

### 2. 모델 {{model}}

LHA-1은 Fa and Jin (2007) [S5]과 Johnson et al. (1999) [S7]의 구조에서 출발했습니다. ³He는 TiO₂에 따라 선형으로 증가하고, 그 장소가 받는 태양풍 플루언스에 비례합니다. Fa and Jin의 원래 계수는 공개되어 있지 않으므로, LHA-1은 공개 발표된 지점 값으로 자체 계수를 맞춥니다 [S23]. 이때 각 시료 지점에서 지도 자체가 읽는 TiO₂를 쓰므로, 아래 통계는 공개된 지도 그대로를 설명합니다. 버전 1.2부터는 플루언스 항이 없는 맞춤(B)이 중심 지도입니다. 플루언스 버전(A)은 밝혀 둔 대안 버전이자 범위의 일부로 남겨 둡니다(13절).

**1단계. 티타늄, T (wt%).** 도당 16픽셀로 평균한 LROC WAC TiO₂ [S26]와 Lunar Prospector 감마선 TiO₂ (Prettyman et al. 2006) [S28]를 섞어 씁니다. 2 wt% 미만에서는 WAC 제품이 자리표시 값만 보고하므로(제작자들은 이 검출 한계 아래의 변화가 실제 함량과 맞지 않는다고 밝힙니다), 2.5 wt% 이상에서는 WAC만, 1.5 wt% 이하에서는 Lunar Prospector만 쓰고 그 사이는 선형으로 섞습니다. 경계가 드러나지 않도록 섞는 비율은 살짝 부드럽게 만듭니다. 위도 68°에서 70° 사이에서는 점차 Lunar Prospector로 넘어갑니다. 하한은 0.3 wt%입니다. 각 칸에는 품질 코드가 붙습니다. 0 = 주로 WAC, 1 = 주로 Lunar Prospector (WAC가 검출 한계 부근이거나 미만). 위도 70° 이상에서는 품질 코드를 포함한 모든 헬륨-3 레이어가 비어 있습니다.

**2단계. 정규화 태양풍 플루언스, Fn (0에서 1), 대안 A에서만 사용.** λ를 위도, p를 지구 직하 자오선에서 잰 경도 방향 각거리(0에서 π, 라디안)라고 합니다. Shukla et al. (2020, 식 4) [S5, S24]가 정리한 Fa and Jin (2007)을 따라, 한 삭망월 동안 태양 고도로 가중한 선속 가운데 자기꼬리 안에서 잃지 않는 비율은 g(p)/2입니다.

```
g(p) = 2 + sin(p - fπ) - sin(p + fπ)    if p <= π(0.5 - f)
g(p) = 1 + sin(p - fπ)                  if π(0.5 - f) < p <= π(0.5 + f)
g(p) = 2                                if p > π(0.5 + f)
Fn   = cos(λ) · (2 - s · (2 - g(p))) / 2
```

- f = 4.5 / 29.53 = 0.152: 달은 각 삭망월마다 보름달 전후 약 4.5일을 지구의 자기꼬리 안에서 보냅니다 (Hapgood 2007) [S44]. 발표된 통과 시간은 약 4일에서 6일입니다(NASA는 약 6일 [S8]). 4.5일은 Hapgood의 값이며, Shukla et al. (2020)은 f를 0.14에서 0.27까지 시험합니다 [S24].
- s = 0.77: 달이 자기꼬리 안에 있는 동안 꼬리가 막는 선속의 비율(Hapgood의 수치가 아니라 Helunar가 유도한 값). 꼬리 안에서도 달은 약 108시간 중 약 25시간 동안 플라스마 판과 만납니다 (Hapgood 2007은 한 달에 10에서 40시간으로 제시) [S44].
- 제외되는 날은 태양이 앞면 중심 위로 높이 떠 있는 때이므로, 태양 고도로 가중한 총량에서 큰 비중을 차지합니다. 그 결과 Fn은 앞면 중심에서 0.65, 뒷면 적도에서 1.00입니다.

시료로는 이 차폐 효과를 제약할 수 없습니다. A를 s를 0(차폐 없음)에서 1(완전 차폐)까지 바꿔 다시 맞추면 하나 빼기 교차 검증(leave-one-out) 오차가 2.68에서 3.67 ppb이며, 차폐가 전혀 없을 때 가장 좋습니다. 플루언스 항이 없는 B는 그보다도 낫습니다({{looB}} ppb). 그래서 {{model}}은 B를 중심 지도로 씁니다. A는 s = 0.77을 유지합니다. 자기꼬리의 물리가 어느 정도의 차폐를 요구하기 때문입니다. 창어 6호 흙은 뒷면의 추가 플루언스에 반하는 두 번째 단서입니다. Zhang et al. (2026)은 이 흙의 헬륨이 같은 실험실에서 측정한 창어 5호 흙보다 약 2.5배 적고, 이는 일메나이트(약 2.8배 적음)와 맞으며 모델이 뒷면에 주는 추가 태양풍과는 맞지 않는다고 봅니다(12절) [S46, S49].

**3단계. 농도 (중심값, 보정 B).**

```
C = {{fx.B0}} + {{fx.B1}} · T
```

B에는 위도 항도 플루언스 항도 없습니다. 위도 26°(가장 높은 위도의 시료 지점인 아폴로 15호)에서 70° 사이에서 헬륨-3 보존이 위도에 따라 줄지 않는다고 가정합니다. 이를 검증하는 시료는 없습니다. 대안 A는 cos(위도)에 따라 줄어들며, 위도 60°에서 70° 사이에서는 B가 A의 약 두 배를 보입니다(8절).

**4단계. 범위에 쓰는 두 가지 대안 버전.**

| 버전 | 공식 | 근거 |
|---|---|---|
| B, {{model}} (중심) | {{fx.B0}} + {{fx.B1}}·T | 지도의 TiO₂로 {{fitN}}개 지점 값에 맞춤 [S23] |
| A, 플루언스 포함 ({{prevModel}}의 중심) | ({{fx.A0}} + {{fx.A1}}·T) · Fn / {{fx.fRef}} | 같은 {{fitN}}개 지점. {{fx.fRef}}는 아폴로 6개 지점의 평균 Fn. 별도 레이어 he3_alt_a로 공개 |
| C, Ding et al. 2023 | 1.379 + 1.072·T | 아폴로 12, 14, 15, 16, 17호 흙으로 발표된 맞춤, R² = 0.81 [S25] |

**5단계. 범위.** 각 칸에서:

```
w      = {{w}} ppb + 1 ppb × L   (L = TiO₂ 혼합에서 Lunar Prospector의 비율, 0에서 1)
C_low  = min(A, max({{floor}}, min(A, B, C) - w))
C_high = max(A, B, C) + w
```

{{w}} ppb는 {{fitN}}개 지점에서 구한 두 하나 빼기 교차 검증 평균 제곱근 오차 중 큰 쪽입니다 (A {{looA}} ppb, B {{looB}} ppb, 5절). 그래서 중심 버전이 바뀌었다고 범위가 좁아지지 않습니다. 추가 ppb는 Lunar Prospector만 쓰는 곳에서 1 ppb 전부가 더해지며, Lunar Prospector 티타늄의 성긴 해상도(약 60 km)를 반영합니다. 하한은 언제나 A를 포함합니다.

**하한값 {{floor}} ppb는 가정입니다.** 이 값이 없으면 고지대 대부분에서 하한이 0 ppb가 되는데, 그런 값을 보인 달 흙은 없습니다. {{floor}} ppb는 보정 자료에서 가장 낮은 지점 값(아폴로 16호, 1.4 ppb)에, 찾을 수 있었던 가장 낮은 "전체 흙 분석 한 건과 그 지점 평균의 비"(창어 5호, 3.74 ppb에 대한 2.53, Li et al. 2023)를 곱한 값입니다 [S23, S32]. 측정값이 아닙니다. 지도 면적의 {{floorArea}}%에서 하한이 이 값에 걸리며, 하한 전체 양의 {{floorShare}}%를 이 하한값이 차지합니다(4절). 대신 창어 5호 두 연구의 평균을 쓰면 {{floorAlt}} ppb가 되고, 하한 전체 양은 {{t.low}} t에서 {{t.lowFloorAlt}} t으로 줄어듭니다. 검증 지점 가운데 하나인 창어 6호도 비교한 비율 중 하나입니다.

**6단계. 성숙도.** Fa and Jin (2007)과 Johnson et al. (1999)은 흙의 성숙도를 포함합니다. 쓸 수 있는 발표된 계수가 없어서 {{model}}은 성숙도를 빼었습니다. 광학 성숙도(OMAT) 지도는 참고용 별도 레이어로만 보여 줍니다.

**7단계. 표시.**
- 18 ppb를 넘는 값은 외삽으로 표시합니다. 확인한 전체 흙 최고값은 17.9 ppb입니다 (아폴로 11호 흙 10084의 한 분석) [S22]. 값을 잘라 내지는 않습니다. 18 ppb를 넘는 곳은 작은 지점 몇 곳뿐입니다 (지도 면적의 약 {{over.share}}%). 가장 높은 값은 {{over.lat}}, {{over.lon}} 부근의 약 {{over.max}} ppb입니다. 티타늄 지도 제작자들이 고위도 이상값을 믿지 말라고 경고하므로, 위도 60°보다 높은 곳에서 15 wt%를 넘는 WAC 티타늄 값은 인공적인 오류로 보고 뺍니다.
- 위도 70° 이상에서는 격자, GeoTIFF, 지도 타일, 내려받기 파일 모두에서 헬륨-3 레이어가 전부 비어 있습니다. 그곳에는 시료가 없고, WAC 티타늄 지도는 70°에서 끝나며, 매우 차가운 극지방 흙이 헬륨을 더 많이 간직하는지 아무도 모릅니다 (8절). 전체 양은 위도 70° 아래의 달에 대한 값입니다.

### 3. 입력 자료

분석 격자는 0.25° (1440 × 720칸), 단순 원통 도법이며, 반지름 1,737.4 km인 IAU 달 구 위에서 경도는 동쪽을 양수로 -180°에서 180°까지입니다. 한 칸은 적도에서 약 7.6 km입니다. 표시용 지도는 같은 모델을 도당 16픽셀(약 1.9 km)로 씁니다.

| 입력 | 데이터 | 원래 해상도와 범위 | 출처 표기 |
|---|---|---|---|
| TiO₂ wt% (2.5 wt% 이상에서 단독, 1.5에서 2.5 wt% 사이는 혼합) | LROC WAC TiO₂ (Sato et al. 2017) [S26]. https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/ | 400 m, 남위 70°에서 북위 70°. 제작자들은 15 wt%를 넘는 값을 신뢰하기 어렵다고 표시 | NASA/GSFC/Arizona State University |
| TiO₂ wt% (1.5 wt% 이하에서 단독, 1.5에서 2.5 wt% 사이는 혼합) | Lunar Prospector 감마선 분광기 TiO₂ (Prettyman et al. 2006) [S28]. https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html | 2° (약 60 km), 전 지구 | NASA/LANL Lunar Prospector GRS team |
| FeO와 성숙도 (참고 레이어) | Kaguya Multiband Imager FeO와 광학 성숙도 (Lemelin et al.) [S27]. https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/ | 0.25°, 남위 50°에서 북위 50° | JAXA/SELENE; USGS Astrogeology 제공 |
| 기본 지도 | LROC WAC 전 지구 모자이크, 도당 64픽셀 [S30] | 약 474 m, 전 지구 | NASA/GSFC/Arizona State University |
| 고도, 경사 | LOLA 격자 데이터 LDEM_64 [S29] | 약 474 m, 전 지구 | NASA/GSFC LOLA Science Team |
| 일조, 영구 음영 | LOLA 평균 일조 및 영구 음영 지역 지도 (Mazarico et al. 2011) [S31]. https://imbrium.mit.edu/EXTRAS/ILLUMINATION/ | 원본 240 m를 약 950 m로 평균, 위도 65° 이상 | NASA/GSFC |
| 온도 | Diviner 볼로미터 최고 및 최저 온도 (Williams et al. 2017) [S45] | 0.5°, 전 지구 | NASA/GSFC/UCLA |
| 보정 값 | 지점별 ³He 값 (5절) | 점 | 5절 참고 |

**앞면 상세 자료(he3_fine).** 두 번째 헬륨-3 지도는 같은 모델({{model}}, 같은 계수, 다시 맞추지 않음)을 쓰되, WAC 티타늄을 0.25°로 평균하지 않고 원래 화소인 약 400 m(1/76°) 그대로 씁니다. 남위 60°에서 북위 60°, 서경 90°에서 동경 90°까지로, 달 기업들이 주목하는 앞면의 바다를 덮습니다. 바다만 골라내는 마스크가 없어서 이 범위 안의 고지도 계산합니다. 그곳을 확대하면 아틀라스가 이 지도를 그립니다. 보고서와 후보지 거르기의 수치는 계속 0.25° 격자에서 구합니다. 0.25° 칸으로 다시 평균하면 99.99%의 칸에서 공개 격자와 0.25 ppb 이내로 일치합니다. 크기 때문에 zip에는 넣지 않았으며, 데이터 페이지에서 따로 내려받을 수 있습니다(he3_fine과 범위 레이어). 한계는 다음과 같습니다.

- 불확실성은 줄지 않았습니다. 범위는 여전히 {{model}}의 범위({{w}} ppb에 버전 A, B, C의 차이를 더하고 {{floor}} ppb 하한값을 둔 것)이며, {{fitN}}개 지점으로 맞췄습니다. 400 m 화소라고 해서 오차가 400 m 수준인 것은 아닙니다.
- 맞춤에는 0.25° 칸으로 평균한 티타늄을 썼습니다. 이를 400 m 화소에 쓰는 것은 헬륨-3가 두 척도에서 똑같이 티타늄을 따른다고 가정하는 것이며, 아직 이를 검증한 것은 없습니다.
- 2 wt% 미만의 WAC 티타늄은 제작자가 넣은 1 wt%의 임시값입니다. 그래서 WAC가 혼합을 주도하는 곳에서는 그런 화소가 1 wt%로 나옵니다.
- 성숙도 항이 없어서, 헬륨이 적은 신선한 크레이터도 낮게 평가되지 않습니다. 400 m에서는 7.6 km에서보다 이 영향이 큽니다.
- 18 ppb를 넘는 값은 주 지도와 마찬가지로 외삽입니다. 홀로 밝은 화소는 풍부한 흙보다는 티타늄 지도의 오류일 가능성이 높습니다.
- 창어 5호와 창어 6호 검증은 그대로 적용됩니다(창어 6호에서 지도는 측정값의 약 {{s.ce6.ratio}}배를 보입니다).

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
| 고요의 바다 | {{med.tranq}} | 아폴로 11호: 15.1 [S23] |
| 폭풍의 대양 서부 | {{med.proc}} | 창어 5호: 3.7과 11.2, 두 연구 [S32, S49] |
| 뒷면 고지대 | {{med.far}} | 없음 |

위도 70° 아래 달의 3 m까지 전체 양(하한, 중심, 상한 레이어를 합산): 하한 약 {{t.low}} t, 중심 약 {{t.central}} t, 상한 약 {{t.high}} t. 대안 A는 약 {{t.altA}} t입니다. 비교하면 Fa and Jin (2007)은 달 전체에 대해 약 650,000 t을 제시합니다 [S5]. 위도 70° 이상에는 지도의 추정값이 없으므로, 그곳의 전체 양도 내지 않습니다.

- 중심 전체 양의 약 {{highland}}%는 티타늄이 적은 셀(품질 1, 대부분 고지대)에 있습니다. 이곳의 값은 주로 {{fitN}}개 지점 맞춤의 절편에 기대고 있습니다. 절편을 leave-one-out 범위 전체로 옮기면 {{t.icptLow}}에서 {{t.icptHigh}} t이 됩니다.
- 하한 전체 양은 {{floor}} ppb 하한값에 달려 있습니다(2절, 5단계). 이 값이 하한 전체 양의 {{floorShare}}%를 차지합니다. 하한값이 없으면 하한 전체 양은 약 {{t.lowNoFloor}} t, 대안인 {{floorAlt}} ppb를 쓰면 약 {{t.lowFloorAlt}} t입니다.

전체 양을 바꾸는 선택:
- 깊이에 따라 달라지는 밀도(Carrier 분포)를 쓰면 3 m까지 기둥 m²당 4,980 kg 대신 5,440 kg으로, 약 9% 많아집니다 [S33].
- 레골리스 전체는 3 m보다 두껍습니다. 월해에서 약 4에서 8 m(4.4에서 8.1 m), 고지대에서 약 10 m [S23], 또는 2026년 크레이터 기반 지도에서 약 4 m와 6 m [S39]입니다. 전체 깊이를 세면 특히 고지대에서 전체 양이 늘어납니다.

발표된 전체 양이 약 네 배까지 차이 나는 이유가 여기에 있습니다 (7절). 이 지도는 3 m까지의 전체 양만 보고하며, 그 점을 밝힙니다.

### 5. 보정과 검증

**데이터.** 아폴로와 루나 각 지점에 대해 Slyuta et al. (2007) [S23]이 정리한 "가장 대표적인" 전체 흙 ³He 값을 씁니다. Slyuta et al.은 이를 강하게 결합된(주입된) ³He 값으로 제시하며, 새로운 측정이 아니라 이전 실험실 연구에서 고른 값입니다. 티타늄은 각 착륙 지점 주변의 3 × 3 작은 칸(0.0625°, 전체 약 6 km 폭)에서 지도가 읽는 평균값이며, 이 표와 12절의 지도 값은 그 지점에서의 모델 값입니다. 내려받을 수 있는 he3.tif의 0.25° 칸 하나는 더 넓은 영역을 평균하므로 최대 약 1 ppb까지 다를 수 있습니다(아폴로 11호: 해당 칸 {{a11.cell}} ppb, 이 표 {{s.a11.c}}). 4절의 지역별 중앙값(고요의 바다 {{med.tranq}} ppb)은 더 넓은 영역을 쓰는 세 번째 값입니다.

**{{fitN}}개 지점과 지도 비교 ({{model}}, 공개된 그대로, {{fitN}}개 지점 전부로 맞춤).**

| 지점 | 측정 ³He (ppb) | 지도 중심값 (ppb) | 지도 범위 (ppb) | 지도 TiO₂ (wt%) | 범위 안? |
|---|---|---|---|---|---|
| 아폴로 11호 | 15.1 | {{s.a11.c}} | {{s.a11.lo}}에서 {{s.a11.hi}} | {{s.a11.ti}} | 예, 범위의 맨 위 |
| 아폴로 12호 | 7.1 | {{s.a12.c}} | {{s.a12.lo}}에서 {{s.a12.hi}} | {{s.a12.ti}} | 예 |
| 아폴로 14호 | 5.7 | {{s.a14.c}} | {{s.a14.lo}}에서 {{s.a14.hi}} | {{s.a14.ti}} | 예 |
| 아폴로 15호 | 4.4 | {{s.a15.c}} | {{s.a15.lo}}에서 {{s.a15.hi}} | {{s.a15.ti}} | 예 |
| 아폴로 16호 | 1.4 | {{s.a16.c}} | {{s.a16.lo}}에서 {{s.a16.hi}} | {{s.a16.ti}} | 예 |
| 아폴로 17호 | 8.0 | {{s.a17.c}} | {{s.a17.lo}}에서 {{s.a17.hi}} | {{s.a17.ti}} | 예 |
| 루나 16호 | 7.9 | {{s.l16.c}} | {{s.l16.lo}}에서 {{s.l16.hi}} | {{s.l16.ti}} | 예 |
| 루나 20호 | 3.1 | {{s.l20.c}} | {{s.l20.lo}}에서 {{s.l20.hi}} | {{s.l20.ti}} | 예 |
| 루나 24호 | 3.4 | {{s.l24.c}} | {{s.l24.lo}}에서 {{s.l24.hi}} | {{s.l24.ti}} | 예 |

구성상 범위 안에 듭니다. 범위를 바로 이 지점들로 만들기 때문입니다. 공정한 검증은 아래의 하나 빼기 교차 검증입니다.

아폴로 11호: Slyuta의 15.1 ppb는 흙 10084에 대한 전체 흙 분석 11건의 평균(11.8 ppb, 범위 9.2에서 17.9)보다 높습니다 [S22]. 11.8과 비교하면 지도가 더 가깝습니다.

**맞춤 통계 (9개 지점, 지도 TiO₂).**

| 버전 | R² | RMSE | 하나 빼기 교차 검증 RMSE |
|---|---|---|---|
| B, {{model}} (중심) | {{r2B}} | {{rmseB}} ppb | {{looB}} ppb |
| A, 플루언스 포함 (대안) | {{r2A}} | {{rmseA}} ppb | {{looA}} ppb |
| C, Ding 2023 (여기서 맞추지 않음) | 0.65 | 2.26 ppb | |

**공개 범위의 하나 빼기 교차 검증.** 각 착륙 지점을 나머지 8곳으로 맞춘 결과로 예측하며, 이때 계수와 범위 폭도 다시 맞춥니다. 창어 5호와 창어 6호는 한 번도 맞춤에 넣지 않습니다. 착륙 지점 {{cov.calN}}곳 중 {{cov.cal}}곳이 범위 안에 들었습니다. 독립 지점 가운데 창어 6호는 범위 밖이고, 창어 5호는 채점하지 않습니다(12절). 약 {{cov.calPct}}%인 이 비율이 범위가 뜻하는 바이며, 90% 구간이 아닙니다.

**공개 기준.** 실행 전에 적어 둔 규칙은 평균 구간 점수(Gneiting and Raftery 2007. 폭에 벗어난 양의 20배를 더한 값으로, 낮을수록 좋음)를 11개 검증으로 계산했으며, 창어 5호는 두 값의 폭(3.7에서 11.2 ppb)으로 넣었습니다. 이는 기준 자체의 셈법이며, 계산한 그대로 여기에 남깁니다. 점수는 {{score}}이고 {{prevModel}}은 {{p.score}}입니다(창어 5호의 두 값을 따로 세면 {{score12}}와 {{p.score12}}). {{model}}은 점수가 나빠지지 않고 {{fitN}}개 지점을 모두 공개 범위 안에 둘 때에만 {{prevModel}}을 대신하기로 했습니다.

**쉽게 말하면.**
- 맞춤에서 빼면 {{fitN}}곳의 착륙 지점은 약 {{looB1}} ppb 차이가 납니다(leave-one-out). 채점할 수 있는 유일한 새 지점인 창어 6호는 {{e.ce6}} ppb 차이가 납니다. 범위는 맞춘 두 버전 가운데 큰 쪽의 leave-one-out 오차인 {{w}} ppb만큼 넓힙니다.
- 지도는 {{fitN}}개 지점에서 평균 약 {{rmseB}} ppb 차이가 납니다. 아폴로 11호에서는 낮고(측정값은 표시 범위 안, 맨 위에 있음), 루나 24호에서는 높습니다(측정값의 약 {{s.l24.ratio}}배).
- 독립 검증 지점인 창어 6호에서 지도는 측정값의 약 {{s.ce6.ratio}}배를 보여 줍니다. 창어 5호는 발표된 두 측정값이 서로 달라 채점하지 않습니다(12절).
- 맞춤은 {{fitN}}개 점에 근거합니다. 9개 점으로는 이렇게 선택지가 많은 모델을 확정할 수 없습니다.
- 이 지점들에서는 플루언스 항이 있는 모델(A)이 티타늄만 쓴 모델(B)보다 덜 맞습니다. {{model}}부터 중심 지도는 B입니다. A는 범위 안에, 그리고 별도 레이어로 남겨 둡니다. 자기꼬리의 물리로 보면 여전히 어느 정도의 차폐가 일어나야 하기 때문입니다.
- 9개 지점은 모두 앞면의 저위도에서 중위도에 있고, 대부분 월해입니다. 뒷면과 극지방을 보정하는 자료는 없습니다.
- 지도는 7.6 km 칸의 평균을 한 지점의 몇 그램과 비교합니다.
- 전체 흙 값에는 입자 크기의 큰 영향이 감춰져 있습니다. 헬륨 대부분은 100 µm보다 고운 알갱이에 있습니다. 아폴로 17호의 한 흙에서 ³He는 가장 고운 부분의 8.8 ppb에서 굵은 알갱이의 1.0 ppb까지 떨어집니다 [S24].
- 시료는 채취와 보관 중에 헬륨을 잃었을 수 있으며, 아마 최대 40%까지 잃었을 수 있습니다 [S1]. 그렇다면 모든 값과 보정이 실제보다 낮은 셈입니다.

**맞춤에 넣지 않은 자료.** 창어 5호(폭풍의 대양, 2020)와 창어 6호(뒷면, 2024)의 흙은 맞춤에 넣지 않고 독립 검증에 씁니다(12절) [S32, S46, S49]. 다만 한 가지 선택에는 쓰였습니다. 범위의 하한값(2절, 5단계)은 개별 분석값의 비율에서 나오는데, 그중 가장 낮은 값이 창어 5호의 것이고, 비교한 비율 가운데 하나가 창어 6호였습니다. 맞춤에 넣으면 새 모델 버전이 됩니다.

### 6. 해상도

- 분석 격자: 0.25° (적도에서 약 7.6 km).
- 표시용 지도: 도당 16픽셀 (약 1.9 km), 같은 공식으로 계산.
- 실제 세밀함은 픽셀보다 거칩니다. 티타늄을 Lunar Prospector에서 가져온 곳(품질 1)은 약 60 km이고, 9개 지점으로 맞춘 모델은 국지적 변화를 구분할 수 없습니다. 지도는 크레이터 하나가 아니라 용암 평원 규모로 읽어 주세요.

### 7. 불확실성

- 표시한 범위는 각 칸에서 버전 A, B, C의 차이를 양쪽으로 {{w}} ppb씩 넓히고, 티타늄을 Lunar Prospector에서 가져온 곳은 최대 1 ppb를 더하고, 하한값을 {{floor}} ppb로 둔 것입니다 (2절, 5단계). 공식적인 신뢰 구간이 아니라 모델 간 차이입니다.
- **범위가 뜻하는 확률.** 착륙 지점을 하나씩 맞춤에서 빼 보면 {{cov.calN}}곳 중 {{cov.cal}}곳이 범위 안에 들었고(약 {{cov.calPct}}%), 채점할 수 있는 유일한 새 지점인 창어 6호는 범위 밖이었습니다. 따라서 흙의 값이 범위 안에 있을 확률은 대략 4분의 3으로 읽어 주세요. 90%도 아니고 확실한 것도 아닙니다. 9곳과 새 지점 1곳으로는 이보다 정확하게 말할 수 없습니다.
- 범위는 {{fitN}}개 보정 지점의 leave-one-out 오차만큼 넓힌 것이므로, 공개한 범위가 맞춤에 쓴 이 지점들을 덮는 것은 예상된 결과이지 검증이 아닙니다. 창어 6호에서는 측정값이 범위보다 낮습니다. 창어 5호는 채점하지 않습니다(12절).
- 하한은 가정인 {{floor}} ppb 하한값에 기댑니다(2절, 5단계).
- 티타늄 지도의 오차, B의 위도 가정(2절, 3단계), 시료 취급 중 손실 가능성(0%에서 +40%)은 포함하지 않습니다. 계산된 구간이 아닌 대략적인 판단으로, 월해 값은 절반 정도, 고지대 값은 두 배 이상 틀릴 수 있습니다.
- 발표된 전체 양은 주로 깊이와 밀도 선택 때문에 약 네 배까지 차이가 납니다. 약 650,000에서 660,000 t (Fa and Jin 2007, 2010) [S5, S6], 약 100만 t (Wittenberg et al. 1986) [S4], 약 250만 t (Slyuta et al. 2007, 그중 87%가 두꺼운 고지대 흙이며, 4.4에서 10.1 m의 레골리스와 1,900에서 2,000 kg/m³로 계산) [S23]입니다. Helunar의 중심값 {{t.central}} t(하한 {{t.low}} t, 상한 {{t.high}} t)은 위도 70° 아래의 표층 3 m만 센 값이므로 달 전체, 전체 깊이 값과 직접 비교할 수 없습니다.

### 8. 한계

1. **극지방은 알 수 없습니다.** 일부 연구자는 매우 차가운 극지방 흙이 헬륨을 두 배 이상 간직할 수 있다고 주장합니다 (한 이론적 추정에서는 최대 약 44 ppb이며, 약하게 결합된 값이고 근거 문헌이 없음) [S23]. Crawford (2015)는 이것이 "현재 알려져 있지 않다"고 밝힙니다 [S1]. 차갑거나 그늘진 흙에 남는 헬륨의 측정값을 2015년에서 2026년 문헌에서 찾아보았지만, 상한으로 쓸 수 있는 값은 찾지 못했습니다. 그래서 위도 70° 이상에서는 모든 헬륨-3 레이어가 비어 있습니다. 극지방 레이어를 만들려면 극지방이나 차가운 흙의 헬륨 측정값이 필요합니다. 흙을 가열하는 착륙선이나 귀환한 극지방 시료에서 얻어야 합니다.
2. **위도는 검증되지 않았습니다.** {{fitN}}개 보정 지점은 모두 적도에서 27° 이내에 있습니다. 버전 B는 위도 70°까지 헬륨-3 보존이 위도에 따라 달라지지 않는다고 가정하고, 버전 A는 태양풍 각도에 따라 줄어든다고 가정합니다. 위도 60°에서 70° 사이에서 두 버전은 약 두 배 차이 나며, 둘 다 범위 안에 있습니다.
3. **가장 좋은 곳은 시료가 없습니다.** 중심값이 가장 높은 곳에는 시료가 없습니다.
4. **티타늄은 일메나이트의 대리 지표입니다.** 유리질이면서 티타늄이 풍부한 흙은 헬륨을 잘 붙잡지 못합니다. 아폴로 17호 주황색 유리는 TiO₂가 8.6 wt%이지만 가장 고운 부분에서도 1.1 ppb에 그칩니다 [S24]. 창어 5호 연구에서는 일메나이트 알갱이의 유리질 가장자리 속 기포에 헬륨이 갇혀 있는 것을 발견했습니다 [S13].
5. **고지대 티타늄은 해상도가 거칩니다.** 2 wt% 미만에서는 티타늄을 약 60 km 해상도의 Lunar Prospector에서 가져오므로, 고지대 값은 매끄러운 평균입니다.
6. **성숙도 항이 없습니다.** 신선한 크레이터 분출물은 지도가 보여 주는 것보다 헬륨이 적을 가능성이 높습니다.
7. **농도는 매장량이 아닙니다.** 지도는 흙 속에 있을 수 있는 양을 보여 줄 뿐, 회수하거나 팔 수 있는 양이 아닙니다. 시나리오 도구(9절과 10절)는 가정에 따른 시나리오입니다.
8. **정적인 그림입니다.** 모델은 시간에 따른 헬륨 손실을 시뮬레이션하지 않습니다.

### 9. 유망도 점수

유망도 점수는 밝힌 가정에 따라 장소를 0에서 100으로 순위를 매깁니다. 자원량 추정이 아니며, 분류된 광물 자원량을 얻으려면 현장 시료 채취가 필요합니다. 모든 가중치는 바꿀 수 있고, 링크에 가중치가 담기므로 공유한 지도를 그대로 재현할 수 있습니다.

**검증되지 않음.** 이 점수는 모델의 가정 아래에서 장소의 순위를 매깁니다. 어떤 측정도 이 순위를 검증하지 않았으며, 창어 6호에서 지도는 측정된 ³He의 약 {{s.ce6.ratio}}배를 보입니다(12절). 0.25° 분석 셀(약 7.6 km)은 정찰용으로만 써야 합니다.

**조건.** 다음 중 하나라도 해당하면(해당 레이어가 있는 경우) 점수를 매기지 않습니다. 원 안에서 작업 가능한 면적(경사 10° 이하)이 20% 미만(이 비율이 없으면 평균 경사 15° 초과), 암석이 표면의 5% 넘게 덮음, 레골리스 두께 1 m 미만(이 조건은 실제로 적용되지 않습니다. 모델 두께가 어디서나 2.5 m 이상이기 때문입니다). ³He를 추정하지 않는 곳(위도 70° 이상)에도 점수를 매기지 않습니다. 다른 요인이 품위를 대신할 수 없기 때문입니다.

**요인.** 각 요인은 범위를 제한한 선형 램프 `s = clamp((x - x0) / (x1 - x0), 0, 1)`로 0에서 1 사이 숫자가 됩니다.

| 요인 | 입력 | 점수 0 기준 | 점수 1 기준 | 기본 가중치 | 이유 |
|---|---|---|---|---|---|
| 품위 | {{model}} 중심 ³He (ppb) | 3 ppb | 18 ppb | 35 | 생산량은 품위에 비례해 늘어남. 18 ppb는 측정된 전체 흙의 최고값이며, 그 이상은 외삽 |
| 채굴 가능 깊이 | min(레골리스 두께, 3 m), 모델 레골리스 레이어(Rajšić et al. 2026) [S39] | 1 m | 3 m | 0 | 설계안은 3 m까지 굴착 [S22, S34]. 모델 두께가 어디서나 2.5 m 이상이라 이 요인은 모든 곳에서 0.75에서 1 사이가 되어 장소를 구별하지 못함. 그래서 가중치 0 |
| 지형 | 작업 가능 점수(원 안에서 경사 10° 이하인 면적 비율, LOLA 237 m 픽셀 기준: 30%는 0, 90%는 1)와 암석 점수(Diviner 암석 피복률: 0.5% 이하는 1, 2% 이상은 0) 중 낮은 값 [S29, S54] | | | 30 | 풍부하지만 험한 곳은 유망지가 아님. 낮은 점수를 택해 평탄하지만 암석이 많은 곳이 높은 점수를 받지 않게 함. 셀 평균 암석이 2%를 넘으면 셀 어딘가에 새로운 분출물이 있다는 뜻 |
| 가까운 실측 시료 | ³He 입력 품질(카메라 티타늄 1, Lunar Prospector 0.5) × ³He를 측정한 가장 가까운 지점까지의 거리(100 km 이내 1, 1,500 km 이상에서 0.3까지 감소) | | | 10 | 측정된 흙에서 멀거나 티타늄 해상도가 거친 곳은 할인. 품위가 높다고 오르지 않음 |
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
| 품위 C | 해당 장소의 LHA-1 중심값 | 2절 |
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

**100 t/h 기계 한 대의 생산량** (낮 동안만, 기본값): 10 ppb에서 연간 약 2.7 kg, 20 ppb에서 연간 5.4 kg. 비교하자면, 발표된 최대 구매량인 연간 10,000리터는 약 1.35 kg입니다.

**포함하지 않은 것.** 발사와 운송 비용, 기계 마모와 수리, 야간 가동, 달 먼지, 생산물을 지구로 보내는 에너지와 비용. 기계적 방출(가열 대신 분쇄나 교반)은 모델에 넣지 않았습니다. 헬륨을 주입한 모사토에서는 실험실에서 효과가 있었지만 실제 달 흙에서는 입증되지 않았습니다 [S22].

### 11. 재현성

- 모델 코드(처리 과정과 보정 스크립트)는 아직 공개하지 않았습니다. 결정 기록과 함께 공개하며, 각 릴리스에는 DOI를 붙입니다. 그때까지는 공개된 각 격자의 매니페스트에 모델 id({{model}})와 입력 자료가 담겨 있고, 이 페이지에 공개 입력 지도로 중심 지도를 다시 계산하는 데 필요한 공식, 계수, 지점 값을 실었습니다.
- {{model}}을 계산하기 전에 그 규칙과 통과해야 할 검증을 적어 두고 날짜를 붙였으며, 결과는 어떻게 나오든 그 뒤에 기록했습니다. 이전 버전은 바꾸지 않은 채 계속 내려받을 수 있습니다(13절).
- 계수, 입력 자료, 보정 표가 바뀌면 새 모델 버전이 되고, 무엇이 왜 바뀌었는지 날짜와 함께 기록합니다.

### 12. 이 지도를 바꿀 수 있는 것

**독립 검증.** 달 흙 두 곳을 맞춤에서 빼고 검증에 썼습니다. ³He 값은 발표된 ⁴He 양과 ³He/⁴He 비율로 계산했습니다.

| 지점 | 측정 ³He (ppb) | 지도 중심값 (ppb) | 지도 범위 (ppb) | 범위 안? |
|---|---|---|---|---|
| 창어 5호 (2020, 폭풍의 대양), Li et al. 2023 | 3.74 (2.53에서 4.56) | {{s.ce5.c}} | {{s.ce5.lo}}에서 {{s.ce5.hi}} | 채점하지 않음 |
| 창어 5호, Zhang et al. 2024 | 11.2 (약 10.1에서 12.3) | {{s.ce5.c}} | {{s.ce5.lo}}에서 {{s.ce5.hi}} | 채점하지 않음 |
| 창어 6호 (2024, 뒷면), Zhang et al. 2026 | 4.42 (2.69에서 5.99) | {{s.ce6.c}} | {{s.ce6.lo}}에서 {{s.ce6.hi}} | 아니요 |

창어 6호에서 지도는 측정값의 약 {{s.ce6.ratio}}배를 보여 주며, 표시 범위를 벗어납니다 [S46]. 창어 5호에서는 발표된 두 측정값이 약 세 배 차이 납니다. 3.7 ppb(Li et al. 2023)와 11.2 ppb(Zhang et al. 2024)로, 둘 다 전체 흙을 같은 방법으로 측정했지만 서로 다른 채취분입니다 [S32, S49]. **이 사이트 전체에서 창어 5호를 세는 방법.** 발표된 값이 두 개인 한 지점입니다. 한 번만 세며, 세 번째 측정으로 어느 값이 맞는지 가려질 때까지 범위 안이든 밖이든 채점하지 않습니다. 지도의 {{s.ce5.c}} ppb는 두 값 사이에 있습니다. 유일한 예외는 창어 5호를 폭으로 미리 정해 둔 {{model}}의 공개 기준이며(5절), 그 점수는 계산한 그대로 보고합니다.

**차이 중 티타늄이 차지하는 몫.** 각 지점에서 궤도 값 대신 귀환 시료 흙에서 측정한 TiO₂를 넣고, 같은 플루언스와 범위 규칙으로 지도를 다시 계산했습니다 [S51, S52]. 창어 5호(지도 {{s.ce5.ti}} wt%, 흙 5.0 wt%)에서 지도는 {{s.ce5.cf}} ppb가 됩니다. Li et al. 2023 대비 차이의 약 {{s.ce5.cfShare}}%를 티타늄이 설명하며, 나머지는 젊고 덜 발달한 흙이 헬륨을 덜 붙잡기 때문일 가능성이 큽니다. 창어 6호(지도 {{s.ce6.ti}} wt%, 흙 2.7 wt%, 월해 바깥에서 온 분출물로 희석됨)에서는 {{s.ce6.cf}} ppb로, 측정값 4.42에 가깝습니다. 티타늄이 차이의 약 {{s.ce6.cfShare}}%를 설명합니다. 오차 전반에서 티타늄이 차지하는 몫은 아직 정해지지 않았습니다. 아폴로 17호에서 어떤 흙의 티타늄을 쓰느냐에 따라 달라지며, 월해 흙만 보면 8.4 wt%입니다.

**뒷면의 태양풍.** Zhang et al. (2026)은 창어 6호 헬륨이 같은 실험실에서 측정한 창어 5호 흙보다 약 2.5배 적고 일메나이트는 약 2.8배 적다는 점을 들어, 헬륨이 일메나이트를 따른다고 결론짓습니다. Helunar의 플루언스 항은 창어 6호 지점에 창어 5호의 약 1.3배 태양풍을 주므로, 예측 비율이 측정 비율에서 더 멀어집니다. 지점 한 쌍으로 결론을 낼 수는 없지만, 버전 A의 뒷면 추가 플루언스에 반하는 증거이며(플루언스 항이 없는 버전 B에는 유리한 증거) [S46, S49]. B의 더 나은 하나 빼기 교차 검증 오차와 함께, 이것이 {{model}}이 B를 중심 지도로 쓰는 이유입니다. 되돌아가는 규칙도 미리 정해 두었습니다. 한 번도 맞춤에 넣지 않은 새 흙이 세 곳 이상 나오고 그곳에서 A의 오차가 B보다 0.5 ppb 이상 작으면, A가 다시 중심이 됩니다.

흙의 성숙도(Kaguya OMAT)를 두 번째 단서로 넣어도 나아지지 않았습니다. {{prevModel}}에서 버전 A로 시험했을 때, 선형 항으로 넣으면 leave-one-out 오차가 3.34 ppb에서 4.30 ppb로 커졌습니다. 젊은 용암 평원의 높은 값은 이 점을 염두에 두고 읽어 주세요.

**다음에 지도를 바꿀 것.**

- 착륙선에서 흙을 가열하고 나오는 기체를 측정하는 장비. Magna Petra가 ispace 착륙선(현재 미션 4 이후, 2029년 계획)에 예약한 NASA의 MSOLO 질량분석기, 그리고 2028년 상업 착륙선에 실릴 NASA 지원 Interlune 추출 탑재체입니다 [S47, S53]. 가열한 흙의 자료는 방출 곡선과 포집 계수도 검증합니다(10절).
- 귀환 시료의 실험실 헬륨-3 값: 창어 5호와 창어 6호 흙의 추가 측정, 그리고 앞으로의 시료 귀환 임무. 창어 7호와 창어 8호는 흙을 가져오지 않습니다.

지도를 검증하지 못하는 것: Griffin-1(빨라야 2027년 1월)은 남극 근처, 지도가 헬륨-3를 추정하지 않는 위도 70° 이상 지역에 착륙합니다. 또 궤도에 있든 Griffin-1의 Interlune 로버 카메라처럼 표면에 있든, 카메라는 모델이 쓰는 단서인 티타늄과 흙의 성숙도를 읽습니다. 따라서 그 추정값으로는 같은 단서로 만든 지도를 검증할 수 없습니다 [S47].

새 측정값은 모두 공개된 지도와 비교하며, 모델이 바뀌면 새 버전이 됩니다(11절).

### 13. {{model}}에서 바뀐 점

{{model}}({{modelDate}})은 {{prevModel}}({{prevDate}})을 대신합니다. 규칙은 실행 전에 적어 두고 날짜를 붙였으며, 통과해야 할 검증도 마찬가지였습니다(5절). 바뀐 점과 그 이유는 다음과 같습니다.

- **중심 버전 B, 티타늄만 사용.** B의 하나 빼기 교차 검증 오차가 더 작았고({{looB}} ppb, A는 {{looA}} ppb), 창어 6호 흙은 A가 뒷면에 주는 추가 태양풍이 아니라 일메나이트에 비례하는 헬륨을 담고 있습니다(12절). A는 대안 레이어(he3_alt_a)로, 그리고 범위 안에 남겨 둡니다.
- **범위 폭 규칙.** 범위는 중심 버전의 오차가 아니라 A와 B의 하나 빼기 교차 검증 오차 중 큰 쪽({{w}} ppb)만큼 넓힙니다. 그래서 B로 바꾸어도 범위가 좁아지지 않았습니다.
- **하한값.** 하한은 0이 아니라 {{floor}} ppb에서 멈춥니다. 이는 가정이며 2절 5단계에서 설명합니다. 대안인 {{floorAlt}} ppb를 쓰면 하한 전체 양은 {{t.low}} t 대신 {{t.lowFloorAlt}} t이 됩니다.
- **위도 70° 이상은 비움.** 이제 지도 타일뿐 아니라 격자와 내려받기 파일에서도 위도 70° 이상의 모든 헬륨-3 레이어가 비어 있으며, 전체 양은 위도 70° 아래의 달에 대한 값입니다. 극지방 추정을 뒷받침할 측정값은 찾지 못했습니다.
- **앞면 상세 지도.** 400 m 앞면 지도를 같은 규칙으로 다시 계산했습니다.
- **바뀌지 않은 것.** 입력 자료, {{fitN}}개 보정 지점, 맞춘 계수는 {{prevModel}}과 같습니다.

**버전 비교.**

| | {{model}} ({{modelDate}}) | {{prevModel}} ({{prevDate}}) |
|---|---|---|
| 중심 버전 | B, 티타늄만 | A, 티타늄과 태양풍 |
| 범위 폭 | {{w}} ppb + 최대 1 ppb | {{p.w}} ppb + 최대 1 ppb |
| 하한 | 하한값 {{floor}} ppb | 0 ppb |
| 위도 70° 이상 | 모든 레이어에서 비어 있음 | 지도에서는 숨김, 파일에는 값이 있음 |
| 중심 버전의 하나 빼기 교차 검증 오차 | {{looB}} ppb | {{looA}} ppb |
| 범위 검증, leave-one-out | {{cov.calN}}곳 중 {{cov.cal}}곳, 창어 6호 범위 밖, 기준 점수 {{score}} | {{p.cov.calN}}곳 중 {{p.cov.cal}}곳, 창어 6호 범위 밖, 기준 점수 {{p.score}} |
| 창어 5호 / 창어 6호 중심값 | {{s.ce5.c}} / {{s.ce6.c}} ppb | {{p.s.ce5.c}} / {{p.s.ce6.c}} ppb |
| 고요의 바다 중앙값 | {{med.tranq}} ppb | {{p.med.tranq}} ppb |
| 전체 양, 표층 3 m, 위도 70° 아래 (하한, 중심, 상한) | {{t.low}}, {{t.central}}, {{t.high}} t | {{p.t70.low}}, {{p.t70.central}}, {{p.t70.high}} t |
| 전체 양, 표층 3 m, 달 전체 | 위도 70° 이상은 추정 없음 | {{p.t.low}}, {{p.t.central}}, {{p.t.high}} t |
| 파일 | [downloads/lha-1.2](/downloads/lha-1.2/) | [downloads/lha-1.1](/downloads/lha-1.1/), 바꾸지 않고 보관 |

예측 점수판은 등록할 때의 {{prevModel}} 값으로 고정해 둡니다. 현재 지도는 비교용으로만 그 옆에 보여 줍니다.

## 출처

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 to 167. https://doi.org/10.1177/0309133314567585 (프리프린트 https://arxiv.org/abs/1410.6865)
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. S1을 통해 인용.
- **S4** Wittenberg, L. J., Santarius, J. F. and Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 to 178. https://doi.org/10.13182/FST86-A24972
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 to 23. https://doi.org/10.1016/j.icarus.2007.03.014
- **S6** Fa, W. and Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 to 4009. https://doi.org/10.1007/s11434-010-4198-9
- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 to 388. https://doi.org/10.1029/1998GL900305
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth's plasmasheet. *Annales Geophysicae* 25, 2037 to 2044. https://doi.org/10.5194/angeo-25-2037-2007
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. and Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 to 325. https://doi.org/10.1016/j.icarus.2016.08.012
- **S8** NASA Science (2008). The Moon and the magnetotail ("takes about six days to cross", 통과하는 데 약 6일. 모델은 Hapgood의 4.5일을 씀, 2단계). https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail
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
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). Deeper solar wind penetration on the Moon's farside from noble gas records. *Nature Geoscience* 19, 887 to 892. https://doi.org/10.1038/s41561-026-02042-w. 창어 6호 레골리스: ³He 4.42 ppb(2.69에서 5.99), 발표된 ⁴He와 ³He/⁴He로 Helunar가 계산한 값입니다. 창어 6호의 ⁴He는 창어 5호보다 약 2.5배, 일메나이트는 약 2.8배 낮습니다.
- **S47** Interlune 장비: Astrobotic Griffin-1에 실리는 Astrolab FLIP 로버의 다중분광 카메라 (Astrolab, 2025-08-05), https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; NASA 자금으로 2028년 상업 착륙선에 실리는 탑재체 (Interlune, 2026-05-04), https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1: 빨라야 2027년 1월(NASA와 Voyager, 2026년 말, Wikipedia 경유, 2026-12-19 확인. Astrobotic의 마지막 업데이트(2025-10-24)는 2026년 7월 발사 기간을 제시), https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). Presence of non-solar derived krypton and xenon unveiled by Chang'e-5 lunar soils. *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. 창어 5호에서 퍼 온 흙의 하위 시료 9개: ³He 11.2 ppb, ⁴He (19.85 ± 2.1) × 10⁻² cm³ STP/g와 ³He/⁴He (4.20 ± 0.02) × 10⁻⁴로 Helunar가 계산한 값입니다.
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 to 7432. https://doi.org/10.1016/j.gca.2009.09.013. 태양풍 ³He/⁴He (4.64 ± 0.09) × 10⁻⁴.
- **S51** Li, C. et al. (2022). *National Science Review* 9, nwab188. https://doi.org/10.1093/nsr/nwab188. 창어 5호 전체 흙의 TiO₂ 약 5.0 wt%(XRF, 표 1).
- **S52** Li, C. et al. (2024). *National Science Review* 11, nwae328. https://doi.org/10.1093/nsr/nwae328. 창어 6호에서 퍼 온 흙의 TiO₂ 2.7 wt%(표 2). 현지 현무암은 5.08 wt%.
- **S53** ispace 2026 회계연도 1분기 실적 발표(2026-08-12): Magna Petra의 탑재체가 미션 3(현재 2028년)에서 미션 4 이후(2029년)로 옮겨졌습니다. https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Data: Diviner rock abundance, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, with the local-slope correction of Bandfield et al. (2016).

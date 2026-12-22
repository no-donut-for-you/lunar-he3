---
id: story
title: "달의 헬륨-3: 아홉 단계로 보는 이야기"
lang: ko
status: draft
updated: 2026-12-20
# view.layer: he3 | tio2 | basemap | illumination. view.zoom: 1 (whole globe) to 2.4 (closest).
# lat/lon are camera targets in degrees, east positive.
chapters:
  - id: sun-to-soil
    title: "태양에서 흙으로"
    claim: "수십억 년 동안 태양은 달의 먼지에 헬륨을 쌓아 왔습니다."
    lead: "태양풍은 보호막 없는 달 표면에 부딪혀 먼지 속에 갇힙니다. 그 헬륨 원자 약 2,400개 중 1개가 희귀한 가벼운 형태인 헬륨-3입니다."
    keyLabel: "태양풍의 헬륨-4 원자 1개당 헬륨-3"
    view: { layer: basemap, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "약 2,400개 중 1개"
      label: "태양풍 속 헬륨-4 원자 수에 대한 헬륨-3 원자 수의 비율 (발표된 값: 2,200개 중 1개에서 2,700개 중 1개)"
      sources: [S3, S50, S1]
    key:
      short: "2,400개 중 1개"
      kind: measured
      format: "{n}개 중 1개"
      rangeCaption: "탐사선이 측정한 발표값"
      range: { low: 2200, central: 2400, high: 2700, min: 2000, max: 2800 }
    body: >
      태양은 우주로 가느다란 입자의 흐름을 내뿜는데, 이를 태양풍이라고 합니다.
      지구에서는 대기와 자기장이 태양풍을 막아 땅에 닿지 않습니다. 달에는 둘 다
      없어서 입자가 표면에 그대로 부딪혀 흙먼지 속에 박히고, 수십억 년 동안 조금씩
      쌓였습니다. 대부분은 수소입니다. 몇 퍼센트는 헬륨이고, 그 헬륨의 아주 작은
      일부가 희귀하고 가벼운 형태인 헬륨-3입니다.

  - id: why-titanium
    title: "티타늄이 중요한 이유"
    claim: "헬륨을 가장 잘 붙잡는 것은 어두운 광물입니다."
    lead: "티타늄이 풍부한 일메나이트는 다른 흔한 달 광물보다 헬륨을 10배에서 100배 더 잘 붙잡습니다. 위성이 궤도에서 티타늄을 측정하므로, 아무도 착륙하지 않은 곳의 헬륨-3도 추정할 수 있습니다."
    keyLabel: "다른 광물과 비교한 일메나이트"
    view: { layer: tio2, lat: 8.5, lon: 31.4, zoom: 2 }
    figure:
      value: "10배에서 100배"
      label: "광물 일메나이트가 달의 다른 흔한 광물보다 헬륨을 더 잘 붙잡아 두는 정도"
      sources: [S25, S2]
    key:
      short: "10배에서 100배"
      kind: measured
    map: { site: tranquillitatis, layer: tio2 }
    body: >
      달의 흙이 모두 헬륨을 똑같이 잘 붙잡는 것은 아닙니다. 일메나이트라는 어둡고
      티타늄이 풍부한 광물은 다른 광물보다 헬륨을 훨씬 잘 간직합니다. 그래서
      티타늄이 풍부한 용암에서 만들어진 흙에 헬륨-3가 가장 많은 경향이 있습니다.
      인공위성은 궤도에서 티타늄 분포를 지도로 그릴 수 있어, 아무도 가 보지 않은
      곳의 헬륨-3도 추정할 수 있습니다. 그래도 헬륨-3는 매우 드뭅니다. 평균적인
      흙 시료에서 약 10억분의 4 정도입니다.

  - id: old-soil
    title: "오래된 흙일수록 더 많습니다"
    claim: "태양풍을 오래 받은 흙일수록 더 많이 담고 있습니다."
    lead: "오래된 흙은 젊은 크레이터의 새 암석보다 더 오래 헬륨을 모았습니다. 작은 충돌이 이를 표면 아래 몇 미터까지 섞습니다."
    keyLabel: "가스 양이 거의 같은 깊이, 아폴로 시추 코어"
    view: { layer: basemap, lat: 9.6, lon: -20.1, zoom: 2.2 }
    figure:
      value: "2에서 3 m"
      label: "아폴로 시추 코어에서 태양풍 기체의 양이 거의 일정하게 나타나는 깊이"
      sources: [S1, S2]
    key:
      short: "2에서 3 m"
      kind: measured
    map: { at: "9.6,-20.1", layer: basemap, label: "코페르니쿠스 크레이터" }
    body: >
      흙이 태양풍에 오래 노출될수록 헬륨이 더 많이 쌓입니다. 과학자들은 이것을
      성숙도라고 부릅니다. 이곳의 코페르니쿠스처럼 젊은 크레이터는 신선한 암석을
      흩뿌리는데, 노출된 기간이 짧아 밝게 보입니다. 작은 운석이 표층을 계속
      뒤섞기 때문에, 헬륨은 처음 몇 미터 깊이까지 고르게 섞입니다.

  - id: best-spots
    title: "가장 좋은 곳은 어디일까"
    claim: "가장 풍부한 평원은 약 {{med.proc0}}에서 {{med.tranq0}} ppb(질량 기준 10억분의 1)입니다."
    lead: "앞면에서는 티타늄이 풍부한 어두운 평원 두 곳, 고요의 바다와 폭풍의 대양이 두드러집니다. 이는 우리의 추정치이며, 각 지점의 범위는 더 넓습니다."
    keyLabel: "가장 풍부한 평원의 중앙값"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "약 {{med.proc0}}에서 {{med.tranq0}} ppb"
      label: "티타늄이 가장 풍부한 평원(폭풍의 대양 서부, 고요의 바다)에서 Helunar 중심 추정값의 중앙값. 각 지점의 범위는 이보다 넓습니다. 폭풍의 대양 서부에서 측정된 유일한 흙인 창어 5호 흙은 한 연구에서 3.7 ppb, 다른 연구에서 11.2 ppb였습니다"
      sources: [M1, S1, S5, S23, S32, S49, S46]
    key:
      short: "{{med.proc0}}에서 {{med.tranq0}} ppb"
      note: "가장 풍부한 평원에서 우리 추정치의 중간값입니다. 각 지점의 범위는 더 넓습니다."
      kind: modelled
      ref: "site:Apollo 11"
      format: "{n} ppb"
      rangeCaption: "아폴로 11호 착륙 지점: 우리 범위와 그곳에서 측정한 토양"
      measured: "아폴로 11호 토양"
    map: { site: procellarum }
    body: >
      티타늄을 따라가면 달 앞면의 어두운 평원 두 곳이 두드러집니다.
      아폴로 11호가 착륙한 고요의 바다와 거대한 폭풍의 대양입니다. Helunar 지도는
      일본의 Kaguya 탐사선이 본 티타늄만으로 헬륨-3를 읽습니다. {{model}}부터는 각
      착륙 지점에서 측정된 흙들의 평균과 비교해 검증하는데, 대부분의 아폴로 지점에서
      이 값은 전에 쓰던 값보다 낮습니다. 그래서 평원 값도 이전 버전보다 낮게 나옵니다.
      지금까지 측정된 유일한 뒷면 흙인 창어 6호 흙은 일메나이트에 비례하는 헬륨을
      담고 있으며, 지도는 그 값을 범위 안에서 읽습니다. 뒷면에는 티타늄이 풍부한 평원이
      거의 없어, 고지대 값은 약 {{med.far}} ppb에 그칩니다. 한계는 하나 남아 있습니다.
      지도를 검증한 흙은 모두 적도에서 27° 이내에서 왔으므로, 그보다 북쪽이나 남쪽은
      아무것도 검증되지 않았습니다.

  - id: how-much
    title: "얼마나 있을까"
    claim: "약 {{t.central}}톤, 아주 얇게 퍼져 있습니다."
    lead: "달 표면에서 3미터 깊이까지 있는 헬륨-3에 대한 우리의 중심 추정치입니다. 가장 풍부한 곳에서도 1제곱킬로미터를 3미터 깊이로 파면 약 {{kg.tranq}}에서 100킬로그램뿐입니다."
    keyLabel: "헬륨-3, 위도 70° 아래 달 전체"
    view: { layer: he3, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "km²당 약 {{kg.tranq}}에서 100 kg"
      label: "가장 풍부한 흙의 표층 3 m에 든 헬륨-3, {{med.tranq0}}에서 20 ppb 기준 (가장 좋은 평원의 Helunar 중앙값부터 발표된 최고 추정값까지)"
      sources: [M1, S1, S5, S23, S25, E1]
    key:
      kind: modelled
      ref: inventory
      format: "{n}톤"
      unit: "톤"
      marks: [{ value: 650000, kind: published, label: "Fa & Jin" }, { value: 2470000, kind: published, label: "Slyuta" }]
    map: { site: tranquillitatis }
    body: >
      Helunar의 중심 추정값은 위도 70° 아래 달의 표층 3미터에 헬륨-3 약 {{t.central}}톤이며,
      범위는 약 {{t.low}}톤에서 {{t.high}}톤입니다. 같은 흙을 다른 타당한 방식으로
      맞추면 중심 추정값은 {{t.rangeLo}}톤에서 {{t.rangeHi}}톤이 됩니다. 그중 약
      {{highland}}%는 티타늄이 적은 흙, 주로 고지대에 있으며, 이곳의 추정값은 단
      {{fitSites}}곳의 아폴로 지점 흙에 맞춘 결과에 기대고 있습니다. 달 전체에 대해
      발표된 추정값은 약 65만 톤에서 약 250만 톤까지입니다. 차이가 큰 주된 이유는
      연구마다 흙의 깊이와 밀도, 그리고 고지대의 헬륨 양을 다르게 가정하기
      때문입니다. 어느 쪽이든 헬륨-3는 아주 얇게 퍼져 있습니다. 가장 좋은 곳에서도
      땅 1제곱킬로미터를 3미터 깊이로 파면 헬륨-3는 약 {{kg.tranq}}에서 100킬로그램에
      불과합니다.

  - id: getting-it-out
    title: "어떻게 꺼낼까"
    claim: "1그램에 약 {{dig.tranq}}톤의 흙이 필요합니다."
    lead: "느슨한 흙을 퍼 올려 약 700 °C로 가열하고, 나오는 가스를 모읍니다. 어려운 점은 규모로, 아주 적은 양을 위해 막대한 흙이 필요합니다."
    keyLabel: "헬륨-3 1그램을 위해 파야 할 흙"
    view: { layer: he3, lat: 8.5, lon: 31.4, zoom: 2.4 }
    figure:
      value: "약 {{dig.tranq}}톤"
      label: "가장 좋은 평원의 Helunar 중앙값인 {{med.tranq0}} ppb에서 현실적인 회수율로 헬륨-3 1그램을 얻는 데 파야 하는 흙 (20 ppb에서는 약 72톤)"
      sources: [M1, S22, S34, E1]
    key:
      short: "흙 {{dig.tranq}}톤"
      kind: modelled
    map: { site: tranquillitatis }
    body: >
      헬륨-3는 시추로 뽑아낼 수 있는 덩어리로 모여 있지 않습니다. 느슨한 흙을 퍼
      올려 가장 고운 먼지만 체로 거른 뒤, 약 700 °C로 가열해야 합니다. 그러면 갇혀
      있던 헬륨-3의 80에서 90%가 빠져나옵니다. 그다음 훨씬 많은 양의 수소와 일반
      헬륨에서 헬륨-3를 분리합니다. 어려운 점은 규모입니다. 아주 적은 양을 얻으려고
      기계가 엄청난 양의 흙을 파고 가열해야 합니다.

  - id: who-wants-it
    title: "누가, 왜 원할까"
    claim: "아직 아무도 모으지 않았는데, 구매자들은 이미 계약했습니다."
    lead: "오늘날 수요는 발전소가 아니라 양자컴퓨터와 연구실의 초저온 냉각기에서 나옵니다. 지구에서는 해마다 수천 리터만 얻을 수 있습니다."
    keyLabel: "합의된 구매, Bluefors가 Interlune에서"
    view: { layer: basemap, lat: 15, lon: -20, zoom: 1.2 }
    figure:
      value: "연간 최대 10,000리터"
      label: "냉각 장비 제조사 Bluefors가 Interlune에서 사기로 한 헬륨-3, 2028년부터 2037년까지 (약 1.35 kg)"
      sources: [S10, S9, S48]
    key:
      short: "연간 최대 10,000리터"
      kind: claimed
    map: { site: procellarum }
    body: >
      지금의 수요는 발전소에서 나오지 않습니다. 양자 컴퓨터와 물리학 실험실에서 쓰는 초저온 냉동기, 그리고 방사선 검출기에서 나옵니다. 지구에서 헬륨-3는 주로 삼중수소가 천천히 붕괴하면서 생기며, 해마다 공급되는 양은 수천 리터에 불과합니다. 그래서 아직 아무도 채취하지 않았는데도, 몇몇 구매자가 달에서 올 헬륨-3를 사기로 계약했습니다. 판매사는 첫 납품분이 지구의 헬륨에서 분리한 헬륨-3일 수 있다고 밝혔습니다.

  - id: fusion-power
    title: "지구에 전력을 공급할 수 있을까"
    claim: "아직 아무도 만들지 않은 원자로를 위한 연료 후보입니다."
    lead: "헬륨-3 핵융합은 방사성 폐기물이 적지만, 이것으로 전력을 생산한 원자로는 아직 없습니다. 세계 전력의 10분의 1을 공급하려면 해마다 수백 제곱킬로미터를 파야 합니다."
    keyLabel: "세계 전력 10%를 위해 해마다 파야 할 풍부한 흙"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "연간 약 500 km²"
      label: "2040년 예상 세계 전력의 10%를 만들기 위해 3 m 깊이로 파야 하는 풍부한 흙의 면적"
      sources: [S1, E1]
    key:
      short: "연간 500 km²"
      kind: modelled
    map: { site: procellarum }
    body: >
      이론적으로 헬륨-3는 방사성 폐기물이 적은 핵융합의 연료가 될 수 있습니다.
      1그램은 석탄 약 24톤을 태울 때만큼의 열을 낼 수 있습니다. 하지만 이 연료로
      전력을 만든 원자로는 아직 없고, 오늘날 앞선 핵융합 실험보다 약 세 배 뜨거운
      연료가 필요합니다. 세계 전력의 10분의 1을 공급하려면 해마다 수백 제곱킬로미터를
      파헤쳐야 합니다.

  - id: unknowns
    title: "아직 모르는 것"
    claim: "이 지도는 단 {{fitN}}곳의 흙에 기반합니다."
    lead: "각 지점을 차례로 맞춤에서 빼고 시험했을 때, 범위는 {{cov.calN}}곳 모두를 담았지만, 9곳만으로는 범위가 얼마나 자주 맞는지 증명할 수 없습니다. 극지방과 가장 풍부한 곳은 아직 시료를 채취한 적이 없습니다."
    keyLabel: "지도를 맞춘 착륙 지점"
    view: { layer: illumination, lat: -89.9, lon: 0, zoom: 2 }
    figure:
      value: "9곳"
      label: "헬륨-3가 측정되어 Helunar 지도를 맞추는 데 쓴 착륙 지점, 모두 달 앞면"
      sources: [M1, S23, S32, S46, S49]
    key:
      short: "9곳"
      kind: measured
      ref: "site:Chang'e-5"
      format: "{n} ppb"
      rangeCaption: "지도 보정에 쓰지 않은 창어 5호 지점: 우리 범위와 측정된 두 토양"
      measured: "Li 2023"
      marks: [{ value: 11.2, kind: measured, label: "Zhang 2024" }]
    map: { site: shackleton, layer: illumination }
    body: >
      Helunar 지도는 단 {{fitN}}곳의 흙으로 검증한 추정값입니다. 이곳들을 하나씩 맞춤에서 빼 보면 약 {{looB1}} ppb 차이가 나고, 범위는 {{cov.calN}}곳 모두를 담았습니다. 들리는 것만큼 좋은 결과는 아닙니다. 티타늄 지도는 같은 흙으로 학습되었고, 9곳만으로는 범위가 얼마나 자주 맞는지 알 수 없습니다. 맞춤에 넣지 않은 창어 6호의 흙에서 지도는 {{e.ce6}} ppb 차이가 납니다. 창어 5호는 두 연구 결과가 서로 달라(3.7 ppb와 11.2 ppb) 아직 채점하지 않습니다. 지도에서 가장 풍부한 곳들은 시료를 채취한 적이 없습니다. 지구로 오는 동안 시료에서 헬륨이 일부 빠져나갔을 수 있어, 실제 값은 더 높을 수도 있습니다. 매우 추운 극지방이 헬륨을 얼마나 간직하는지는 아무도 모르기 때문에, 지도는 위도 70° 이상에 아무것도 표시하지 않습니다. 그리고 채굴이 수익을 낼 수 있다는 것을 보여 준 사람은 아직 없습니다.
---

# 출처

각 단원의 `sources` 목록은 그 단원의 수치와 본문의 모든 숫자를 뒷받침합니다.

- **M1** Helunar 모델 {{model}}. 공식, 입력 자료, 아폴로 {{fitSites}}개 지점의 흙 {{fitSoils}}개로 한 보정, 착륙 지점 {{fitN}}곳에서의 검증과 범위는 "지도를 만드는 방법"을 참고하세요. 중앙값: 고요의 바다 {{med.tranq}} ppb, 폭풍의 대양 서부 {{med.proc}} ppb, 뒷면 고지대 {{med.far}} ppb. 1,660 kg/m³ 기준 위도 70° 아래 달의 표층 3 m 전체 양은 중심 약 {{t.central}} t(타당한 관계식들에 따라 {{t.rangeLo}}에서 {{t.rangeHi}} t), 하한 {{t.low}} t, 상한 {{t.high}} t. 중심 전체 양의 약 {{highland}}%는 티타늄이 적은(대부분 고지대) 셀에 있음. 하한 전체 양은 측정된 가장 낮은 스테이션 평균인 {{floor}} ppb 하한값에 기댐(하한 전체 양의 {{floorShare}}%, 하한값이 없으면 {{t.lowNoFloor}} t). 전체 흙 평균에 대한 지점 하나 빼기 검증: 착륙 지점 {{cov.calN}}곳 중 {{cov.cal}}곳이 범위 안, 창어 6호도 범위 안. 오차 {{looB}} ppb. 창어 5호는 발표된 두 값이 서로 다른 동안 채점하지 않습니다.
- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 to 167. https://doi.org/10.1177/0309133314567585. 사용한 내용: 시추 코어의 2에서 3 m 일정 농도 분포, 가장 풍부한 월해에서 약 0.10 g/m² (3 m 깊이, 200만 km²에 2 × 10⁸ kg), 효율 50%에서 2040년 예상 세계 전력(40,000 TWh)의 10%에 연간 500 km², 태양풍 He/H 약 0.04, 시료 손실 최대 40% 가능성.
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. S1을 통해 인용. 아폴로와 루나 흙의 평균 4.2 ± 3.4 ppb (Ding et al. 2023은 아폴로 평균 3.59 ppb 제시).
- **S3** Coplan, Ogilvie, Bochsler, Geiss. The relative abundance of ³He⁺⁺ in the solar wind. ISEE-3 우주선 자료(1978년부터 1981년까지): 태양풍 ³He/⁴He 약 4.3 × 10⁻⁴로, 아폴로 포일 측정과 잘 맞음. NASA 기술 보고서: https://ntrs.nasa.gov/citations/19840005043. Ulysses 데이터는 약 3.75 × 10⁻⁴, 창어 5호 흙은 4.02 × 10⁻⁴ (방법 페이지의 S32).
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 to 23. https://doi.org/10.1016/j.icarus.2007.03.014. 고요의 바다와 폭풍의 대양에서 20 ppb 초과, 전체 약 6.5 × 10⁸ kg.
- **S9** US Department of Energy Isotope Program. Supply and demand of helium-3. https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 (삼중수소 붕괴로 해마다 "수천 리터" 공급).
- **S10** Bluefors 보도자료 (2025-09-16). Bluefors to source helium-3 from the Moon with Interlune. https://bluefors.com/news/bluefors-to-source-helium-3-from-the-moon-with-interlune-to-power-next-phase-of-quantum-industry-growth/. kg당 7,430리터 기준으로 10,000리터는 약 1.35 kg.
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. NASA KSC, AIAA ASCEND 2021. https://ntrs.nasa.gov/citations/20210022801. 20 ppb에서 75 t을 채굴해 ³He 1 g (Wisconsin Mark III), 온도에 따른 방출.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf. 700 °C에서 ³He의 80에서 90% 방출 (Gibson 1971).
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 to 7432. https://doi.org/10.1016/j.gca.2009.09.013. 태양풍 ³He/⁴He (4.64 ± 0.09) × 10⁻⁴, 약 2,200개 중 1개.
- **S23** Slyuta, E. N., Abdrakhimov, A. M. and Galimov, E. M. (2007). LPSC XXXVIII, abstract 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf. 아폴로 11, 12, 14, 15, 16, 17호와 루나 16, 20, 24호 지점의 헬륨-3 값, 전체 약 247만 t.
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. 창어 5호 흙: ³He 3.74 ppb, 지도는 그곳에서 {{s.ce5.c}} ppb.
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. 다른 채취분을 같은 방법으로 측정한 두 번째 창어 5호 흙: ³He 11.2 ppb.
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). *Nature Geoscience* 19, 887 to 892. https://doi.org/10.1038/s41561-026-02042-w. 창어 6호 흙: 발표된 ⁴He와 ³He/⁴He로 구한 ³He 4.42 ppb(채점에 쓴 값은 {{s.ce6.m}} ppb), 지도는 그곳에서 {{s.ce6.c}} ppb({{s.ce6.lo}}에서 {{s.ce6.hi}}). 이 흙의 헬륨은 뒷면의 추가 태양풍이 아니라 일메나이트를 따름.
- **S48** GeekWire (2026). Interlune helium-3 Cold Capture. https://www.geekwire.com/2026/interlune-helium-3-cold-capture-moon/. Interlune의 첫 헬륨-3 출하분은 지구 헬륨에서 나올 가능성이 크다는 보도입니다.
- **S25** Ding, C. et al. (2023). *IEEE JSTARS* 16, 2764 to 2776. https://doi.org/10.1109/JSTARS.2023.3253499. 일메나이트는 휘석, 감람석, 사장석보다 헬륨을 10에서 100배 더 잘 보존, 창어 3호 지점에서 0.083에서 0.114 g/m².
- **E1** 공학 검토에 따른 Helunar 자체 계산: 파야 할 흙 = 1 g ÷ (C × 10⁻⁹ × 0.69). 0.69는 전체 회수율입니다 (헬륨의 90%가 고운 먼지와 함께 남고, 700 °C에서 85%가 방출되며, 90%를 포집). {{med.tranq0}} ppb에서 약 {{dig.tranq}} t, 20 ppb에서 72 t으로 S22와 일치합니다. 3 m 깊이까지 km²당 헬륨-3 = C × 10⁻⁹ × 1,660 kg/m³ × 3 m × 10⁶ m², ppb당 약 5 kg: {{med.tranq}} ppb에서 약 {{kg.tranq}} kg, 20 ppb에서 100 kg. ³He 1그램은 D-³He 핵융합(반응당 18.35 MeV)에서 약 163 MWh의 열을 내며, 약 24 MJ/kg인 석탄으로는 약 24 t에서 같은 열이 나옵니다. "약 세 배 뜨거운": D-T 핵융합은 약 20 keV, D-³He는 약 60 keV에서 가장 잘 일어납니다 (NASA, https://ntrs.nasa.gov/api/citations/19930004797/downloads/19930004797.pdf).

---
id: faq
title: "사람들이 묻는 질문"
lang: ko
status: draft
updated: 2026-12-22
# Source ids match story.md and methodology.md; extra sources for this page are listed below.
questions:
  - id: what-is-it
    q: "헬륨-3는 무엇인가요?"
    a: >
      가볍고 희귀한 형태의 헬륨입니다. 보통 헬륨은 중성자가 두 개이고, 헬륨-3는
      한 개입니다. 지구에서는 너무 드물어서, 공급량 대부분이 삼중수소의 부산물로
      만들어집니다. 삼중수소는 천천히 헬륨-3로 바뀌는 방사성 기체입니다.
    sources: [S9]

  - id: why-moon
    q: "왜 달에는 헬륨-3가 있고 지구에는 거의 없나요?"
    a: >
      태양에서 불어오는 바람, 즉 태양풍이 헬륨-3를 실어 옵니다. 지구에서는 대기와
      자기장이 이 바람을 땅에 닿지 못하게 막고, 대기에 들어온 헬륨도 천천히 우주로
      빠져나갑니다. 달에는 대기도, 전체를 감싸는 자기장도 없어서, 수십억 년 동안
      태양풍이 헬륨-3를 흙먼지 속에 밀어 넣었습니다.
    sources: [S1]

  - id: how-much
    q: "얼마나 있나요?"
    a: >
      Helunar의 중심 추정값은 남위 {{maxLat}}°에서 북위 {{maxLat}}°까지 달의 표층 3미터에 약
      {{t.central}}톤입니다. 우리 하한 지도의 합계는 약 {{t.low}}톤, 상한 지도의 합계는 약
      {{t.high}}톤입니다. 공식을 같은 흙에 다른 타당한 방식으로 맞추면 전체 양은 이보다 많아져 최대 {{t.rangeHi}}톤이 됩니다. 우리 추정량의 약 {{highland}}%는 티타늄이 적은 흙, 주로 고지대에 있으며, 이 부분의
      추정은 아폴로 지점 {{fitSites}}곳의 흙에 기대고 있습니다. 위도 {{maxLat}}° 이상은 추정하지 않습니다. 달 전체에
      대해 발표된 추정값은 약 65만 톤에서 약 250만 톤까지인데, 주로 연구마다
      흙의 깊이를 다르게 가정하기 때문입니다. 헬륨-3는 아주 얇게 퍼져 있어서, 시료에서 측정된
      평균(약 4 ppb)의 흙 1세제곱미터에는 약 0.007그램(1톤당 약 0.004그램)이 들어
      있습니다.
    sources: [M1, S1, S2, S5, S23]

  - id: how-sure
    q: "지도는 얼마나 확실한가요?"
    a: >
      검증 점수가 보여 주는 것보다 덜 확실하며, 그 점을 그대로 보여 드립니다. 지도는 모두 달 앞면에 있는 {{fitN}}곳의 착륙 지점 흙으로 검증하며, 각 지점에서 측정된 흙들의 평균과 비교합니다. 한 지점씩 맞춤에서 빼고 그곳을 예측하면 측정값과 약 {{looB1}} ppb 차이가 납니다. 지도 없이 나머지 지점의 평균만으로 짐작하면 약 {{looGuess}} ppb 차이가 날 것입니다. 맞춤에 넣지 않은 중국 시료인 창어 6호에서는 지도와 측정값이 {{e.ce6}} ppb 차이가 납니다. 창어 5호는 발표된 두 측정값이 서로 달라(3.7 ppb와 11.2 ppb) 아직 채점하지 않습니다. 11.2 ppb와 창어 6호의 값은 같은 실험실에서 나왔으므로, 한쪽에 문제가 있다면 다른 쪽도 그럴 수 있습니다. 범위는 착륙 지점 {{cov.calN}}곳과 창어 6호를 모두 담았습니다. 하지만 티타늄 지도는 같은 흙으로 학습되었고, 9곳만으로는 범위가 얼마나 자주 맞는지 알 수 없습니다. 확실한 값이 아니라 실제 값이 들어 있을 가능성이 높은 범위로 읽어 주세요. 위도 {{maxLat}}° 이상에서는 지도에 아무것도 표시하지 않습니다.
    sources: [M1, S23, S32, S46, S49]

  - id: where-best
    q: "가장 좋은 곳은 어디인가요?"
    a: >
      티타늄이 풍부한 어두운 용암 평원, 특히 달 앞면의 고요의 바다와 폭풍의
      대양입니다. Helunar 모델은 이곳의 중앙값을 약 {{med.proc0}}에서 {{med.tranq0}} ppb로 봅니다.
      이전에 발표된 한 모델은 20 ppb가 넘는다고 봅니다. 폭풍의 대양 서부에서
      측정된 유일한 흙인 창어 5호 흙은 한 연구에서 3.7 ppb, 다른 연구에서 11.2
      ppb였습니다. Helunar 지도는 티타늄만 따릅니다. 지금까지 유일한 뒷면 흙(창어
      6호)을 측정한 연구팀은 그 헬륨이 일메나이트를 따라간다고 보고합니다. 우리는 이
      수치에서 뒷면이 더 받는 태양풍의 효과가 보이지 않는다고 해석하며, 뒷면에는
      티타늄이 풍부한 평원이 거의 없습니다. 극지방이 어떤지는 아직 모릅니다.
    sources: [M1, S5, S7, S32, S49, S46]

  - id: worth-mining
    q: "채굴할 가치가 있나요?"
    a: >
      아직 아무도 모릅니다. 2023년 미국 지질조사국은 달의 헬륨-3를 "회수 불가능한
      추정 자원(inferred unrecoverable resource)"으로 분류했습니다. 아마 그곳에
      있겠지만, 회수할 기술이 존재하지 않으며 30년 안에 나올 것으로 예상되지도
      않는다는 뜻입니다. 헬륨-3는 희귀해서 매우 비싸게 팔리고, 일부 구매자는 이미
      초기 계약을 맺었습니다. 문제는 양이 아닙니다. 세계가 한 해에 쓰는 양은 몇
      킬로그램인데, 달의 표층 3미터에는 수십만 톤이 있습니다. 중요한 것은 1그램을
      얻는 비용입니다. 가장 풍부한 평원에서도 Helunar 지도의 품위 중앙값으로 계산하면 1그램을
      얻는 데 흙 약 {{dig.tranq}}톤을 파야 합니다. 낮 동안 시간당 100톤을 파는 기계 한 대로는
      그곳에서 1년에 약 2킬로그램밖에 얻지 못합니다. 이것이 수익을 낼 수 있는지는
      아직 입증되지 않았습니다.
    sources: [S60, S61, S22, E1, M1, S40]

  - id: price
    q: "가치는 얼마나 되나요?"
    a: >
      공개된 시장 가격은 없습니다. 업계 보고서, 그리고 언론이 보도한 가장 큰 계약의 금액으로 보면, 표준 온도와 압력에서 기체 1리터당 약 2,000에서 3,000 미국 달러입니다. 1킬로그램은 약 7,400에서 7,500리터이므로, 1그램당 약 15,000에서 22,000달러, 1킬로그램당 약 1,500만에서 2,200만 달러입니다. 헬륨-3를 판매하는 미국 에너지부는 리터당 가격을 공개하지 않습니다. 2025년 5월 미국 에너지부는 Interlune에서 3리터를 당시 시장 가격과 비슷한 가격에 사기로 합의했지만, 그 가격은 밝히지 않았습니다. 헬륨-3를 채굴해 팔 계획인 기업 Interlune은 킬로그램당 약 2,000만 달러로 보는데, 이는 리터당 약 2,700달러입니다. 이 수치는 Interlune이 스스로 내놓은 것입니다. 여기에 적은 가격은 모두 시장 데이터가 아니라 추정값이거나 기업의 주장입니다.
    sources: [S16, S17]

  - id: power-earth
    q: "지구에 전력을 공급할 수 있나요?"
    a: >
      가까운 시일 안에는 어렵고, 어쩌면 영영 어려울 수도 있습니다. 아직 존재하지 않는
      종류의 핵융합로가 필요하며, 연료는 대부분의 핵융합 프로젝트가 쓰는
      연료(중수소와 삼중수소)보다 약 세 배에서 다섯 배 뜨거워야 합니다. 시험
      장치에서 헬륨-3를 융합시킨 적은 있지만, 쓴 것보다 많은 에너지를 낸 장치는
      없습니다. 한 검토 논문에 따르면 흙에 20 ppb가 들어 있다고 할 때, 2040년에
      세계가 쓸 것으로 예상되는 전력의 10분의 1만 공급하려 해도 해마다 약
      500제곱킬로미터를 파야 합니다. 우리 지도에서 가장 풍부한 평원의 {{med.proc0}}에서 {{med.tranq0}}
      ppb라면 해마다 약 {{km2.tranq}}에서 {{km2.proc}}제곱킬로미터가 됩니다.
    sources: [S1, S59, S62, M1, E1]

  - id: clean
    q: "헬륨-3 핵융합은 깨끗한가요?"
    a: >
      일부 다른 방식보다는 깨끗하지만 완전히 깨끗하지는 않습니다. 주반응에서는 원자로
      부품을 방사성으로 만드는 중성자가 나오지 않습니다. 하지만 중수소 원자끼리의
      일부 부반응은 피할 수 없고, 이 반응에서는 중성자가 나옵니다.
    sources: [S1]

  - id: uses-today
    q: "지금은 어디에 쓰이나요?"
    a: >
      주로 냉각과 검출에 쓰입니다. 특수 냉동기는 헬륨-3로 절대영도보다 아주 조금 높은
      온도까지 내려가는데, 많은 양자 컴퓨터와 물리학 실험에 이런 온도가 필요합니다.
      냉동기 한 대에는 약 5에서 40리터가 들어 있습니다. 보안과 연구용 중성자 검출기, 일부
      의료용 폐 영상 검사에도 쓰입니다.
    sources: [S9, S14, S22b]

  - id: legal
    q: "달을 채굴하는 것은 합법인가요?"
    a: >
      아직 정해지지 않았습니다. 1967년 우주조약은 어떤 나라도 달을 소유할 수 없다고
      규정하지만, 기업이 자원을 채취해 팔 수 있는지는 분명히 밝히지 않습니다. 1979년
      조약은 달의 자원을 인류 공동의 유산이라고 규정하지만, 가입한 나라는 많지
      않습니다. 미국, 룩셈부르크, 일본에는 기업이 채취한 자원을 소유할 수 있게 하는
      법이 있고, 아랍에미리트는 허가제로 규제합니다. 79개국이 서명한 아르테미스
      약정은 자원을 채취한다고 해서 그 자체로 영토를 주장하는 것은 아니라고 밝히며,
      중국과 러시아는 서명하지 않았습니다. 유엔의 한 작업반은 자발적 원칙을 작성하고
      있으며, 2027년 합의를 목표로 합니다.
    sources: [S18, S19, S19b, S20, S23b, S23c]

  - id: who
    q: "누가 헬륨-3를 얻으려 하나요?"
    a: >
      스타트업 Interlune은 2029년 4월까지 미국 에너지부에 3리터를 공급하는 계약을 포함해 여러 판매 계약을 맺었습니다. 첫 납품분은 지구의 헬륨에서 분리한 헬륨-3일 수 있습니다. Griffin-1 착륙선으로 카메라를 달에 보내고(빨라야 2027년 1월), 2028년에 소규모 추출 시험을 할 계획입니다. 이 카메라는 헬륨 자체가 아니라 티타늄과 흙의 나이를 읽으며, 우리 지도가 비어 있는 남극 근처에 착륙합니다. Black Moon Energy는 미국 에너지부가 2026년 3월 자사와도 구매 계약을 맺었다고 밝힙니다. Magna Petra는 ispace 착륙선(지금 일정으로는 미션 4 이후, 2029년경)에 실린 NASA 장비로 헬륨-3를 측정할 계획입니다. 중국 과학자들은 창어 5호 흙에서 헬륨-3를 연구합니다. 달에서 헬륨-3를 채굴한 사람은 아직 없습니다.
    sources: [S21, S21b, S24b, S25b, S26b, S48]

  - id: harm
    q: "채굴하면 달이 훼손되나요?"
    a: >
      넓은 지역의 표층 흙을 뒤집게 되는데, 이 흙에는 태양의 역사가 기록되어 있습니다.
      기계와 착륙선이 일으킨 먼지는 다른 임무에 지장을 주고, 아폴로 착륙 지점 같은 역사적 장소를
      훼손할 수 있습니다. 아폴로 11호는 우리 지도에서 가장 풍부한 평원 안에
      착륙했습니다. NASA는 이런 장소에서 거리를 두는 방법에 관한 권고를 발표했지만,
      이를 의무로 정한 구속력 있는 국제 규칙은 없습니다. 다만 국제 전파 규칙은
      전파천문학을 위해 달 뒷면을 보호합니다.
    sources: [S27b, S27c]

  - id: other-gases
    q: "흙에서 다른 것도 얻을 수 있나요?"
    a: >
      네, 그것도 훨씬 많이 얻습니다. 흙을 가열하면 헬륨-3 1킬로그램마다 수소 약
      6톤, 일반 헬륨 3톤, 물 3톤과 함께 탄소와 질소 기체도 조금 나옵니다. 달에서는
      이것들이 헬륨-3보다 더 쓸모 있을 수 있습니다. 예를 들어 로켓 연료로 쓸 수
      있습니다.
    sources: [S22]

  - id: data
    q: "데이터는 어디서 오나요? 제가 써도 되나요?"
    a: >
      발표된 과학 연구에서 옵니다. 아폴로와 루나 시료의 실험실 분석 결과, 그리고
      NASA, JAXA 등의 달 궤도선으로 만든 지도입니다. 모든 레이어는 출처와 방법
      페이지로 연결됩니다. Helunar의 지도와 데이터는 Helunar와 원래 임무를 밝히는
      조건으로, 크리에이티브 커먼즈 저작자표시 라이선스에 따라 내려받아 다시 쓸 수
      있습니다.
    sources: [M1]
---

# 출처

M1, E1, S1, S2, S3, S5, S9, S10, S22, S23, S25, S48과 S59에서 S62는 story.md에, S4, S6, S8, S12에서 S14, S24, S26에서 S53은 methodology.md에 있습니다. 이 페이지의 추가 출처:

- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). *Geophysical Research Letters* 26(3), 385 to 388. https://doi.org/10.1029/1998GL900305 (뒷면 월해와 티타늄이 많은 앞면 월해에서 가장 높은 값).
- **S16** Interlune 보도자료 (2025-05-07). US Department of Energy buys helium-3 from Interlune. https://www.interlune.space/press-release/u-s-department-of-energy-buys-helium-3-from-u-s-space-resources-company-interlune-in-historic-agreement ; 킬로그램당 2,000만 달러라는 가격은 Interlune의 발언입니다 (CEO Rob Meyerson이 SpaceNews에 한 말, heise 보도, 2025-01-28): https://heise.de/en/news/Interlune-Helium-3-from-the-moon-for-quantum-computers-on-Earth-10259748.html . 2,000만 ÷ kg당 7,430리터는 리터당 약 2,700달러입니다.
- **S17** 대량 가격은 리터당 약 2,000에서 3,000달러로, 다음 값들을 반올림한 것: 리터당 1,900에서 2,600달러 (PostQuantum, 2026-05-23), https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/ ; 리터당 2,000에서 2,500달러 (Pulsar Helium, 출처로 미국 DOE 동위원소 프로그램을 듦, 날짜 없음, 2026-12-19 확인), https://pulsarhelium.com/he-hub/about-he/ ; 리터당 약 2,500달러 (Edelgas Group, CIM Magazine, 2025-09-25), https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/ ; 언론이 보도한 Bluefors 계약 금액(최대 100,000리터에 3억 달러 이상, 같은 기사)은 리터당 적어도 약 3,000달러 ; DOE 동위원소 프로그램은 리터당 가격을 공개하지 않음 (2026-12-20 확인), https://www.isotopes.gov/Supply-and-Demand-of-Helium-3 ; DOE는 2025년 5월 Interlune에서 3리터를 "at approximately today's commercial market price"에 사기로 합의, 가격 비공개 (Inside Outer Space, 2026-03-19), https://www.leonarddavid.com/?p=48064 . 표준 온도와 압력에서 기체의 리터, 킬로그램당 약 7,400에서 7,500리터. "추정"으로 표시.
- **S18** 우주조약 (Outer Space Treaty, 1967), 제2조. United Nations Office for Outer Space Affairs. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outerspacetreaty.html
- **S19** US Commercial Space Launch Competitiveness Act, Public Law 114-90 (2015), Title IV, 51 U.S.C. 51303. https://www.congress.gov/bill/114th-congress/house-bill/2262
- **S19b** 룩셈부르크, 우주 자원의 탐사와 이용에 관한 2017년 7월 20일 법: https://space-agency.public.lu/en/agency/legal-framework/law_space_resources_english_translation.html . 일본, 우주 자원에 관한 2021년 법률 제83호: 허가를 받은 자는 승인된 계획에 따라 채취한 것을 소유함. 아랍에미리트, 2019년 연방법 제12호를 대체한 2023년 연방법령 제46호(Federal Decree-Law): 우주 활동에는 UAE 우주청의 허가가 필요함. https://uaelegislation.gov.ae/en/legislations/2129
- **S20** NASA, Artemis Accords. https://www.nasa.gov/artemis-accords/ (2026-12-13자 NASA 발표 기준 서명국 79개국).
- **S21** Interlune 계약: DOE Isotope Program, 2029년 4월까지 3리터 (2025-05-07); Maybell Quantum, 2029년에서 2035년까지 연간 수천 리터 (2025-05-07); Bluefors, 2028년에서 2037년까지 연간 최대 10,000리터 (2025-09-16). https://www.interlune.space/press-release/interlune-announces-maybell-quantum-as-first-commercial-customer-to-buy-helium-3
- **S21b** Black Moon Energy (2026-03-18), 미국 에너지부와의 계약에 대한 자체 발표: https://blackmoon.energy/press-releases/black-moon-energy-signs-contract-with-department-of-energy-for-purchase-of-lunar-helium-3/
- **S22b** Congressional Research Service (2011). The helium-3 shortage: supply, demand, and options for Congress, R41419 (의료용 폐 영상, 중성자 검출기). https://www.everycrsreport.com/files/20111006_R41419_7303f1d7c70786db47dd2aa18ba24f7a85e9c23d.html
- **S23b** 달 협정 (Moon Agreement, 1979). United Nations Office for Outer Space Affairs. https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/moon-agreement.html (당사국 약 17개국, 미국, 중국, 러시아는 포함되지 않음).
- **S23c** Ünüvar, G. (2026-09-25). Space resources and the anatomy of consensus at COPUOS. Opinio Juris. https://opiniojuris.org/2026/09/25/space-resources-and-the-anatomy-of-consensus-at-copuos/ (유엔 작업반의 원칙 초안, 구속력 없음, 2027년 합의 목표).
- **S24b** Astrobotic Griffin-1에 실리는 Astrolab FLIP 로버의 Interlune 다중 분광 카메라 (2025-08-05): https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/ ; 2028년 상업 착륙선에 실릴 NASA 지원 Interlune 탑재체 (2026-05-04): https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development. Griffin-1은 빨라야 2027년 1월에 발사될 계획입니다(NASA와 Voyager, 2026년 말, Wikipedia 경유, 2026-12-19 확인): https://en.wikipedia.org/wiki/Griffin_Mission_One
- **S25b** Magna Petra와 ispace: ispace 마이크로 로버에 실려 헬륨-3를 측정할 NASA의 MSOLO 질량 분석기 (2025-10-03), https://ispace-inc.com/wp-content/uploads/2025/10/20251003-MagnaPetra_ispace.pdf ; 미션 3에서 2029년 계획인 미션 4 이후로 옮겨짐 (ispace 실적 발표, 2026-08-12), https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/
- **S26b** 중국과학원 (2026-07-24), 언론 보도. 창어 5호 흙의 기포에 갇힌 헬륨-3. 연구 자체는 방법 페이지의 S13. https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml
- **S27b** NASA (2011). NASA's recommendations to space-faring entities: how to protect and preserve the historic and scientific value of U.S. government lunar artifacts. https://www.nasa.gov/pdf/617743main_NASA-USG_LUNAR_HISTORIC_SITES_RevA-508.pdf
- **S27c** International Telecommunication Union (2026-08). Cosmology from the Moon in a radio-quiet environment. https://www.itu.int/hub/2026/08/cosmology-from-the-moon-in-a-radio-quiet-environment/ (전파규칙 Radio Regulations 22.22에서 22.25: 달의 차폐 구역).

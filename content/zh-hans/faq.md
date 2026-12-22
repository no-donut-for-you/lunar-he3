---
id: faq
title: "常见问题"
lang: zh-Hans
status: draft
updated: 2026-12-22
# Source ids match story.md and methodology.md; extra sources for this page are listed below.
questions:
  - id: what-is-it
    q: "什么是氦-3？"
    a: >
      氦-3是氦的一种轻质、稀有的形态。普通的氦有两个中子，氦-3只有一个。它在地球上极为稀少，大部分供应来自氚的副产物；氚是一种放射性气体，会缓慢衰变成氦-3。
    sources: [S9]

  - id: why-moon
    q: "为什么月球上有氦-3，而地球上这么少？"
    a: >
      太阳风携带着氦-3。地球的大气和磁场使太阳风无法到达地面，而进入大气的氦也会慢慢逃逸到太空。月球没有大气，也没有全球磁场，所以数十亿年来，太阳风一直把氦-3压入月尘之中。
    sources: [S1]

  - id: how-much
    q: "月球上有多少氦-3？"
    a: >
      我们的中心估算是：在月球北纬{{maxLat}}°至南纬{{maxLat}}°之间、表层3米内，约有{{t.central}}吨。我们的低值图和高值图合计分别约为{{t.low}}吨和{{t.high}}吨。用其他合理的方式把公式拟合到同样的月壤，得到的总量更高，最多为{{t.rangeHi}}吨。在我们的总量中，约{{highland}}%位于低钛月壤（以高地为主），那里的估算依赖{{fitSites}}个阿波罗着陆点的月壤。纬度{{maxLat}}°以上我们不给出估算。已发表的全月估算值从约65万吨到约250万吨不等，主要是因为各项研究假设的月壤深度不同。氦-3分布得极为稀薄：按样品实测平均值约4 ppb计算，一立方米月壤约含0.007克（每吨约0.004克）。
    sources: [M1, S1, S2, S5, S23]

  - id: how-sure
    q: "你们对这张地图有多大把握？"
    a: >
      把握没有检验分数显示的那么大，我们也如实展示了这一点。我们用{{fitN}}个着陆点的月壤来检验地图，这些地点全部位于月球正面，比较的是每个地点实测月壤的平均值。把这些地点依次排除在拟合之外，地图在被排除地点的偏差约为{{looB1}} ppb。如果只是盲猜，也就是取其他地点的平均值，偏差约为{{looGuess}} ppb。在未纳入拟合的中国嫦娥六号样品上，地图的偏差为{{e.ce6}} ppb。嫦娥五号的两项已发表测量结果不一致（3.7和11.2 ppb），所以我们暂不评分。11.2这个数值和嫦娥六号的数值出自同一实验室，因此其中一个若有问题，另一个也可能有问题。范围覆盖了全部{{cov.calN}}个着陆点以及嫦娥六号，但钛地图正是用这些月壤训练的，而且九个地点无法说明范围成立的频率。请把它看作一个可能的区间，而不是确定的结论。纬度{{maxLat}}°以上，地图不显示任何数值。
    sources: [M1, S23, S32, S46, S49]

  - id: where-best
    q: "最佳地点在哪里？"
    a: >
      富含钛的暗色熔岩平原，特别是月球正面的静海和风暴洋。我们的模型给出的中位数约为{{med.proc0}}至{{med.tranq0}} ppb；一个较早的已发表模型给出的数值超过20 ppb。风暴洋西部唯一实测过的月壤来自嫦娥五号，一项研究测得3.7 ppb，另一项测得11.2 ppb。我们的地图只依据钛。测量了迄今唯一一份背面月壤（嫦娥六号）的团队报告说，其中的氦随钛铁矿的含量而变化。按我们的解读，他们的数据没有显示背面额外接收的太阳风带来任何增加。背面的富钛平原也很少。极区仍是一个未解的问题。
    sources: [M1, S5, S7, S32, S49, S46]

  - id: worth-mining
    q: "值得开采吗？"
    a: >
      目前还没有人知道。2023年，美国地质调查局把月球氦-3归类为“推断的不可采资源”：它很可能就在那里，但把它采出来的技术并不存在，预计30年内也不会出现。氦-3因为稀缺而售价极高，一些买方也已签订早期协议。问题不在数量：全世界每年只用几千克，而月球表层3米内就有数十万吨。关键在于每一克的成本。即使在最富集的平原，按我们的中位数品位计算，获得一克也要挖掘约{{dig.tranq}}吨月壤。一台每小时挖掘100吨、只在白天作业的机器，在那里每年只能产出约2千克。这样能否盈利，尚未得到证明。
    sources: [S60, S61, S22, E1, M1, S40]

  - id: price
    q: "它值多少钱？"
    a: >
      目前没有公开的市场价格。行业报告，以及媒体报道的最大一份已签协议的金额，指向每升约2,000至3,000美元（指标准温度和压力下的一升气体）。1千克约合7,400至7,500升，因此约为每克15,000至22,000美元，或每千克1,500万至2,200万美元。出售氦-3的美国能源部没有公布每升价格。2025年5月，美国能源部同意以接近当时市场价格的价格从Interlune购买3升，但没有说明价格是多少。计划开采并出售氦-3的公司Interlune给出的价格约为每千克2,000万美元，相当于每升约2,700美元；这个数字是该公司自己的。这些都是估算和公司说法，并非市场数据。
    sources: [S16, S17]

  - id: power-earth
    q: "它能为地球供电吗？"
    a: >
      短期内不可能，也许永远不会。这需要一种目前尚不存在的聚变反应堆，其燃料的温度约为大多数聚变项目所用燃料（氘和氚）的三至五倍。试验装置已经让氦-3发生过聚变，但没有一台产出的能量超过消耗的能量。一项综述研究发现，如果月壤含20 ppb，仅供应2040年全球预期用电量的十分之一，每年就需要挖掘约500平方千米。按我们地图上最富集平原的{{med.proc0}}至{{med.tranq0}} ppb计算，则每年约为{{km2.tranq}}至{{km2.proc}}平方千米。
    sources: [S1, S59, S62, M1, E1]

  - id: clean
    q: "氦-3聚变是清洁的吗？"
    a: >
      比某些方案更清洁，但并非完全清洁。主反应不产生中子，而中子正是使反应堆部件带上放射性的原因。但氘原子之间的一些副反应无法避免，这些副反应确实会产生中子。
    sources: [S1]

  - id: uses-today
    q: "目前它有什么用途？"
    a: >
      主要用于制冷和探测。专用制冷机利用它达到仅比绝对零度高极小一点的温度，许多量子计算机和物理实验都需要这样的条件。每台制冷机装有约5至40升。它还用于安防和科研领域的中子探测器，以及一些医学肺部扫描。
    sources: [S9, S14, S22b]

  - id: legal
    q: "开采月球合法吗？"
    a: >
      这个问题尚无定论。1967年的《外层空间条约》规定任何国家都不能将月球据为己有，但没有明确说明企业是否可以获取并出售资源。1979年的一项条约将月球资源称为人类共同继承财产，但加入的国家很少。美国、卢森堡和日本有法律允许企业拥有自己采集的资源，阿拉伯联合酋长国则实行许可证管理。已有79个国家签署的《阿尔忒弥斯协定》认为，采集资源本身并不构成领土主张；中国和俄罗斯没有签署。联合国的一个工作组正在起草自愿性原则，目标是在2027年达成一致。
    sources: [S18, S19, S19b, S20, S23b, S23c]

  - id: who
    q: "谁在尝试获取它？"
    a: >
      初创公司Interlune已签订多项氦-3销售协议，其中一项是在2029年4月前向美国能源部交付3升。它最初交付的可能是在地球上从氦中分离出的氦-3。它计划用Griffin-1着陆器把一台相机送上月球（最早2027年1月），并于2028年进行一次小型提取试验。这台相机读取的是钛和月壤年龄，而不是氦本身，而且在南极附近着陆，我们的地图在那里是空白的。Black Moon Energy称，美国能源部也于2026年3月签约，将向它购买氦-3。Magna Petra计划搭乘ispace着陆器，用NASA仪器测量氦-3，现改为任务4或之后的任务（约2029年）。中国科学家正在研究嫦娥五号月壤中的氦-3。至今还没有人在月球上开采出氦-3。
    sources: [S21, S21b, S24b, S25b, S26b, S48]

  - id: harm
    q: "开采会破坏月球吗？"
    a: >
      开采会翻动大片表层月壤，而这些月壤也记录着太阳的历史。机器和着陆器扬起的尘埃可能干扰其他任务，并损坏阿波罗着陆点等历史遗址。阿波罗11号就降落在我们地图上最富集的平原之内。NASA已发布远离这些遗址的建议，但没有任何有约束力的国际规则要求这样做。国际无线电规则确实保护月球背面，为的是射电天文观测。
    sources: [S27b, S27c]

  - id: other-gases
    q: "还能从月壤中得到其他东西吗？"
    a: >
      能，而且数量多得多。每获得一千克氦-3，加热月壤还会释放约6吨氢、3吨普通氦和3吨水，外加一些含碳和含氮的气体。在月球上，这些物质可能比氦-3本身更有用，例如用作火箭燃料。
    sources: [S22]

  - id: data
    q: "你们的数据从哪里来？我可以使用吗？"
    a: >
      来自已发表的科学成果：对阿波罗和月球号样品的实验室分析结果，以及NASA、JAXA等机构利用月球轨道器制作的地图。每个图层都链接到其来源和我们的方法页面。我们的地图和数据可依据知识共享署名许可协议下载和再利用，只需注明我们和原始任务即可。
    sources: [M1]
---

# 资料来源

M1、E1、S1、S2、S3、S5、S9、S10、S22、S23、S25、S48以及S59至S62列于story.md；S4、S6、S8、S12至S14、S24以及S26至S53列于methodology.md。本页的其他来源：

- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). *Geophysical Research Letters* 26(3), 385 to 388. <https://doi.org/10.1029/1998GL900305>（最高值出现在月球背面月海和月球正面高钛月海）。
- **S16** Interlune新闻稿（2025-05-07）。US Department of Energy buys helium-3 from Interlune. <https://www.interlune.space/press-release/u-s-department-of-energy-buys-helium-3-from-u-s-space-resources-company-interlune-in-historic-agreement> ；每千克2,000万美元的价格为Interlune的说法（首席执行官Rob Meyerson对SpaceNews所说，由heise报道，2025-01-28）：<https://heise.de/en/news/Interlune-Helium-3-from-the-moon-for-quantum-computers-on-Earth-10259748.html>。2,000万 ÷ 每千克7,430升，约为每升2,700美元。
- **S17** 批量价格约为每升2,000至3,000美元，由以下数字取整得出：每升1,900至2,600美元（PostQuantum，2026-05-23），<https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/> ；每升2,000至2,500美元（Pulsar Helium，该公司称来源为美国能源部同位素计划，未注明日期，2026-12-19查阅），<https://pulsarhelium.com/he-hub/about-he/> ；每升约2,500美元（Edelgas Group，CIM Magazine，2025-09-25），<https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/> ；媒体报道的Bluefors交易金额（超过3亿美元，最多100,000升，见同一篇文章），折合每升至少约3,000美元；美国能源部同位素计划没有公布每升价格（2026-12-20查阅），<https://www.isotopes.gov/Supply-and-Demand-of-Helium-3> ；2025年5月，美国能源部同意大致按当时的商业市场价格（原文为“at approximately today's commercial market price”）从Interlune购买3升，价格未公开（Inside Outer Space，2026-03-19），<https://www.leonarddavid.com/?p=48064>。标准温度和压力下气体的升数，每千克约7,400至7,500升。标注为“估算”。
- **S18** 《外层空间条约》（1967），第二条。联合国外层空间事务厅。<https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outerspacetreaty.html>
- **S19** 美国《商业航天发射竞争法》，公法114-90（2015），第四编，51 U.S.C. 51303。<https://www.congress.gov/bill/114th-congress/house-bill/2262>
- **S19b** 卢森堡，2017年7月20日关于太空资源勘探和利用的法律：<https://space-agency.public.lu/en/agency/legal-framework/law_space_resources_english_translation.html>。日本，关于太空资源的2021年第83号法律：许可证持有人拥有其按获批计划提取的资源。阿拉伯联合酋长国，2023年第46号联邦法令（取代2019年第12号联邦法律）：太空活动需要阿联酋航天局的许可证。<https://uaelegislation.gov.ae/en/legislations/2129>
- **S20** NASA，《阿尔忒弥斯协定》。<https://www.nasa.gov/artemis-accords/>（据NASA 2026-12-13发布的消息，共79个签署国）。
- **S21** Interlune的交易：美国能源部同位素计划，2029年4月前交付3升（2025-05-07）；Maybell Quantum，2029年至2035年每年数千升（2025-05-07）；Bluefors，2028年至2037年每年最多10,000升（2025-09-16）。<https://www.interlune.space/press-release/interlune-announces-maybell-quantum-as-first-commercial-customer-to-buy-helium-3>
- **S21b** Black Moon Energy（2026-03-18），该公司自己宣布与美国能源部签订合同：<https://blackmoon.energy/press-releases/black-moon-energy-signs-contract-with-department-of-energy-for-purchase-of-lunar-helium-3/>
- **S22b** 美国国会研究服务处（2011）。The helium-3 shortage: supply, demand, and options for Congress, R41419（医学肺部成像、中子探测器）。<https://www.everycrsreport.com/files/20111006_R41419_7303f1d7c70786db47dd2aa18ba24f7a85e9c23d.html>
- **S23b** 《月球协定》（1979）。联合国外层空间事务厅。<https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/moon-agreement.html>（约17个缔约方；美国、中国和俄罗斯不在其中）。
- **S23c** Ünüvar, G. (2026-09-25). Space resources and the anatomy of consensus at COPUOS. Opinio Juris. <https://opiniojuris.org/2026/09/25/space-resources-and-the-anatomy-of-consensus-at-copuos/>（联合国工作组的原则草案，不具约束力，目标是在2027年达成共识）。
- **S24b** Interlune多光谱相机搭载于Astrolab FLIP月球车，随Astrobotic Griffin-1发射（2025-08-05）：<https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/> ；NASA资助的Interlune载荷将搭乘2028年的商业着陆器（2026-05-04）：<https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development>。Griffin-1计划最早于2027年1月发射（NASA与Voyager，2026年末，据Wikipedia，2026-12-19查阅）：<https://en.wikipedia.org/wiki/Griffin_Mission_One>
- **S25b** Magna Petra与ispace：NASA的MSOLO质谱仪将搭载于ispace微型月球车，用于测量氦-3（2025-10-03），<https://ispace-inc.com/wp-content/uploads/2025/10/20251003-MagnaPetra_ispace.pdf> ；已从任务3移至任务4或之后，计划于2029年（ispace财报电话会议，2026-08-12），<https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/>
- **S26b** 中国科学院（2026-07-24），媒体报道。嫦娥五号月壤中困于气泡内的氦-3；相关研究见方法说明中的S13。<https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml>
- **S27b** NASA (2011). NASA's recommendations to space-faring entities: how to protect and preserve the historic and scientific value of U.S. government lunar artifacts. <https://www.nasa.gov/pdf/617743main_NASA-USG_LUNAR_HISTORIC_SITES_RevA-508.pdf>
- **S27c** 国际电信联盟（2026-08）。Cosmology from the Moon in a radio-quiet environment. <https://www.itu.int/hub/2026/08/cosmology-from-the-moon-in-a-radio-quiet-environment/>（《无线电规则》第22.22至22.25款：月球屏蔽区）。

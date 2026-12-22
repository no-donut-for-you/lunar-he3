---
id: story
title: "月球上的氦-3：九步读懂"
lang: zh-Hans
status: draft
updated: 2026-12-22
# view.layer: he3 | tio2 | basemap | illumination. view.zoom: 1 (whole globe) to 2.4 (closest).
# lat/lon are camera targets in degrees, east positive.
chapters:
  - id: sun-to-soil
    title: "从太阳到月壤"
    claim: "数十亿年来，太阳一直把氦送进月球的尘土里。"
    lead: "太阳风直接打在没有保护的月面上，被困在尘土中。它的氦原子中约每2,400个就有1个是稀有的轻氦，也就是氦-3。"
    keyLabel: "太阳风中每个氦-4原子对应的氦-3"
    view: { layer: basemap, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "约2,400分之一"
      label: "太阳风中氦-3原子与氦-4原子的数量之比（已发表数值：2,200分之一至2,700分之一）"
      sources: [S3, S50, S1]
    key:
      short: "2,400分之一"
      kind: measured
      format: "{n}分之一"
      rangeCaption: "航天器测得的已发表数值"
      range: { low: 2200, central: 2400, high: 2700, min: 2000, max: 2800 }
    body: >
      太阳向太空吹出一股稀薄的粒子流，称为太阳风。地球的大气和磁场使它无法到达地面。月球既没有大气，也没有全球磁场，因此这些粒子直接撞击月面，一点一点地嵌入月尘之中，持续了数十亿年。其中大部分是氢，有百分之几是氦，而这些氦中只有极小一部分是稀有的轻质氦，也就是氦-3。

  - id: why-titanium
    title: "为什么钛很重要"
    claim: "最能留住氦的，是一种深色矿物。"
    lead: "钛铁矿是一种富含钛的矿物，含有的氦远多于月球上其他常见矿物。一项研究给出的数字是10至100倍。卫星能从轨道上测量钛，因此没人着陆过的地方也能估算氦-3。"
    keyLabel: "钛铁矿与其他矿物的氦含量之比，一项已发表的估算"
    view: { layer: tio2, lat: 8.5, lon: 31.4, zoom: 2 }
    figure:
      value: "10至100倍"
      label: "钛铁矿与月球其他常见矿物的氦含量之比。这是一项已发表的估算：我们没有找到支持它的实验室测试"
      sources: [S25, S2, M1]
    key:
      short: "10至100倍"
      kind: modelled
    map: { site: tranquillitatis, layer: tio2 }
    body: >
      不同的月尘，保留氦的能力并不一样。一种名为钛铁矿的富钛暗色矿物，保留氦的能力远胜于其他矿物。因此，由富钛熔岩形成的月壤往往含氦-3最多。卫星可以从轨道上测绘钛的分布，让我们能够估算无人到访之处的氦-3含量。即便如此，氦-3仍然极为稀少：按月壤样品的平均值，约为十亿分之四。在我们的地图上，整个月面的数值更接近十亿分之二至三，因为月面大部分是钛含量很低的浅色高地。

  - id: old-soil
    title: "越古老的月壤，含量越高"
    claim: "月壤在太阳风中待得越久，含量越高。"
    lead: "古老的月壤比年轻撞击坑的新鲜岩石收集氦的时间更长。小型撞击把它混入表层几米。"
    keyLabel: "气体含量大致相同的深度（阿波罗钻芯）"
    view: { layer: basemap, lat: 9.6, lon: -20.1, zoom: 2.2 }
    figure:
      value: "2至3米"
      label: "阿波罗钻探岩芯显示太阳风气体含量大致不变的深度范围。阿波罗最深也只钻到这里"
      sources: [S1, S2, M1]
    key:
      short: "2至3米"
      kind: measured
    map: { at: "9.6,-20.1", layer: basemap, label: "哥白尼撞击坑" }
    body: >
      一片月壤暴露在太阳风下的时间越长，积累的氦就越多。科学家称之为成熟度。年轻的撞击坑周围，例如这里的哥白尼撞击坑，散布着撞击时抛出的新鲜岩石；这些岩石暴露时间不长，所以看起来很明亮。小陨石不断翻搅表层，把氦向下混入上部几米的月壤。我们的地图不使用月壤年龄：在一个早期版本中加入它时，地图在我们的检验中偏差反而更大。

  - id: best-spots
    title: "最佳地点在哪里"
    claim: "最富集的平原约为{{med.proc0}}至{{med.tranq0}} ppb（按质量计的十亿分之一）。"
    lead: "正面有两片富钛的暗色平原格外突出：静海和风暴洋。这些是我们的估算，每个点的范围更宽。"
    keyLabel: "最富集平原的中位数"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "约{{med.proc0}}至{{med.tranq0}} ppb"
      label: "在最富钛的平原（风暴洋西部、静海）上我们中心估算值的中位数；每个点的范围更宽。风暴洋西部唯一实测过的月壤来自嫦娥五号，一项研究测得3.7 ppb，另一项测得11.2 ppb"
      sources: [M1, S1, S5, S23, S32, S49, S46]
    key:
      short: "{{med.proc0}}至{{med.tranq0}} ppb"
      note: "最富集平原上我们估算值的中间数。每个点的范围更宽。"
      kind: modelled
      ref: "site:Apollo 11"
      format: "{n} ppb"
      rangeCaption: "阿波罗11号着陆点：我们的范围，以及在那里测得的月壤"
      measured: "阿波罗11号月壤"
    map: { site: procellarum }
    body: >
      顺着钛的分布看，月球正面有两片暗色平原格外突出：阿波罗11号着陆的静海，以及广阔的风暴洋。我们的地图只依据钛来估算氦-3，钛数据来自日本的Kaguya探测器。自{{model}}起，地图以每个着陆点实测月壤的平均值来检验；对大多数阿波罗着陆点来说，这个平均值低于以前使用的数值。由于这一点，再加上采用了较新的钛地图，这些平原的数值比早期版本低。迄今唯一实测过的背面月壤来自嫦娥六号，测量它的团队报告说，其中的氦随钛铁矿的含量而变化；实测值也落在我们给出的范围之内。月球背面富钛平原很少：那里的高地估算值约为{{med.far}} ppb。还有一个局限：用来检验地图的着陆点都位于赤道两侧27°以内。位于南纬约42°的嫦娥六号，是这一范围之外唯一可以评分的检验，而更靠近两极的地方没有任何检验。

  - id: how-much
    title: "总量有多少"
    claim: "约{{t.central}}吨，分布得非常稀薄。"
    lead: "这是我们对月球北纬{{maxLat}}°至南纬{{maxLat}}°之间、表层3米内氦-3总量的中心估算。在最富集的两片平原上，挖1平方千米、深3米，也只有约{{kg.proc}}至{{kg.tranq}}千克。"
    keyLabel: "月球纬度{{maxLat}}°以内的氦-3"
    view: { layer: he3, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "每平方千米约{{kg.proc}}至{{kg.tranq}}千克"
      label: "最富集的两片平原表层3米内的氦-3，按{{med.proc0}}至{{med.tranq0}} ppb计（我们的中位数）。只有较早的估算（20 ppb）成立，才会达到100千克"
      sources: [M1, S1, S5, S23, S25, S61, E1]
    key:
      kind: modelled
      ref: inventory
      format: "{n}吨"
      unit: "吨"
      marks: [{ value: 650000, kind: published, label: "Fa & Jin" }, { value: 2470000, kind: published, label: "Slyuta" }]
    map: { site: tranquillitatis }
    body: >
      我们的中心估算是：在月球北纬{{maxLat}}°至南纬{{maxLat}}°之间、表层3米内，约有{{t.central}}吨氦-3。我们的低值图和高值图合计分别约为{{t.low}}吨和{{t.high}}吨。用其他合理的方式把公式拟合到同样的月壤，得到的总量更高，最多为{{t.rangeHi}}吨。在我们的总量中，约{{highland}}%位于低钛月壤（以高地为主），那里的估算只依赖对{{fitSites}}个阿波罗着陆点月壤的拟合。已发表的全月估算值从约65万吨到约250万吨不等。差距如此之大，主要是因为各项研究假设的月壤深度和密度不同，对高地氦含量的假设也不同。无论如何，氦-3都分布得极为稀薄。在最富集的两片平原上，一平方千米的土地挖到3米深，也只含约{{kg.proc}}至{{kg.tranq}}千克氦-3。全世界每年只用几千克，所以问题不在数量，关键在于每一克的成本。

  - id: getting-it-out
    title: "如何把它取出来"
    claim: "1克需要约{{dig.tranq}}吨月壤。"
    lead: "需要铲起松散的月壤，加热到约700 °C，再收集释放出的气体。难点在于规模：极少的产量需要海量的月壤。"
    keyLabel: "获得1克氦-3需挖掘的月壤"
    view: { layer: he3, lat: 8.5, lon: 31.4, zoom: 2.4 }
    figure:
      value: "约{{dig.tranq}}吨"
      label: "按{{med.tranq0}} ppb（我们在最佳平原上的中位数）和实际回收率计算，获得1克氦-3需挖掘的月壤（按20 ppb计约72吨）"
      sources: [M1, S22, S34, E1]
    key:
      short: "{{dig.tranq}}吨土壤"
      kind: modelled
    map: { site: tranquillitatis }
    body: >
      氦-3并不是聚集在可以钻取的矿囊里。需要铲起松散的月壤，筛出最细的尘粒，再加热到约700 °C。这样可以释放出其中80%至90%的氦-3。摇动月壤也许不用加热就能释放出其中很大一部分气体，但目前只在模拟月壤上得到过证明。然后还要把氦-3与数量多得多的氢和普通氦分离开。难点在于规模：机器必须挖掘并加热海量月壤，才能得到极少的产出。

  - id: who-wants-it
    title: "谁需要它，为什么"
    claim: "还没人在月球上开采出氦-3，买家就已签约。"
    lead: "如今的需求来自量子计算机和实验室使用的超低温制冷机，而不是发电厂。美国每年只供应数千升，全世界每年也许有22,000至30,000升。"
    keyLabel: "已约定的采购：Bluefors向Interlune购买"
    view: { layer: basemap, lat: 15, lon: -20, zoom: 1.2 }
    figure:
      value: "每年最多10,000升"
      label: "制冷设备制造商Bluefors同意从Interlune购买的氦-3，2028年至2037年（每年约1.35千克）"
      sources: [S10, S9, S48, S61]
    key:
      short: "每年最多10,000升"
      kind: claimed
    map: { site: procellarum }
    body: >
      目前的需求并非来自发电厂，而是来自量子计算机和物理实验室使用的超低温制冷机，以及辐射探测器。在地球上，氦-3主要来自氚的缓慢衰变。美国每年只供应数千升，全世界每年也许有22,000至30,000升。因此，还没有人在月球上开采出氦-3，就已有几家买方签约购买来自月球的氦-3。Interlune是其中大多数协议的卖方；该公司表示，它最初交付的可能是在地球上从氦中分离出的氦-3。

  - id: fusion-power
    title: "它能为地球供电吗？"
    claim: "一种可能的燃料，用于一种还没人造出来的反应堆。"
    lead: "氦-3聚变产生的放射性废物很少，但还没有任何装置用它产出的能量超过自身消耗的能量。要提供2040年全球电力的十分之一，每年需要挖掘一千多平方千米的月面。"
    keyLabel: "供应2040年全球10%的电力，每年需要在我们地图上最富集的月壤中挖掘的面积"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "每年约{{km2.tranq}}至{{km2.proc}}平方千米"
      label: "为满足2040年全球预期用电量的10%，每年需挖掘3米深的月壤面积，按我们地图上最富集平原的{{med.proc0}}至{{med.tranq0}} ppb计。2015年的一篇综述给出的是每年500平方千米，对应含20 ppb的月壤"
      sources: [M1, S1, S59, S62, E1]
    key:
      short: "每年超过1,000平方千米"
      kind: modelled
    map: { site: procellarum }
    body: >
      理论上，氦-3可以作为一种核聚变的燃料，这种聚变产生的放射性废物很少。一克氦-3释放的热量约相当于燃烧24吨煤。试验装置已经让它发生过聚变，但没有一台产出的能量超过消耗的能量，而且这种燃料所需的温度约为大多数聚变项目所用燃料（氘和氚）的三至五倍。按我们地图上的品位，要供应2040年全球预期用电量的十分之一，就意味着每年要挖掘一千多平方千米的土地。

  - id: unknowns
    title: "我们仍不知道的事"
    claim: "这张地图只用{{fitN}}个地点的月壤检验过。"
    lead: "依次把每个地点排除在拟合之外检验，范围全部{{cov.calN}}次都命中，但九个地点无法证明它命中的频率。两极和最富集的地点从未采样。"
    keyLabel: "用来检验地图的着陆点"
    view: { layer: illumination, lat: -89.9, lon: 0, zoom: 2 }
    figure:
      value: "9个地点"
      label: "用来检验我们地图的阿波罗和月球号着陆点，均有氦-3实测值，全部位于月球正面。公式本身是用{{fitSites}}个阿波罗着陆点的月壤拟合的"
      sources: [M1, S23, S32, S46, S49, S60]
    key:
      short: "9个地点"
      kind: measured
      ref: "site:Chang'e-5"
      format: "{n} ppb"
      rangeCaption: "嫦娥五号着陆点（地图未用它拟合）：我们的范围，以及两份实测月壤"
      measured: "Li 2023"
      marks: [{ value: 11.2, kind: measured, label: "Zhang 2024" }]
    map: { site: shackleton, layer: illumination }
    body: >
      我们的地图是一项估算，仅用{{fitN}}个地点的月壤进行检验。把这些地点依次排除在拟合之外，地图在被排除地点的偏差约为{{looB1}} ppb，范围覆盖了全部{{cov.calN}}个。这听起来比实际情况要好：钛地图正是用这些月壤训练的，而且九个地点无法说明范围成立的频率。在我们留作检验的嫦娥六号月壤上，地图的偏差为{{e.ce6}} ppb。嫦娥五号月壤的两项研究结果不一致（3.7和11.2 ppb），所以我们暂不评分。图上最富集的地点从未被采样。部分氦可能在运回地球途中从样品中逸失，因此真实值可能更高。我们使用的钛地图止于纬度{{maxLat}}°，也没有人知道极寒的极区能保留多少氦，所以地图在那之外不显示任何数值。而且至今还没有人证明开采氦-3能够盈利。2023年，美国地质调查局把月球氦-3归类为“推断的不可采资源”：它很可能就在那里，但把它采出来的技术并不存在，预计30年内也不会出现。
---

# 资料来源

每章的 `sources` 列表涵盖该章的数据卡片及正文中的每个数字。

- **M1** Helunar模型{{model}}。公式、输入数据、基于{{fitSites}}个阿波罗着陆点{{fitSoils}}份月壤的标定、在{{fitN}}个着陆点上的检验以及范围，见“地图如何制作”。中位数：静海{{med.tranq}} ppb，风暴洋西部{{med.proc}} ppb，月球背面高地{{med.far}} ppb；按1,660 kg/m³计，纬度{{maxLat}}°以下月球表层3米内总量的中心值约为{{t.central}}吨（采用各种合理的关系式为{{t.rangeLo}}至{{t.rangeHi}}吨），下限{{t.low}}吨，上限{{t.high}}吨；中心总量中约{{highland}}%位于低钛（以高地为主）网格单元。下限总量依赖{{floor}} ppb的下限值，即实测的最低测站平均值（占下限总量的{{floorShare}}%；不设下限值时为{{t.lowNoFloor}}吨）。以全样月壤平均值进行的留一着陆点检验：{{cov.calN}}个着陆点中有{{cov.cal}}个落在范围内，嫦娥六号也在范围内；误差{{looB}} ppb；嫦娥五号的两个已发表数值不一致，因此暂不评分。
- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 to 167. https://doi.org/10.1177/0309133314567585. 用于：钻探岩芯中2至3米深度内含量恒定的剖面，这也是阿波罗钻探所及的深度；最富集月海约0.10 g/m²（按3米深度，200万平方千米上共2 × 10⁸ kg）；按50%效率和含20 ppb的月壤计，满足2040年预测全球用电量（40,000 TWh）的10%每年需500平方千米；太阳风He/H约0.04；样品中的氦可能损失多达40%。
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. 经S1转引。阿波罗和月球号月壤平均4.2 ± 3.4 ppb（Ding et al. 2023给出的阿波罗平均值为3.59 ppb）。
- **S3** Coplan, Ogilvie, Bochsler and Geiss. The relative abundance of ³He⁺⁺ in the solar wind。ISEE-3航天器1978年至1981年的数据：太阳风³He/⁴He约为4.3 × 10⁻⁴，与阿波罗箔片测量结果一致。NASA技术报告：<https://ntrs.nasa.gov/citations/19840005043>。Ulysses数据给出约3.75 × 10⁻⁴；嫦娥五号月壤给出4.02 × 10⁻⁴（方法说明中的S32）。
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 to 23. https://doi.org/10.1016/j.icarus.2007.03.014. 静海和风暴洋超过20 ppb；全月总量约6.5 × 10⁸ kg。
- **S9** 美国能源部同位素计划。Supply and demand of helium-3. <https://www.isotopes.gov/Supply-and-Demand-of-Helium-3>（每年由氚衰变提供“数千升”）。
- **S10** Bluefors新闻稿（2025-09-16）。Bluefors to source helium-3 from the Moon with Interlune. <https://bluefors.com/news/bluefors-to-source-helium-3-from-the-moon-with-interlune-to-power-next-phase-of-quantum-industry-growth/>。按每千克7,430升计，10,000升约为1.35千克。
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. NASA KSC, AIAA ASCEND 2021. https://ntrs.nasa.gov/citations/20210022801. 按20 ppb开采75吨得1克³He（威斯康星大学Mark III）；释放量随温度变化；在室温下让模拟月壤保持运动，可释放出注入的⁴He的70%至96%。
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf. 700 °C时释放80%至90%的³He（Gibson 1971）。
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 to 7432. https://doi.org/10.1016/j.gca.2009.09.013. 太阳风³He/⁴He为(4.64 ± 0.09) × 10⁻⁴，约2,200分之一。
- **S23** Slyuta, E. N., Abdrakhimov, A. M. and Galimov, E. M. (2007). LPSC XXXVIII, abstract 2175. https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf. 阿波罗11、12、14、15、16、17号及月球16、20、24号着陆点的氦-3数值；全月总量约247万吨。
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. 嫦娥五号月壤：³He为3.74 ppb，这是我们根据已发表的⁴He和同位素比值算出的；地图在该处为{{s.ce5.c}} ppb。
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. 另一份嫦娥五号月壤，用同样方法测量、取自不同铲样：³He为11.2 ppb，这也是我们算出的。它与嫦娥六号的数值（S46）出自同一实验室。
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). *Nature Geoscience* 19, 887 to 892. https://doi.org/10.1038/s41561-026-02042-w. 嫦娥六号月壤：由已发表的⁴He和³He/⁴He换算，³He为4.42 ppb（评分时采用{{s.ce6.m}} ppb），地图在该处为{{s.ce6.c}} ppb（{{s.ce6.lo}}至{{s.ce6.hi}}）；其作者报告说，钛铁矿对月壤含多少氦起着关键作用。背面月壤的氦没有因额外的太阳风而增多，这是我们的解读；ppb数值是我们自己的计算。
- **S48** GeekWire (2026). Interlune helium-3 Cold Capture. https://www.geekwire.com/2026/interlune-helium-3-cold-capture-moon/. 据报道，Interlune最初的氦-3发货可能来自地球上的氦。
- **S25** Ding, C. et al. (2023). *IEEE JSTARS* 16, 2764 to 2776. https://doi.org/10.1109/JSTARS.2023.3253499. 文中称钛铁矿保留的氦是辉石、橄榄石或斜长石的10至100倍；该文并未测量这一点，我们也没有找到这个数字的实验室来源。另给出嫦娥三号着陆区为0.083至0.114 g/m²。
- **S59** Jacquinot, J. and Sadler, G. J. (1992). D-³He fusion in the Joint European Torus tokamak: recent experimental results. *Fusion Technology* 21(4), 2254 to 2264. https://www.ans.org/pubs/journals/fst/article-29719/. 氘与氦-3产生140 kW聚变功率，约为加热燃料所用功率的1%。
- **S60** Keszthelyi, L. P. et al. (2023). US Geological Survey Circular 1507，关于太空资源的分类。https://pubs.usgs.gov/circ/1507/cir1507.pdf. 第9页把月球³He称为“inferred unrecoverable resource”（推断的不可采资源）；第5页对“不可采”的定义是：技术并不存在，30年内也不太可能出现。
- **S61** 全球氦-3供应量，每年约22,000至30,000升，约3至4千克。行业报告；两者都没有指明一手来源。Lowy Institute（2025-09-24），<https://www.lowyinstitute.org/the-interpreter/real-battle-moon-s-resources-here-earth>；PostQuantum（2026-05-23），<https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/>
- **S62** Wurzel, S. E. and Hsu, S. C. (2022). Progress toward fusion energy breakeven and gain as measured against the Lawson criterion. https://arxiv.org/abs/2105.10954. 表III：反应堆所需的三重积，D-T在14 keV时最低，D-³He在63至68 keV时最低。
- **E1** 我们根据自己的工程笔记所做的计算：需挖掘月壤 = 1 g ÷ (C × 10⁻⁹ × 0.69)，其中0.69为总回收率（90%的氦随细尘保留，700 °C时释放85%，捕集90%）。由此得出{{med.tranq0}} ppb时约{{dig.tranq}}吨、20 ppb时72吨，与S22一致。3米深度内每平方千米的氦-3 = C × 10⁻⁹ × 1,660 kg/m³ × 3 m × 10⁶ m²，每ppb约5千克：{{med.proc}} ppb时约{{kg.proc}}千克，{{med.tranq}} ppb时约{{kg.tranq}}千克，20 ppb时约100千克。供应2040年全球十分之一的电力需挖掘的面积：S1给出的是20 ppb时每年500平方千米，按我们的中位数换算，{{med.tranq}} ppb时约{{km2.tranq}}平方千米，{{med.proc}} ppb时约{{km2.proc}}平方千米。1克³He在D-³He聚变中释放约163 MWh热量（每次反应18.35 MeV）；按煤约24 MJ/kg计，约24吨煤产生同样的热量。“温度约为……的三至五倍”：在NASA的一份报告中（<https://ntrs.nasa.gov/api/citations/19930004797/downloads/19930004797.pdf>），D-T聚变在约20 keV时效果最佳，D-³He约为60 keV；S62给出的分别约为14 keV和63至68 keV。

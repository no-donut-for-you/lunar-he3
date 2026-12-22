---
id: methodology
title: "地图如何制作"
lang: zh-Hans
status: draft
updated: 2026-12-22
model: "{{model}}"
---

# 地图如何制作

## 简要说明

从来没有人测量过整个月球的氦-3。我们用{{fitN}}个阿波罗和月球号着陆点的实验室数值来检验地图，这些地点全部位于朝向地球的一面。嫦娥五号和嫦娥六号的月壤也已有测量结果，它们不参与拟合。在其他所有地方，我们都是估算。

我们的模型{{model}}只依据一条线索来估算氦-3：从轨道上测绘的钛。富含含钛矿物钛铁矿的月壤最能保留氦。钛与氦-3之间的关系在{{fitSites}}个阿波罗着陆点的{{fitSoils}}份月壤上拟合。钛数据现在来自日本Kaguya探测器制作的两张地图。

{{model}}改变了检验所依据的数值。早期版本以2007年汇编的着陆点数值评分，对大多数阿波罗着陆点来说，这些数值高于当地实测的月壤。{{model}}采用每个着陆点已发表月壤测量结果的平均值。按这些数值，上一版地图{{prevModel}}几乎处处偏高。

误差可能有多大？把这{{fitN}}个着陆点依次排除在拟合之外（三个月球号着陆点从未用于拟合），地图的偏差约为{{looB1}} ppb。在唯一可以评分的新地点嫦娥六号，偏差为{{e.ce6}} ppb。嫦娥五号的两项已发表测量结果不一致（3.7和11.2 ppb），因此在第三次测量给出定论之前，我们不对它评分。

范围的含义：在同一项检验中，{{fitN}}个地点和嫦娥六号全部落在各自的范围内。九个地点无法说明这类范围成立的频率，所以请把它看作一个可能的区间，而不是确定的结论。范围的下限从不低于{{floor}} ppb，即着陆点实测的最低测站平均值（阿波罗16号）。钛地图止于纬度{{maxLat}}°；在此以上，地图不显示任何数值。

## 技术说明

### 1. 地图表示的量

| 物理量 | 符号 | 单位 |
|---|---|---|
| 混合的上层月壤中的³He浓度 | C | ppb，按质量计（ng/g） |
| 范围的下限和上限 | C_low, C_high | ppb，按质量计 |
| 中心值的一倍标准差不确定性 | s | ppb，按质量计 |
| 质量代码（钛数据来源） | Q | 0, 1（{{maxLat}}°以上为空） |
| 明确声明的备选关系（着陆点内部拟合） | C_A | ppb，按质量计 |
| 3 m深度内单位面积的³He | I | g/m²（1 g/m² = 1 t/km²） |
| 一个区域内的赋存量 | M = Σ I · A_cell | 吨 |

### 2. 模型{{model}}

LHA-1最初沿用Fa and Jin (2007) [S5] 和Johnson et al. (1999) [S7] 的结构：³He随TiO₂线性增加。自版本1.2起，中心地图不含太阳风注量项。{{model}}保留这一形式，并改变了三件事：评分所依据的数值、钛地图，以及关系的拟合方式（第13节）。

**第1步：钛，T（wt%）。** 两张Kaguya多波段成像仪TiO₂地图的平均值，按发布原样使用：Yang et al. (2023)（figshare上不含嫦娥五号月壤的版本）和Zhang et al. (2023) [S55, S56]。两者都覆盖南纬65°至北纬65°，氦-3地图也到此为止。在相邻轨道之间，这两张地图有狭窄的空隙，那里用六种产品组成的TiO₂组合数据来补充，并带有其自身的不确定性。补充有一个条件：补充值换算成氦-3后，最多只能比纬度和经度{{cut.window}}°以内读数最高的Kaguya单元高出{{cut.step}} ppb。不符合条件的空隙单元保持为空。质量代码说明每个单元采用哪种来源：0 = Kaguya平均值，1 = 组合数据补充。计算范围时，0.25°分辨率下的钛不确定性取{{sigT}} wt%。在纬度{{maxLat}}°以上，所有氦-3图层（包括质量代码）都为空。

在数据版本1.3.1及更早的版本中，组合数据还补充了纬度65°至70°的条带。它在贫钛的高地月壤上给出了虚假的高值，因此我们把它去掉了（第13节）。

两张Kaguya地图都由其作者用返回的阿波罗和月球号月壤训练过，Zhang et al. (2023) 还用了嫦娥五号月壤。所以在这{{fitN}}个着陆点，钛并不是独立的读数。只有嫦娥六号是独立的（第5节）。

**第2步：钛与氦-3之间的关系。** 它在{{fitSites}}个阿波罗着陆点的{{fitSoils}}份全样月壤上拟合，每个着陆点一个截距（混合模型）。斜率来自着陆点平均值之间的差异，也就是地图所处理的尺度（着陆点之间的斜率，即Mundlak斜率）[S58]：

```
C = {{fx.c0}} + {{fx.c1}} · T
```

在着陆点内部，斜率较低（{{fx.bw}}）。着陆点平均值围绕这条直线的离散为τ = {{tau}} ppb。月球号着陆点不参与拟合，因为数据集中没有它们逐个样品的全样氦和月壤化学数据；它们与阿波罗着陆点一样参与评分（第5节）。

**第3步：备选关系。** 对同样的月壤，另外保留三种站得住脚的拟合：

| 关系 | 公式 | 用途 |
|---|---|---|
| 着陆点之间，{{model}}（中心） | {{fx.c0}} + {{fx.c1}}·T | 中心地图 |
| 着陆点内部（REML随机截距） | {{fx.r0}} + {{fx.r1}}·T | 明确声明的备选关系，图层he3_alt_a；扩大范围，并给出总量范围的上端 |
| 合并，一条直线穿过所有月壤 | {{fx.p0}} + {{fx.p1}}·T | 敏感性分析 |
| 仅用着陆点平均值 | {{fx.o0}} + {{fx.o1}}·T | 敏感性分析 |

中心关系在运行之前就已确定，并且在依次留出的着陆点上误差最低（{{looB}} ppb，着陆点内部拟合为{{alt.reml.loo}}）。着陆点内部拟合的区间评分最好（{{alt.reml.score}}，中心关系为{{score}}），所以由它确定总量范围的上端（第4节）。

**第4步：范围。** 在每个网格单元中：

```
s²     = τ² + Var(a + b·T) + b²·σ_T² + s_struct²
C_low  = max({{floor}}, C - 1.645·s)
C_high = C + 1.645·s
```

Var(a + b·T)是拟合直线在该钛值处的不确定性，σ_T是钛的不确定性，s_struct = |C_A - C| / 1.645在两种关系不一致的地方加入与备选关系的差距。一倍标准差s作为he3_sigma发布。

**下限值{{floor}} ppb**是在着陆点测得的最低测站平均值（阿波罗16号，11号测站）。没有它，大部分高地的下限会降到0 ppb，而从未有任何月壤显示过这样的数值。在{{floorArea}}%的制图面积上，下限就停在这个下限值，而这个下限值占下限总量的{{floorShare}}%（第4节）。

**第5步：成熟度。** Fa and Jin (2007) 和Johnson et al. (1999) 都考虑了月壤成熟度。我们无法获得已发表的系数，因此{{model}}不含成熟度项。光学成熟度（OMAT）地图作为单独图层展示，仅供参考。

**第6步：标记。**
- 高于18 ppb的数值将标记为外推，没有任何实测全样月壤高于这个值 [S58]。在{{model}}中，没有网格单元达到它。
- 在纬度{{maxLat}}°以上，所有氦-3图层都为空：网格、GeoTIFF、地图瓦片和下载文件都是如此。Kaguya钛地图到此为止，更高纬度没有样品，也没有人知道极寒的极区月壤是否会保留更多氦（第8节）。总量只针对纬度{{maxLat}}°以下的月球。

### 3. 输入数据

分析网格为0.25°（1440 × 720个单元），简单圆柱投影，基于半径1,737.4 km的IAU月球球体，经度以东为正，从-180°到180°。一个单元在赤道处宽约7.6 km。

| 输入 | 数据集 | 原始分辨率与覆盖范围 | 致谢 |
|---|---|---|---|
| TiO₂ wt%（氦-3输入） | Kaguya多波段成像仪TiO₂，Yang et al. (2023)，figshare 24081438 [S55] | 59 m，按237 m读取，南纬65°至北纬65° | Yang et al.；JAXA/SELENE |
| TiO₂ wt%（氦-3输入） | Kaguya多波段成像仪TiO₂，Zhang et al. (2023)，Zenodo 7264329 [S56] | 59 m，按237 m读取，南纬65°至北纬65° | Zhang et al.；JAXA/SELENE |
| TiO₂ wt%（仅用于轨道空隙的补充） | 六种TiO₂产品的组合：上面两种、LROC WAC（Sato et al. 2017）[S26]、Lunar Prospector（Prettyman et al. 2006）[S28]、Clementine，以及Diviner的Christiansen特征 | 0.25° | 见版本README |
| TiO₂ wt%（地图上显示的钛图层） | LROC WAC TiO₂（Sato et al. 2017）[S26]。<https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/> | 400 m，南纬70°至北纬70° | NASA/GSFC/Arizona State University |
| FeO与成熟度（背景图层） | Kaguya多波段成像仪FeO与光学成熟度（Lemelin et al.）[S27]。<https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/> | 0.25°，南纬50°至北纬50° | JAXA/SELENE；由USGS Astrogeology托管 |
| 底图 | LROC WAC全球镶嵌图，每度64像素 [S30] | 约474 m，全球 | NASA/GSFC/Arizona State University |
| 高程、坡度 | LOLA网格化数据记录LDEM_64 [S29] | 约474 m，全球 | NASA/GSFC LOLA Science Team |
| 光照、永久阴影 | LOLA平均光照与永久阴影区地图（Mazarico et al. 2011）[S31]。<https://imbrium.mit.edu/EXTRAS/ILLUMINATION/> | 源数据240 m，平均到约950 m，纬度65°以上 | NASA/GSFC |
| 温度 | Diviner辐射计测得的最高与最低热辐射温度（bolometric）（Williams et al. 2017）[S45] | 0.5°，全球 | NASA/GSFC/UCLA |
| 标定值 | 已发表的全样月壤³He分析，逐个测站整理（第5节）[S58] | 点 | 见第5节 |

**正面细节产品（he3_fine）。** 第二张氦-3地图采用同一模型（{{model}}，系数相同，未重新拟合），但使用约400 m（1/76°）的Kaguya钛平均值，而不是0.25°。范围为南纬60°至北纬60°、西经90°至东经90°，涵盖月球企业关注的正面月海。该范围没有月海掩膜，因此其中的高地也一并计算。放大到这里时，图集会显示这张地图。报告和选址筛选的数值仍取自0.25°网格。它的平均值为{{fine.mean}} ppb。重新平均到0.25°单元后，{{fine.share}}%的单元与已发布网格的差值在0.5 ppb以内。它可在数据页面单独下载（he3_fine及其范围图层）；由于文件较大，未放入zip。其局限性如下：

- 不确定性没有变小。范围仍是{{model}}的范围，下限值为{{floor}} ppb；在这一尺度上，钛的不确定性为{{sigTFine}} wt%。400 m的像素并不意味着400 m级别的误差。
- 拟合使用的是测站平均值。把它用于400 m像素，等于假设氦-3在两种尺度上都以同样方式随钛变化；目前没有任何检验。
- 模型没有成熟度项，因此含氦较少的新鲜撞击坑不会被调低。在400 m尺度上，这一点比在7.6 km时更重要。
- 高于18 ppb的数值是外推，与主地图相同。单个明亮像素更可能是钛地图的误差，而不是富集的月壤。
- 0.25°地图在嫦娥六号的检验结果照样适用。

### 4. 从浓度到赋存量

阿波罗钻探岩芯显示，注入气体在上部2至3 m内含量大致恒定，因为小规模撞击不断翻搅月壤 [S1, S2]。所有已发表的采矿设计也都挖到3 m [S22, S34]。计算赋存量时，本图集采用：

```
I [g/m²] = C [ppb] × 1e-9 × ρ × d
ρ = 1,660 kg/m³ (Carrier et al. 1991, via Crawford 2015) [S33, S1]
d = 3 m
```

由此得出每ppb约5 mg/m²（每平方千米每ppb 5 kg）。按静海的中位数（{{med.tranq}} ppb）计算约为每平方千米{{kg.tranq}} kg；按已发表的最高模型估算值20 ppb [S1, S5] 计算，约为每平方千米100 kg。

**结果（{{model}}，表层3 m）。**

| 区域 | ³He中位数（ppb） | 该区域实测月壤（ppb） |
|---|---|---|
| 静海 | {{med.tranq}} | 阿波罗11号：{{s.a11.m}}，全样月壤平均值 [S58] |
| 风暴洋西部 | {{med.proc}} | 嫦娥五号：3.7和11.2，两项研究 [S32, S49] |
| 月球背面高地 | {{med.far}} | 无 |

纬度{{maxLat}}°以下月球3 m深度内的总量，由下限、中心和上限图层分别求和：下限约{{t.low}}吨，中心约{{t.central}}吨，上限约{{t.high}}吨。作为对比，Fa and Jin (2007) 给出的全月总量约为650,000吨 [S5]。{{maxLat}}°以上地图没有估算，因此那里不给出总量。

- **中心总量取决于所用的关系。** 采用第2节中站得住脚的各种关系，中心总量从{{t.rangeLo}}吨（着陆点之间，即中心地图）到{{t.rangeHi}}吨（着陆点内部）；仅用着陆点平均值则为{{t.siteOls}}吨。
- **每次留出一个着陆点，** 中心总量在中心关系下为{{t.lsoLo}}至{{t.lsoHi}}吨，在着陆点内部关系下为{{t.lsoRemlLo}}至{{t.lsoRemlHi}}吨。六个阿波罗着陆点无法把全月总量限定得比这更窄，而且这些离散不包括钛地图的误差。
- **下限和上限是每个网格单元各自端点之和，** 因此它们不是总量的范围：它们让每个网格单元同时处在其5%或95%的端点。
- 中心总量中约{{highland}}%位于低钛网格单元（TiO₂低于2 wt%，以高地为主）。那里的数值主要取决于拟合的截距。
- 下限总量取决于{{floor}} ppb的下限值（第2节第4步）：下限值占其中的{{floorShare}}%。若不设下限值，下限总量约为{{t.lowNoFloor}}吨。

会改变总量的选择：
- 采用随深度变化的密度（Carrier剖面），3 m深度的月壤柱为每平方米5,440 kg，而不是4,980 kg，约多9% [S33]。
- 整层月壤厚于3 m：月海约4至8 m（4.4至8.1 m），高地约10 m [S23]；或者按2026年一项基于撞击坑的制图，分别约为4 m和6 m [S39]。计入整个深度会提高总量，增幅主要在高地。

这就是已发表的全月总量相差约四倍的原因（第7节）。本图集只报告3 m深度内的总量，并对此明确说明。

### 5. 标定与验证

**数据。** 对每个阿波罗着陆点，实测值是表层和沟槽月壤已发表全样分析的平均值：先逐个测站求平均，再对各测站求平均（我们称之为T\*v2）[S58]。岩芯、粒级、矿物分离物和平均值行都不计入，一项印出时未作分馏校正的阿波罗11号分析也不计入。月球20号采用唯一一项已发表的全样分析（Eugster et al. 1975）[S57]。月球16号和月球24号保留Slyuta et al. (2007) 汇编的数值，因为没有其他全样数值可用 [S23]。每个地点都有其自身的测量不确定性σ_truth。地图在某地点的数值是模型在同样这些测站上的平均值，因此地图和测量覆盖的是同一片地面。可下载的he3.tif中一个0.25°网格单元覆盖的范围更大，数值可能不同（阿波罗11号：其所在单元为{{a11.cell}} ppb，本表为{{s.a11.c}}）。

**实测值为什么变了。** 早期版本以Slyuta et al. (2007) 评分，那是从早期研究中选取汇编的数值。对六个阿波罗着陆点和月球20号来说，这些数值并不是全样月壤平均值；在阿波罗11号，15.1 ppb这个数值高于月壤10084的11次全样分析中的10次。

| 着陆点 | 旧数值（Slyuta 2007） | 全样月壤平均值，T\*v2（ppb） | σ_truth（ppb） |
|---|---|---|---|
| 阿波罗11号 | {{s.a11.old}} | {{s.a11.m}} | {{s.a11.sig}} |
| 阿波罗12号 | {{s.a12.old}} | {{s.a12.m}} | {{s.a12.sig}} |
| 阿波罗14号 | {{s.a14.old}} | {{s.a14.m}} | {{s.a14.sig}} |
| 阿波罗15号 | {{s.a15.old}} | {{s.a15.m}} | {{s.a15.sig}} |
| 阿波罗16号 | {{s.a16.old}} | {{s.a16.m}} | {{s.a16.sig}} |
| 阿波罗17号 | {{s.a17.old}} | {{s.a17.m}} | {{s.a17.sig}} |
| 月球16号 | {{s.l16.old}} | {{s.l16.m}}（Slyuta，未改变） | {{s.l16.sig}} |
| 月球20号 | {{s.l20.old}} | {{s.l20.m}}（Eugster et al. 1975，一次分析） | {{s.l20.sig}} |
| 月球24号 | {{s.l24.old}} | {{s.l24.m}}（Slyuta，未改变） | {{s.l24.sig}} |
| 嫦娥六号（检验，从不参与拟合） | {{s.ce6.old}} | {{s.ce6.m}} | {{s.ce6.sig}} |

阿波罗12号、14号和15号的数值依赖很少的月壤或单一实验室。

**地图与{{fitN}}个着陆点的对比（{{model}}，按发布版本）。**

| 着陆点 | 实测³He（ppb） | 地图中心值（ppb） | 地图范围（ppb） | 地图TiO₂（wt%） | 是否在范围内？ |
|---|---|---|---|---|---|
| 阿波罗11号 | {{s.a11.m}} | {{s.a11.c}} | {{s.a11.lo}}至{{s.a11.hi}} | {{s.a11.ti}} | 是 |
| 阿波罗12号 | {{s.a12.m}} | {{s.a12.c}} | {{s.a12.lo}}至{{s.a12.hi}} | {{s.a12.ti}} | 是 |
| 阿波罗14号 | {{s.a14.m}} | {{s.a14.c}} | {{s.a14.lo}}至{{s.a14.hi}} | {{s.a14.ti}} | 是 |
| 阿波罗15号 | {{s.a15.m}} | {{s.a15.c}} | {{s.a15.lo}}至{{s.a15.hi}} | {{s.a15.ti}} | 是 |
| 阿波罗16号 | {{s.a16.m}} | {{s.a16.c}} | {{s.a16.lo}}至{{s.a16.hi}} | {{s.a16.ti}} | 是 |
| 阿波罗17号 | {{s.a17.m}} | {{s.a17.c}} | {{s.a17.lo}}至{{s.a17.hi}} | {{s.a17.ti}} | 是 |
| 月球16号 | {{s.l16.m}} | {{s.l16.c}} | {{s.l16.lo}}至{{s.l16.hi}} | {{s.l16.ti}} | 是 |
| 月球20号 | {{s.l20.m}} | {{s.l20.c}} | {{s.l20.lo}}至{{s.l20.hi}} | {{s.l20.ti}} | 是 |
| 月球24号 | {{s.l24.m}} | {{s.l24.c}} | {{s.l24.lo}}至{{s.l24.hi}} | {{s.l24.ti}} | 是 |

阿波罗着陆点参与了拟合，所以这不是公平的检验。公平的检验是下面的留一着陆点检验。

**{{prevModel}}，按新数值评分。** 地图数值沿用{{prevModel}}发布时的原值，因此变化的只有实测值。{{prevModel}}是按旧数值拟合的，而旧数值在月海着陆点偏高；以全样月壤平均值衡量，它几乎处处偏高。本节中带正负号的误差是地图值减去实测值；记分板用的是实测值减去地图值。

| 着陆点 | {{prevModel}}地图（ppb） | 相对旧数值的误差 | 相对新数值的误差 |
|---|---|---|---|
| 阿波罗11号 | {{p.s.a11.c}} | {{p.eOld.a11}} | {{p.e.a11}} |
| 阿波罗12号 | {{p.s.a12.c}} | {{p.eOld.a12}} | {{p.e.a12}} |
| 阿波罗14号 | {{p.s.a14.c}} | {{p.eOld.a14}} | {{p.e.a14}} |
| 阿波罗15号 | {{p.s.a15.c}} | {{p.eOld.a15}} | {{p.e.a15}} |
| 阿波罗16号 | {{p.s.a16.c}} | {{p.eOld.a16}} | {{p.e.a16}} |
| 阿波罗17号 | {{p.s.a17.c}} | {{p.eOld.a17}} | {{p.e.a17}} |
| 月球16号 | {{p.s.l16.c}} | {{p.eOld.l16}} | {{p.e.l16}} |
| 月球20号 | {{p.s.l20.c}} | {{p.eOld.l20}} | {{p.e.l20}} |
| 月球24号 | {{p.s.l24.c}} | {{p.eOld.l24}} | {{p.e.l24}} |
| 嫦娥六号 | {{p.s.ce6.c}} | {{p.eOld.ce6}} | {{p.e.ce6}} |

**留一着陆点。** {{fitN}}个着陆点中的每一个都由不含它的拟合来预测，所有宽度也一并重新拟合；嫦娥五号和嫦娥六号从不参与拟合。评分是{{fitN}}个着陆点和嫦娥六号在90%水平上的平均区间评分（Gneiting and Raftery 2007：宽度加上任何偏离量的20倍，越低越好），每个范围都按该地点的σ_truth加宽，以免把有噪声的实测值算作偏离。规则和检验在运行之前就已提交。

| 模型，0.25°产品 | 误差，留一着陆点 | 区间评分，10项检验 | 同上，不含嫦娥六号 | 嫦娥六号误差，地图减实测 |
|---|---|---|---|---|
| {{model}} | {{looB}} ppb | {{score}} | {{score9}} | {{ce6.err}} ppb |
| {{prevModel}}，按发布版本 | {{p.loo}} ppb | {{p.score}} | {{p.score9}} | {{p.ce6.err}} ppb |
| {{prevModel}}公式按新数值重新拟合 | {{rf.loo}} ppb | {{rf.score}} | {{rf.score9}} | 在其范围外 |

在400 m正面产品上，区间评分为{{scoreFine}}（不含嫦娥六号为{{score9Fine}}）。

**我们有多大把握。**
- **相对{{prevModel}}的改进是明确的。** 按新数值以同样方式评分，{{model}}在每一项汇总指标上都更好：每次留出一个着陆点时误差更低（{{looB}}对{{p.loo}} ppb），区间评分更好（{{score}}对{{p.score}}），嫦娥六号的误差也小得多（{{ce6.err}}对{{p.ce6.err}} ppb）。
- **相对{{prevModel}}重新拟合版本的改进取决于嫦娥六号。** 仅看{{fitN}}个阿波罗和月球号着陆点，重新拟合版本在0.25°上的评分比{{model}}更好（{{rf.score9}}对{{score9}}）。{{model}}之所以领先（{{score}}对{{rf.score}}，差距为{{margin}}），只是因为重新拟合版本在嫦娥六号的范围没有包含实测值。{{model}}的400 m正面产品，计入嫦娥六号的评分为{{scoreFine}}，不计入为{{score9Fine}}，都优于重新拟合版本在0.25°上的评分（{{rf.score}}和{{rf.score9}}）。
- **钛地图是从这些地点学来的。** 两张Kaguya地图都用返回的阿波罗和月球号月壤训练过，所以就钛而言，这{{fitN}}个着陆点的检验并不独立，上面的评分让模型显得更好。嫦娥六号是唯一干净的检验，而它只是一个点。
- **九个地点无法证明90%范围就是90%范围。** 不计测量不确定性时，范围在0.25°上包含{{cov.nsN}}个地点中的{{cov.ns}}个，在400 m细节上包含{{cov.fineNsN}}个中的{{cov.fineNs}}个。九个全中，与实际成立频率在约66%至100%之间的任何范围都相符。着陆点之间的离散τ只依赖{{fitSites}}个着陆点。
- **嫦娥六号的范围有两个版本。** 地图在那里发布的范围是{{s.ce6.lo}}至{{s.ce6.hi}} ppb。评分时我们按测量自身的不确定性（{{ce6.sig}} ppb）加宽，得到{{ce6.sLo}}至{{ce6.sHi}} ppb。较宽的区间只用于评分。
- **不含阿波罗17号橙色玻璃。** 去掉火山橙色玻璃月壤74220后重新拟合，得到同样的选择和同样的结果：区间评分{{shorty.score}}，中心总量{{t.shorty}}吨（各种关系下为{{t.shorty}}至{{t.shortyHi}}吨）。

**通俗地说，这意味着什么。**
- 排除在拟合之外时，这{{fitN}}个着陆点的偏差约为{{looB1}} ppb。唯一可以评分的新地点嫦娥六号偏差为{{e.ce6}} ppb。
- {{fitN}}个着陆点全部位于月球正面的低纬度至中纬度地区，且大多在月海上。月球背面和极区没有任何标定依据。
- 地图是把一个着陆点各测站上的平均值，与每个测站取来的几克样品相比较。
- 全样月壤数值掩盖了强烈的粒径效应。大部分氦存在于粒径小于100 µm的颗粒中。在一份阿波罗17号月壤中，³He从最细粒级的8.8 ppb降到粗颗粒中的1.0 ppb [S24]。
- 一位阿波罗计划的地质学家认为，样品在采集和储存过程中损失了氦，因此实验室数值偏低，也许偏低多达40% [S1]。没有人测量过这种损失。如果确有其事，标定以及地图上的每个数值也都偏低。

**未纳入拟合。** 嫦娥五号（风暴洋，2020）和嫦娥六号（月球背面，2024）的月壤未纳入拟合，而是作为独立检验（第12节）[S32, S46, S49]。嫦娥五号也不评分，因为Zhang et al. (2023) 用它训练了他们的钛地图。把两者中任何一个纳入拟合，都将形成一个新的模型版本。

### 6. 分辨率

- 分析网格：0.25°（赤道处约7.6 km）。
- 正面细节：约400 m，采用同一公式（第3节）。
- 实际细节比像素更粗：一个基于{{fitSites}}个着陆点测站平均值拟合的模型无法分辨局部变化。请在熔岩平原的尺度上解读地图，而不是在单个撞击坑的尺度上。

### 7. 不确定性

- 给出的范围是每个网格单元中的中心值加减1.645倍s，其中s综合了着陆点平均值的离散、拟合直线的不确定性、钛的不确定性以及与备选关系的差距，下限值为{{floor}} ppb（第2节第4步）。
- **范围代表的概率。** 它按90%范围构建。每次把一个着陆点排除在拟合之外，{{cov.calN}}个中有{{cov.cal}}个落在范围内，嫦娥六号也是如此。九个地点加一个新地点太少，无法判断它是否在90%的情况下成立。
- 范围不包括样品可能的氦损失（实验室数值偏低，也许偏低多达40%），也不包括钛地图因训练而被掩盖的误差。作为粗略判断（而非计算得出的区间），月海数值可能偏差约一半，高地数值则可能达到真实值的两倍以上，或不到真实值的一半。
- 已发表的全月总量，最高的约为最低的四倍，差别主要源于深度和密度的选择：约650,000至660,000吨（Fa and Jin 2007和2010）[S5, S6]，约100万吨（Wittenberg et al. 1986）[S4]，以及约250万吨（Slyuta et al. 2007，其中87%位于较厚的高地月壤中，按4.4至10.1 m月壤厚度和1,900至2,000 kg/m³计算）[S23]。我们的中心值{{t.central}}吨（采用各种关系式时为{{t.rangeLo}}至{{t.rangeHi}}吨；下限{{t.low}}吨，上限{{t.high}}吨）只计算纬度{{maxLat}}°以下的表层3 m，不能与全月、全深度的总量直接比较。

### 8. 局限性

1. **极区情况未知。** 一些作者认为，极寒的极区月壤可能保留两倍或更多的氦（一项理论估算高达约44 ppb，属弱束缚且未给出出处）[S23]；Crawford (2015) 指出这一点“目前尚不清楚”[S1]。我们检索了2015年至2026年的文献，寻找关于寒冷或阴影月壤中氦保留量的实测数值，没有找到可用作界限的数值。我们使用的钛地图也止于{{maxLat}}°。因此在{{maxLat}}°以上，所有氦-3图层都为空。要做极区图层，需要对极区或寒冷月壤中的氦进行测量，可以来自加热月壤的着陆器，也可以来自返回的极区样品。
2. **纬度几乎未经检验。** 全部{{fitN}}个着陆点都位于赤道两侧27°以内。位于南纬41.6°的嫦娥六号落在范围之内。模型假设氦-3的保留能力在{{maxLat}}°以内不随纬度变化。在约42°以外，没有可评分的样品检验过这一点。
3. **最佳地点未经采样。** 中心值最高的地点都没有样品。
4. **以钛代替钛铁矿。** 富钛的玻璃质月壤可能只含很少的氦：阿波罗17号的橙色月壤是火山玻璃，几乎没有游离的钛铁矿颗粒，暴露程度也很低 [S63]；它含8.6 wt% TiO₂，但其最细粒级中只有1.1 ppb [S24]。嫦娥五号的研究发现，氦被困在钛铁矿颗粒玻璃质边缘的气泡中 [S13]。
5. **钛地图用同样的月壤训练。** 它们在着陆点的误差比其他地方小，所以第5节的检验偏于乐观。
6. **没有成熟度项。** 新鲜撞击坑溅射物所含的氦很可能少于地图所示。
7. **浓度不等于储量。** 地图显示的是月壤中可能含有的量，而不是可以回收或出售的量。情景工具（第9节和第10节）是基于假设的情景。
8. **这是静态图景。** 模型不模拟氦随时间的损失。
9. **地图上有浅淡的条纹。** Kaguya钛地图带有南北走向的浅淡条纹，间隔约1.1°，即相邻两条轨道之间的距离。我们的地图保留了它们。在西部的平原上，它们使估算值上下变动最多约0.3 ppb，远小于估算的范围。

### 9. 远景评分

远景评分在明确假设下对地点进行排序，分值为0至100。它不是资源量估算；经过分类的矿产资源需要实地采样。所有权重均可编辑，链接会对权重进行编码，以便复现分享的地图。

**未经验证。** 该评分在模型的假设下对地点排序。还没有任何测量检验过这一排序。0.25°的分析网格单元（约7.6 km）只适合初步勘察。

**门槛。** 只要满足以下任一条件（在相应图层可用时），该地点就不予评分：圆形区域内可作业部分（坡度不大于10°）不足20%（无法获得这一比例时，改用平均坡度大于15°），岩石覆盖超过5%的表面，月壤厚度不足1 m（这一门槛实际上从不触发：模型给出的厚度处处至少为2.5 m）。未估算³He的地方（纬度{{maxLat}}°以上，以及保持为空的空隙单元）也不予评分：其他因子无法代替品位。

**因子。** 每个因子通过一个限幅线性映射变为0至1之间的数值，`s = clamp((x - x0) / (x1 - x0), 0, 1)`。

| 因子 | 输入 | 得0分时 | 得1分时 | 默认权重 | 理由 |
|---|---|---|---|---|---|
| 品位 | {{model}}中心³He（ppb） | 3 ppb | 18 ppb | 35 | 产量随品位同步增长；18 ppb高于所有实测全样月壤，高于它的数值属于外推 |
| 可开采深度 | min(月壤厚度, 3 m)，来自模型月壤厚度图层（Rajšić et al. 2026） [S39] | 1 m | 3 m | 0 | 各设计均挖到3 m [S22, S34]。模型厚度处处至少为2.5 m，因此该因子在任何地点都在0.75到1之间，无法区分地点：权重为0 |
| 地形 | 可作业得分（圆形区域内坡度不大于10°部分的比例，来自LOLA的237 m像元：30%得0，90%得1）与岩石得分（Diviner岩石覆盖率：不超过0.5%得1，达到2%或更高得0）中的较低者 [S29, S54] | | | 30 | 富集但崎岖的地点不算好的远景区；取较低得分可避免平坦但多岩石的地点得高分。单元平均岩石覆盖率超过2%，说明单元内某处有新鲜溅射物 |
| 附近有实测样品 | ³He输入质量（Kaguya钛数据1，组合数据补充0.5）× 与最近一个有实测³He的地点的距离（100 km以内为1，到1,500 km及以外降至0.3） | | | 10 | 远离任何实测月壤或依赖较粗补充数据的地点要打折扣；该因子不随品位升高 |
| 对地通信 | 与地球直下点的经度差：80°以内得1，80°至100°得0.5，超出得0 | | | 10 | 与地球直接无线电通信可省去中继卫星 |
| 光照 | 平均光照，仅用于纬度60°以上 | 40% | 90% | 5 | 赤道附近各处光照都约为50%，无法区分地点 |

**输入。** 自2026-12-20起，地形因子使用两个由轨道测得的图层：LOLA 237 m像元中坡度不大于10°的比例，以及Diviner岩石覆盖率（约1 m及以上的岩石）[S54]。两者都是0.25°单元（约7.6 km）内的平均值，而474 m的坡度基线看不到巨石和小撞击坑，所以实际地面更崎岖。缺少可作业比例时，地形因子改用平均坡度单元。日照只在纬度60°以上使用（按设计，见表）。

因此在两极以外，均衡权重实际只剩品位35、地形30、附近有实测样品10和对地通信10，重新换算为41%、35%、12%和12%。

**合成。** `Score = 100 × Σ(wᵢ · sᵢ) / Σwᵢ`，只对该地点存在输入图层的因子求和。若某个图层缺失，则略去该因子，重新缩放权重，并在地点报告中说明缺失的因子。

**预设方案。**

| 预设 | 品位 | 深度 | 地形 | 附近有实测样品 | 对地通信 | 光照 |
|---|---|---|---|---|---|---|
| 均衡（默认） | 35 | 0 | 30 | 10 | 10 | 5 |
| 仅看品位 | 100 | 0 | 0 | 0 | 0 | 0 |
| 安全着陆 | 25 | 0 | 50 | 10 | 10 | 0 |
| 赤道采集机 | 40 | 0 | 35 | 0 | 15 | 0 |

该框架参照了用于对阿尔忒弥斯3号着陆区排序的多准则方法（Peña-Asensio et al. 2025）[S37]。我们没有找到将³He品位与工程因素结合起来的已发表方法。

### 10. 开采情景

计算器回答的问题是：“在这些假设下，一台机器在这里能产出多少？”它是一个情景，不是储量，也绝不是预测。

**默认值。**

| 输入 | 默认值 | 来源 |
|---|---|---|
| 品位C | 该地点的{{model}}中心值 | 第2节 |
| 挖掘深度d | 3 m | 威斯康星大学Mark II和Mark III采矿机 [S34, S35] |
| 体密度ρ | 1.66 t/m³ | [S33]；与Mark II的挖掘沟相符（1,258 t/h ÷ (11 m × 3 m × 23 m/h)）[S34] |
| 挖掘速率R | 100 t/h | Interlune挖掘机的设计目标，未经验证 [S40] |
| 每年运行小时数H | 3,942 h（仅白天，太阳热能） | [S22, S35] |
| 筛分细颗粒 | 开启：保留45%的质量和90%的³He | [S22, S34] |
| 加热温度 | 700 °C | [S22, S34] |
| 释放比例 | 取自下方曲线；700 °C时为0.85 | [S22, S43] |
| 捕集与同位素分离 | 0.90 | 假设值，选取该值使整个流程能复现Mark II的产量 |
| 热回收 | 85% | [S22, S34] |
| 比热容 | 0.78 kJ/(kg·K) | 由威斯康星加热器推算（82 MW将157 kg/s的物料加热670 K）[S22] |
| 电力 | 每挖掘1吨0.28 kWh | 由Mark III推算（1,258 t/h耗电350 kW）[S35] |
| 每千克升数 | 7,430 L/kg | 摩尔质量3.016 g/mol，22.414 L/mol |

**释放曲线**（累计释放的³He，各点之间按直线连接）：20 °C时为0，500 °C时为0.50，600 °C时为0.70（插值，非实测），700 °C时为0.85，800 °C时为0.95，900 °C时为0.96。实测点：阿波罗11号月壤10084在500 °C时约释放50%，800 °C时约释放95%（Pepin et al. 1970）[S42]；700 °C时释放80%至90%（Gibson 1971）[S43]。

**公式。**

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

副产物k（每千克³He对应释放的千克数，基于一份加热到700 °C的阿波罗11号月壤，仅供参考）[S22]：氢6,100；氦-4 3,100；水3,300；一氧化碳1,900；二氧化碳1,700；甲烷1,600；氮500。

**一致性。** 使用Mark II的输入（1,258 t/h，3,942 h，10 ppb），计算器给出每年约34 kg、每年约1 km²以及约48 GWh热量，与已发表的每年33 kg接近 [S34, S35]。这是一次标定，而非独立检验：捕集因子正是为了与之吻合而选取的。

**一台100 t/h机器的产量**（仅白天，默认值）：按静海的中位数{{med.tranq}} ppb计，每年约2.0 kg；10 ppb时约2.7 kg，20 ppb时约5.4 kg。作为参照，已公布的最大一笔采购为每年10,000升，约合1.35 kg。

**未包括的内容。** 发射和运输成本、机器磨损与维修、夜间作业、月尘影响，以及将产品运回地球所需的能量和成本。机械释放（以破碎或搅拌代替加热）未纳入模型：它在实验室中对注入氦的模拟月壤有效，但尚未在真实月壤上得到验证 [S22]。

### 11. 可复现性

- 代码（处理流程、标定数据集和脚本）以及每个版本背后的研究笔记已在 https://github.com/no-donut-for-you/lunar-he3 公开。每个发布的网格都在其清单文件中记录模型编号（{{model}}）及其输入数据；本页也给出了用公开输入地图重新计算中心地图所需的公式、系数和各地点数值。
- 在计算{{model}}之前，其规则和必须通过的检验都已写下并提交；结果在之后记录，无论结果如何。早期版本保持不变，仍可下载（第13节）。
- 系数、输入数据或标定表的任何改动都会产生一个新的模型版本，并附有注明日期的说明，解释改动内容和原因。只改动数据文件（例如让某些单元为空）时，产生的是同一模型的新数据版本（现为{{dataset}}）。

### 12. 什么会改变这张地图

**独立检验。** 有两处月壤未纳入拟合，用作检验。它们的³He由已发表的⁴He含量和³He/⁴He比值换算得到。

| 地点 | 实测³He（ppb） | 地图中心值（ppb） | 地图范围（ppb） | 在范围内？ |
|---|---|---|---|---|
| 嫦娥五号（2020，风暴洋），Li et al. 2023 | 3.74（2.53至4.56） | {{s.ce5.c}} | {{s.ce5.lo}}至{{s.ce5.hi}} | 不评分 |
| 嫦娥五号，Zhang et al. 2024 | 11.2（约10.1至12.3） | {{s.ce5.c}} | {{s.ce5.lo}}至{{s.ce5.hi}} | 不评分 |
| 嫦娥六号（2024，月球背面），Zhang et al. 2026 | {{s.ce6.m}}（σ_truth {{ce6.sig}}） | {{s.ce6.c}} | {{s.ce6.lo}}至{{s.ce6.hi}} | 是 |

在嫦娥六号，地图读数为{{s.ce6.c}} ppb，实测为{{s.ce6.m}}，落在给出的范围之内 [S46]；{{prevModel}}在那里的读数为{{p.s.ce6.c}} ppb。在嫦娥五号，两项已发表测量结果相差约三倍：3.7 ppb（Li et al. 2023）和11.2 ppb（Zhang et al. 2024），两者都是用同样方法测量的全样月壤，但取自不同的铲样 [S32, S49]。**本站各处如何计入嫦娥五号。** 一个地点，两个已发表数值。我们只计一次，在第三次测量确定哪个数值成立之前，不判定它在范围内或范围外。它也不是对{{model}}的干净检验，因为Zhang et al. (2023) 用嫦娥五号月壤训练了他们的钛地图。地图的{{s.ce5.c}} ppb介于两个数值之间。

**月球背面的太阳风。** Zhang et al. (2026) 发现，在同一实验室测得的结果中，嫦娥五号月壤的氦含量约为嫦娥六号月壤的2.5倍，钛铁矿约为2.8倍；他们还报告说，钛铁矿对月壤含多少氦起着关键作用 [S46, S49]。背面月壤的氦没有因额外的太阳风而增多，这是我们对这些数字的解读，也是自{{prevModel}}起地图不含背面太阳风项的原因。

**地图表现不佳的一项检验。** 在同一实验室测得的结果中，嫦娥五号月壤的氦约为嫦娥六号月壤的{{ce56.lab}}倍。我们的地图给出的是约{{ce56.map}}倍（{{s.ce5.c}}对{{s.ce6.c}} ppb）。地图上这两份月壤之间的差别，小于实测的差别。

把月壤成熟度（Kaguya OMAT）作为第二条线索加入并没有帮助：在一个早期版本上检验时，作为线性项，它使留一法误差升高。阅读年轻熔岩平原上的高值时，请记住这一点。

**接下来可能改变它的因素。**

- 着陆器上加热月壤并测量其释放气体的仪器：Magna Petra预订搭乘ispace着陆器的NASA MSOLO质谱仪（现为任务4或之后，计划于2029年），以及Interlune由NASA资助的提取载荷，计划于2028年搭乘商业着陆器 [S47, S53]。加热月壤的数据还能检验释放曲线和捕集因子（第10节）。
- 返回样品的实验室氦-3数值：更多嫦娥五号和嫦娥六号月壤，以及今后的采样返回任务。嫦娥七号和嫦娥八号不带回月壤。
- 在阿波罗12号、14号和15号以及月球16号和24号做更多全样分析，那里的实测值只依赖很少的月壤。

无法检验它的：Griffin-1（最早2027年1月）在南极附近着陆，位于纬度{{maxLat}}°以上、地图不给出氦-3估算的区域内。而相机，无论在轨道上还是在月球车上（例如Griffin-1上Interlune的相机），读取的都是钛（也就是模型自身的线索）和月壤成熟度，因此它们的估算无法检验一张依据钛制成的地图 [S47]。

每一项新测量都会与已发布的地图比较，模型的任何改动都会产生一个新版本（第11节）。

### 13. {{model}}有哪些变化

{{model}}（{{modelDate}}）取代{{prevModel}}（{{prevDate}}）。规则在运行之前已写下并提交，它必须通过的检验也是如此：既要与{{prevModel}}比较，也要与按新数值重新拟合的{{prevModel}}比较（第5节）。变化内容及原因如下：

- **检验所依据的实测值。** 采用每个着陆点的全样月壤平均值（T\*v2），取代Slyuta et al. (2007) 汇编的数值；在六个阿波罗着陆点和月球20号，后者并不是全样月壤平均值。月球16号和月球24号保留Slyuta的数值。现在每个地点都有其自身的测量不确定性，{{prevModel}}的误差也按新数值重新计算（第5节）。
- **按着陆点之间拟合的关系。** 氦-3 = {{fx.c0}} + {{fx.c1}} × TiO₂，在{{fitSites}}个阿波罗着陆点的{{fitSoils}}份全样月壤上拟合，使斜率来自着陆点之间的差异。着陆点内部拟合（{{fx.r0}} + {{fx.r1}} × TiO₂）是明确声明的备选关系，并在两者不一致的地方扩大范围。
- **新的钛地图。** 采用两张Kaguya多波段成像仪地图（Yang et al. 2023；Zhang et al. 2023）的平均值，取代LROC WAC与Lunar Prospector的混合。两者都用阿波罗和月球号月壤训练过，所以着陆点检验偏于乐观（第5节）。
- **月海数值降低，背面高地数值升高。** 背面高地的中位数从{{p.med.far}} ppb升至{{med.far}} ppb。在嫦娥六号着陆点，中心值从{{p.s.ce6.c}} ppb降到{{s.ce6.c2}} ppb（实测{{s.ce6.m}}），那里的范围{{s.ce6.lo}}至{{s.ce6.hi}} ppb现在包含了实测值。范围总体上变窄了。
- **总量大致不变。** 中心总量{{t.central}}吨，{{prevModel}}在同一区域为{{p.t.central}}吨，并同时发布各种关系下的范围{{t.rangeLo}}至{{t.rangeHi}}吨。上限总量从{{p.t.high}}吨降到{{t.high}}吨。
- **下限值**现在是在着陆点测得的最低测站平均值（{{floor}} ppb，阿波罗16号11号测站），不再是一项假设。
- **正面精细地图。** 400 m地图同样采用新公式，因此数值也随之改变。
- **未改变的内容。** 没有成熟度项，也没有太阳风项。

**数据版本{{dataset}}（2026年12月22日）：同一模型，更小的地图。** 公式、检验、评分以及取自Kaguya地图的每个数值都没有改变。两组补充单元现在为空：

- **纬度65°至70°的条带。** Kaguya钛地图止于{{maxLat}}°。在这一纬度以外，早期文件使用的是不含Kaguya地图的组合数据。整张地图的最高值就出现在那里，位于贫钛的高地月壤上，而且没有任何返回的月壤可以检验它们。它们在两极附近显示为明亮的斑点。
- **{{maxLat}}°以下的{{cut.cells}}个单元。** 在Kaguya轨道之间的空隙中，补充值现在最多只能比纬度和经度{{cut.window}}°以内读数最高的Kaguya单元高出{{cut.step}} ppb，超过的不再保留。被去掉的单元读数最高达{{cut.top}} ppb，而在这么近的范围内，没有任何Kaguya单元的读数超过{{cut.around}} ppb。在{{cut.filled}}个补充单元中，其余{{cut.kept}}个保留，以质量代码1标明。

去掉的部分含约{{cut.t}}吨，因此中心总量从{{cut.before}}吨变为{{t.central}}吨。400 m正面地图遵循同一规则。从这个版本起，只有新的测量或外部评审给出理由时，模型才会改变。

**版本对比。**

| | {{model}}（{{modelDate}}） | {{prevModel}}（{{prevDate}}） |
|---|---|---|
| 检验所依据的实测值 | 每个着陆点的全样月壤平均值（T\*v2） | Slyuta et al. (2007) |
| 中心关系 | 着陆点之间，{{fx.c0}} + {{fx.c1}} × TiO₂ | 仅依据钛，在9个着陆点数值上拟合 |
| 钛输入 | Kaguya多波段成像仪平均值 | LROC WAC与Lunar Prospector混合 |
| 范围 | 中心值 ± 1.645 s，下限值{{floor}} ppb | 三个版本的离散按固定宽度扩展，下限值{{p.floor}} ppb |
| 纬度{{maxLat}}°以上 | 所有图层为空 | 数值到70°为止，更高纬度为空 |
| 误差，留一着陆点，新数值 | {{looB}} ppb | {{p.loo}} ppb |
| 区间评分，10项检验，新数值 | {{score}} | {{p.score}} |
| 嫦娥六号中心值（实测{{s.ce6.m}}） | {{s.ce6.c2}} ppb，范围{{s.ce6.lo}}至{{s.ce6.hi}} | {{p.s.ce6.c}} ppb，范围{{p.s.ce6.lo}}至{{p.s.ce6.hi}} |
| 静海中位数 | {{med.tranq}} ppb | {{p.med.tranq}} ppb |
| 总量，表层3 m，{{maxLat}}°以下（下限、中心、上限） | {{t.low}}、{{t.central}}、{{t.high}}吨 | {{p.t.low}}、{{p.t.central}}、{{p.t.high}}吨 |
| 文件 | [downloads/lha-1.3.2](/downloads/lha-1.3.2/SHA256SUMS)；较早的数据版本[1.3.1](/downloads/lha-1.3.1/SHA256SUMS)和[1.3](/downloads/lha-1.3/SHA256SUMS)，保持不变 | [downloads/lha-1.2](/downloads/lha-1.2/SHA256SUMS)和[downloads/lha-1.1](/downloads/lha-1.1/SHA256SUMS)，保持不变 |

预测记分板保留登记时的每一个数值。{{model}}的数值于2026年12月22日作为第二组登记，与第一组并列；第一组由一个更早的模型给出。每一组都作为其自身模型的预测来评分，其他版本的数值仅供比较。

## 资料来源

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 to 167. <https://doi.org/10.1177/0309133314567585>（预印本 <https://arxiv.org/abs/1410.6865>）
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. 经S1转引。
- **S4** Wittenberg, L. J., Santarius, J. F. and Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 to 178. <https://doi.org/10.13182/FST86-A24972>
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 to 23. <https://doi.org/10.1016/j.icarus.2007.03.014>
- **S6** Fa, W. and Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 to 4009. <https://doi.org/10.1007/s11434-010-4198-9>
- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 to 388. <https://doi.org/10.1029/1998GL900305>
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth's plasmasheet. *Annales Geophysicae* 25, 2037 to 2044. <https://doi.org/10.5194/angeo-25-2037-2007>
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. and Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 to 325. <https://doi.org/10.1016/j.icarus.2016.08.012>
- **S8** NASA Science (2008). The Moon and the magnetotail（“穿越需要约六天”）。<https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail>
- **S12** NASA JPL, PIA00302, Nearside of Earth's Moon as seen by Clementine（月海约占月表的16%）。<https://www.jpl.nasa.gov/images/pia00302-nearside-of-earths-moon-as-seen-by-the-clementine-spacecraft>
- **S13** Li et al. (2022). Taking advantage of glass: capturing and retaining the helium gas on the Moon. *Materials Futures* 1, 035101. <https://doi.org/10.1088/2752-5724/ac74af>. 嫦娥五号钛铁矿中的氦气泡。媒体报道：中国科学院（2026-07-24），<https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml>
- **S14** Maybell Quantum与Interlune的供应协议。The Quantum Insider, 2025-05-08. <https://thequantuminsider.com/2025/05/08/maybell-quantum-secures-helium-3-supply-from-interlune-for-scalable-cryogenics/>。每台稀释制冷机装有约5至40升（PostQuantum, 2026-05-23），<https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/>
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. AIAA ASCEND 2021, NASA KSC. <https://ntrs.nasa.gov/citations/20210022801>（月壤10084引用Hintenberger et al. 1970，随温度的释放引用Pepin et al. 1970）
- **S23** Slyuta, E. N., Abdrakhimov, A. M. and Galimov, E. M. (2007). The estimation of helium-3 probable reserves in lunar regolith. LPSC XXXVIII, abstract 2175. <https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf>
- **S24** Shukla, S., Tolpekin, V., Kumar, S. and Stein, A. (2020). *Remote Sensing* 12, 3350. <https://doi.org/10.3390/rs12203350>
- **S25** Ding, C. et al. (2023). *IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing* 16, 2764 to 2776. <https://doi.org/10.1109/JSTARS.2023.3253499>
- **S26** Sato, H. et al. (2017). Lunar mare TiO₂ abundances estimated from UV/Vis reflectance. *Icarus* 296, 216 to 238. <https://doi.org/10.1016/j.icarus.2017.06.013>
- **S27** Lemelin, M. et al. (2016). Kaguya Multiband Imager mineral maps (FeO, optical maturity), 4 pixels per degree. LPSC 47, abstract 2994. 由USGS Astrogeology托管：<https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/index.html>。配套论文：Lemelin, M. et al. (2019), *Planetary and Space Science* 165, 230 to 243, <https://doi.org/10.1016/j.pss.2018.10.003>
- **S28** Prettyman, T. H. et al. (2006). Elemental composition of the lunar surface: analysis of gamma ray spectroscopy data from Lunar Prospector. *Journal of Geophysical Research* 111, E12007. <https://doi.org/10.1029/2005JE002656>. 数据：PDS Geosciences Node（USGS GIS转换），<https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html>
- **S29** Smith, D. E. et al. (2010). LOLA gridded data records, LRO-L-LOLA-4-GDR-V1.0. PDS Geosciences Node. <https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/>
- **S30** Speyerer, E. J. et al. (2011). LROC WAC global morphology mosaic. PDS Imaging Node. <https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/BDR/WAC_GLOBAL/>
- **S31** Mazarico, E. et al. (2011). Illumination conditions of the lunar polar regions using LOLA topography. *Icarus* 211, 1066 to 1081. <https://doi.org/10.1016/j.icarus.2010.10.030>. 数据：<https://pgda.gsfc.nasa.gov/products/69>
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). Weak influence of the secondary surface processes on the regolith of Chang'E-5 landing site. *Communications Earth & Environment* 4, 278. <https://doi.org/10.1038/s43247-023-00937-9>. ³He/⁴He为(4.02 ± 0.11) × 10⁻⁴；全样³He为3.74 ppb（2.53至4.56），由三份全样月壤换算，依据其补充数据1，为我们自己的计算。
- **S33** Carrier, W. D., Olhoeft, G. R. and Mendell, W. (1991). Physical properties of the lunar surface. In *Lunar Sourcebook*, Cambridge University Press.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. <https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf>
- **S35** Gajda, M. E. (2006). A lunar volatiles miner. M.S. thesis, UWFDM-1304, University of Wisconsin. <https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/fdm1304.pdf>
- **S37** Peña-Asensio, E., Neira-Acosta, A.-S. and Sánchez-Lozano, J. M. (2025). Evaluating potential landing sites for the Artemis III mission using a multi-criteria decision making approach. *Acta Astronautica* 226, 469 to 478. <https://doi.org/10.1016/j.actaastro.2024.10.049>（预印本 <https://arxiv.org/abs/2406.19863>）
- **S39** Rajšić, A. et al. (2026). New constraints on the spatial and temporal evolution of the lunar surface regolith. *Planetary Science Journal* 7, 166. <https://doi.org/10.3847/PSJ/ae7a6f>. 代码与数据：<https://github.com/mattjsquared/lunar-surface-regolith>
- **S40** Interlune与Vermeer的全尺寸挖掘机原型，设计处理能力为每小时100吨月壤（公司声明，2025）。<https://www.equipmentworld.com/technology/article/15746296/vermeer-helps-build-interlune-lunar-excavator-to-harvest-helium3>
- **S42** Pepin, R. O. et al. (1970). Rare gases in Apollo 11 lunar material. 经S22转引。
- **S43** Gibson, E. K. (1971). 经S34转引。
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). Deeper solar wind penetration on the Moon's farside from noble gas records. *Nature Geoscience* 19, 887 to 892. <https://doi.org/10.1038/s41561-026-02042-w>. 嫦娥六号月壤：³He为4.42 ppb（2.69至5.99），由已发表的⁴He和³He/⁴He换算，为我们自己的计算。嫦娥五号月壤的⁴He约为嫦娥六号的2.5倍，钛铁矿约为2.8倍。
- **S47** Interlune的仪器：Astrolab FLIP月球车上的多光谱相机，随Astrobotic Griffin-1发射（Astrolab，2025-08-05），<https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/> ；由NASA资助、计划于2028年搭乘商业着陆器的载荷（Interlune，2026-05-04），<https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development>. Griffin-1：最早2027年1月（NASA与Voyager，2026年末，据Wikipedia，2026-12-19查阅；Astrobotic最近一次更新为2025-10-24，当时给出2026年7月的窗口），<https://en.wikipedia.org/wiki/Griffin_Mission_One>
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). Presence of non-solar derived krypton and xenon unveiled by Chang'e-5 lunar soils. *Earth and Planetary Science Letters* 637, 118725. <https://doi.org/10.1016/j.epsl.2024.118725>. 九份嫦娥五号铲取月壤子样品：³He为11.2 ppb，由⁴He (19.85 ± 2.1) × 10⁻² cm³ STP/g和³He/⁴He (4.20 ± 0.02) × 10⁻⁴换算，为我们自己的计算。
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 to 7432. <https://doi.org/10.1016/j.gca.2009.09.013>. 太阳风³He/⁴He为(4.64 ± 0.09) × 10⁻⁴。
- **S51** Li, C. et al. (2022). *National Science Review* 9, nwab188. <https://doi.org/10.1093/nsr/nwab188>. 嫦娥五号全样月壤TiO₂约5.0 wt%（XRF，表1）。
- **S52** Li, C. et al. (2024). *National Science Review* 11, nwae328. <https://doi.org/10.1093/nsr/nwae328>. 嫦娥六号铲取月壤TiO₂为2.7 wt%（表2）；当地玄武岩为5.08 wt%。
- **S53** ispace 2026财年第一季度财报电话会议（2026-08-12）：Magna Petra的载荷从任务3（现为2028年）移至任务4或之后（2029年）。<https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/>
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Data: Diviner rock abundance, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, with the local-slope correction of Bandfield et al. (2016).
- **S55** Yang, C. et al. (2023). *Nature Communications* 14, 7554. 基于深度学习的Kaguya多波段成像仪元素地图。<https://doi.org/10.1038/s41467-023-43358-0>. 采用的TiO₂地图：不含嫦娥五号月壤的版本，figshare <https://doi.org/10.6084/m9.figshare.24081438>
- **S56** Zhang, L. et al. (2023). *Icarus* 397, 115505. <https://doi.org/10.1016/j.icarus.2023.115505>. Kaguya多波段成像仪TiO₂地图，用阿波罗、月球号和嫦娥五号月壤标定。数据：<https://doi.org/10.5281/zenodo.7264329>
- **S57** Eugster, O. et al. (1975). Proceedings of the 6th Lunar Science Conference, 1989 to 2007. 月球20号全样月壤，一份子样：³He为2.33 ppb。
- **S58** Helunar逐样品标定数据集（2026）：来自32篇论文、106份样品的685项已发表氦分析，附测站、转录和校正信息，位于 https://github.com/no-donut-for-you/lunar-he3 的data/calibration/。月壤化学数据取自Handbook of Lunar Soils（Morris et al. 1983，JSC 19069），<https://www.lpi.usra.edu/lunar/samples/LunarSoils.pdf>
- **S63** NASA Lunar Sample Compendium (Meyer, 2010)，样品74220，即阿波罗17号的橙色月壤：橙色玻璃66%至84%，黑色玻璃7%至29%，钛铁矿颗粒至多0.3%，暴露指数（Is/FeO）为1，成熟度极低。<https://curator.jsc.nasa.gov/lunar/lsc/74220.pdf>

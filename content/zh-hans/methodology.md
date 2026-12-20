---
id: methodology
title: "地图如何制作"
lang: zh-Hans
status: draft
updated: 2026-12-20
model: "{{model}}"
---

# 地图如何制作

## 简要说明

从来没有人测量过整个月球的氦-3。我们用9个阿波罗和月球号着陆点的实验室数值来标定地图，这些地点全部位于朝向地球的一面。嫦娥五号和嫦娥六号的月壤也已有测量结果，但其数值尚未纳入我们的拟合。在其他所有地方，我们都是估算。

我们的模型{{model}}只依据一条线索来估算氦-3：从轨道上测绘的钛。富含含钛矿物钛铁矿的月壤最能保留氦。上一个版本{{prevModel}}加入了第二条线索，即一个地点接收的太阳风多少，这使月球背面的氦多于正面。样品从未支持这一点，而迄今唯一测量过的月球背面月壤（嫦娥六号）所含的氦随其钛铁矿同步变化，因此那个版本现在只作为备选保留，并包含在范围之内。

误差可能有多大？把这{{fitN}}个着陆点依次排除在拟合之外，地图的偏差约为{{looB1}} ppb。在唯一可以评分的新地点嫦娥六号，偏差为{{e.ce6}} ppb（约为实测值的{{s.ce6.ratio}}倍）。嫦娥五号的两项已发表测量结果不一致（3.7和11.2 ppb），因此在第三次测量给出定论之前，我们不对它评分。

范围的含义：在同一项公平检验中，{{cov.calN}}个着陆点中有{{cov.cal}}个落在各自的范围内（约{{cov.calPct}}%），嫦娥六号落在范围外。请把范围理解为大约四分之三的把握，而不是确定无疑。范围的下限从不低于{{floor}} ppb，这是我们假设的数值。纬度70°以上，地图不显示任何数值。

## 技术说明

### 1. 地图表示的量

| 物理量 | 符号 | 单位 |
|---|---|---|
| 混合的上层月壤中的³He浓度 | C | ppb，按质量计（ng/g） |
| 范围的下限和上限 | C_low, C_high | ppb，按质量计 |
| 质量代码（钛数据来源） | Q | 0, 1（70°以上为空） |
| 备选版本A，含太阳风注量 | C_A | ppb，按质量计 |
| 3 m深度内单位面积的³He | I | g/m²（1 g/m² = 1 t/km²） |
| 一个区域内的赋存量 | M = Σ I · A_cell | 吨 |

### 2. 模型{{model}}

LHA-1最初沿用Fa and Jin (2007) [S5] 和Johnson et al. (1999) [S7] 的结构：³He随TiO₂线性增加，并与一个地点接收的太阳风注量成比例。Fa and Jin的原始系数未公开，因此LHA-1在公开发表的着陆点数值上拟合自己的系数 [S23]，拟合使用地图本身在每个采样点读取的TiO₂，因此下面的统计量描述的就是所发布的地图。自版本1.2起，中心地图采用不含注量项的拟合（B）；注量版本（A）作为明确声明的备选版本保留，并构成范围的一部分（第13节）。

**第1步：钛，T（wt%）。** 将LROC WAC TiO₂ [S26]（平均到每度16像素）与Lunar Prospector伽马射线TiO₂（Prettyman et al. 2006）[S28]混合使用。低于2 wt%时，WAC产品只给出一个占位值（其制作者指出，低于这一检测下限的变化与真实丰度不符），因此在不低于2.5 wt%处只用WAC，在不高于1.5 wt%处只用Lunar Prospector，两者之间按线性比例混合，混合权重经过轻度平滑，以免出现接缝。在纬度68°至70°之间逐渐过渡到Lunar Prospector。下限为0.3 wt%。每个网格单元保留一个质量代码：0 = 以WAC为主，1 = 以Lunar Prospector为主（WAC接近或低于检测下限）。在纬度70°以上，所有氦-3图层（包括质量代码）都为空。

**第2步：归一化太阳风注量，Fn（0至1），仅用于备选版本A。** 设λ为纬度，p为与地球直下点所在经线的经度角距离（0至π，弧度）。按照Shukla et al. (2020, eq. 4) 对Fa and Jin (2007) 的推导 [S5, S24]，一个朔望月内按太阳高度角加权的通量中，未在磁尾内损失的比例为g(p)/2：

```
g(p) = 2 + sin(p - fπ) - sin(p + fπ)    if p <= π(0.5 - f)
g(p) = 1 + sin(p - fπ)                  if π(0.5 - f) < p <= π(0.5 + f)
g(p) = 2                                if p > π(0.5 + f)
Fn   = cos(λ) · (2 - s · (2 - g(p))) / 2
```

- f = 4.5 / 29.53 = 0.152：在每个朔望月中，月球约有4.5天位于地球磁尾内，时间在满月前后（Hapgood 2007）[S44]。已发表的穿越时间约为4至6天（NASA给出约六天 [S8]）；4.5天是Hapgood的数值，Shukla et al. (2020) 检验了0.14至0.27的f值 [S24]。
- s = 0.77：月球位于磁尾内时被磁尾阻挡的通量比例（这是我们自己的推算，并非Hapgood给出的数值）。在磁尾内，月球在大约108小时中仍有约25小时遇到等离子体片（Hapgood 2007给出每月10至40小时）[S44]。
- 被扣除的这几天，正是太阳高悬于月球正面中心上空的时段，因此在按太阳高度角加权的总量中占比很大。结果是月球正面中心Fn = 0.65，背面赤道为1.00。

样品无法约束这种遮挡作用。把A的s从0（无遮挡）到1（完全遮挡）重新拟合，留一法误差在2.68至3.67 ppb之间，以完全无遮挡时最佳；而不含注量项的B表现更好（{{looB}} ppb）。这就是{{model}}采用B作为中心地图的原因。A保留s = 0.77，因为磁尾的物理机制要求存在一定遮挡。嫦娥六号月壤是反对背面额外注量的第二条线索：Zhang et al. (2026) 发现，其氦含量比同一实验室测得的嫦娥五号月壤低约2.5倍，与其钛铁矿含量（约低2.8倍）同步，而与模型赋予背面的额外太阳风不符（第12节）[S46, S49]。

**第3步：浓度（中心值，标定B）。**

```
C = {{fx.B0}} + {{fx.B1}} · T
```

B没有纬度项，也没有注量项。它假设从26°（阿波罗15号，纬度最高的采样点）到70°之间，氦-3的保留能力不随纬度下降。没有任何样品检验过这一点；备选版本A随cos(纬度)下降，在60°至70°之间，B的读数约为A的两倍（第8节）。

**第4步：用于确定范围的两个替代版本。**

| 版本 | 公式 | 依据 |
|---|---|---|
| B，{{model}}（中心） | {{fx.B0}} + {{fx.B1}}·T | 以地图TiO₂在{{fitN}}个着陆点数值上拟合 [S23] |
| A，含注量（{{prevModel}}的中心版本） | ({{fx.A0}} + {{fx.A1}}·T) · Fn / {{fx.fRef}} | 同样的{{fitN}}个着陆点；{{fx.fRef}}是六个阿波罗着陆点的平均Fn。作为单独图层he3_alt_a发布 |
| C，Ding et al. 2023 | 1.379 + 1.072·T | 基于阿波罗12、14、15、16、17号月壤的已发表拟合，R² = 0.81 [S25] |

**第5步：范围。** 在每个网格单元中：

```
w      = {{w}} ppb + 1 ppb × L   (L = TiO₂混合中Lunar Prospector所占比例，0至1)
C_low  = min(A, max({{floor}}, min(A, B, C) - w))
C_high = max(A, B, C) + w
```

{{w}} ppb是{{fitN}}个着陆点上两个留一法均方根误差中较大的一个（A {{looA}} ppb，B {{looB}} ppb，第5节），这样范围不会因为中心版本改变而变窄。额外的1 ppb（只用Lunar Prospector处全额加上）反映了Lunar Prospector钛数据的低分辨率（约60 km）。下限始终包含A。

**下限值{{floor}} ppb是一项假设。** 没有它，大部分高地的下限会降到0 ppb，而从未有任何月壤显示过这样的数值。{{floor}} ppb等于标定数据集中最低的着陆点数值（阿波罗16号，1.4 ppb），乘以我们找到的单次全样分析与其着陆点平均值之比的最低值（嫦娥五号，2.53对3.74 ppb，Li et al. 2023）[S23, S32]。它不是测量值。在{{floorArea}}%的制图面积上，下限就停在这个下限值，而这个下限值占下限总量的{{floorShare}}%（第4节）。若改用两项嫦娥五号研究的平均值，下限值将为{{floorAlt}} ppb，下限总量将从{{t.low}}吨降到{{t.lowFloorAlt}}吨。嫦娥六号是检验地点之一，同时也是我们比较过的比值之一。

**第6步：成熟度。** Fa and Jin (2007) 和Johnson et al. (1999) 都考虑了月壤成熟度。我们无法获得已发表的系数，因此{{model}}不含成熟度项。光学成熟度（OMAT）地图作为单独图层展示，仅供参考。

**第7步：标记。**
- 高于18 ppb的数值标记为外推。我们找到的最高全样月壤值为17.9 ppb（阿波罗11号月壤10084的一次分析）[S22]。数值未作截断。只有少数小片区域超过18 ppb（约占制图面积的{{over.share}}%）。最高值约{{over.max}} ppb，位于{{over.lat}}、{{over.lon}}附近。纬度60°以上高于15 wt%的WAC钛值作为伪影剔除，因为钛地图的制作者提醒不要轻信高纬度异常。
- 在纬度70°以上，所有氦-3图层都为空：网格、GeoTIFF、地图瓦片和下载文件都是如此。那里没有样品，WAC钛地图止于70°，也没有人知道极寒的极区月壤是否会保留更多氦（第8节）。总量只针对纬度70°以下的月球。

### 3. 输入数据

分析网格为0.25°（1440 × 720个单元），简单圆柱投影，基于半径1,737.4 km的IAU月球球体，经度以东为正，从-180°到180°。一个单元在赤道处宽约7.6 km。展示用地图采用同一模型，分辨率为每度16像素（约1.9 km）。

| 输入 | 数据集 | 原始分辨率与覆盖范围 | 致谢 |
|---|---|---|---|
| TiO₂ wt%（不低于2.5 wt%处单独使用，1.5至2.5 wt%之间混合） | LROC WAC TiO₂（Sato et al. 2017）[S26]。<https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/> | 400 m，南纬70°至北纬70°。制作者将高于15 wt%的数值标为不可靠 | NASA/GSFC/Arizona State University |
| TiO₂ wt%（不高于1.5 wt%处单独使用，1.5至2.5 wt%之间混合） | Lunar Prospector伽马射线谱仪TiO₂（Prettyman et al. 2006）[S28]。<https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html> | 2°（约60 km），全球 | NASA/LANL Lunar Prospector GRS team |
| FeO与成熟度（背景图层） | Kaguya多波段成像仪FeO与光学成熟度（Lemelin et al.）[S27]。<https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/> | 0.25°，南纬50°至北纬50° | JAXA/SELENE；由USGS Astrogeology托管 |
| 底图 | LROC WAC全球镶嵌图，每度64像素 [S30] | 约474 m，全球 | NASA/GSFC/Arizona State University |
| 高程、坡度 | LOLA网格化数据记录LDEM_64 [S29] | 约474 m，全球 | NASA/GSFC LOLA Science Team |
| 光照、永久阴影 | LOLA平均光照与永久阴影区地图（Mazarico et al. 2011）[S31]。<https://imbrium.mit.edu/EXTRAS/ILLUMINATION/> | 源数据240 m，平均到约950 m，纬度65°以上 | NASA/GSFC |
| 温度 | Diviner辐射计测得的最高与最低热辐射温度（bolometric）（Williams et al. 2017）[S45] | 0.5°，全球 | NASA/GSFC/UCLA |
| 标定值 | 着陆点³He数值（第5节） | 点 | 见第5节 |

**正面细节产品（he3_fine）。** 第二张氦-3地图采用同一模型（{{model}}，系数相同，未重新拟合），但WAC钛数据保留其原始像素，约400 m（1/76°），而不是平均到0.25°。范围为南纬60°至北纬60°、西经90°至东经90°，涵盖月球企业关注的正面月海。该范围没有月海掩膜，因此其中的高地也一并计算。放大到这里时，图集会显示这张地图。报告和选址筛选的数值仍取自0.25°网格。重新平均到0.25°单元后，99.99%的单元与已发布网格的差值在0.25 ppb以内。它可在数据页面单独下载（he3_fine及其范围图层）；由于文件较大，未放入zip。其局限性如下：

- 不确定性没有变小。范围仍是{{model}}的范围（{{w}} ppb，加上版本A、B、C的离散，以及{{floor}} ppb的下限值），基于{{fitN}}个地点拟合。400 m的像素并不意味着400 m级别的误差。
- 拟合使用的是在0.25°单元上平均的钛。把它用于400 m像素，等于假设氦-3在两种尺度上都以同样方式随钛变化；目前没有任何检验。
- 低于2 wt%的WAC钛是数据制作方设定的1 wt%占位值，因此在WAC主导混合的地方，这类像素显示为1 wt%。
- 模型没有成熟度项，因此含氦较少的新鲜撞击坑不会被调低。在400 m尺度上，这一点比在7.6 km时更重要。
- 高于18 ppb的数值是外推，与主地图相同。单个明亮像素更可能是钛地图的误差，而不是富集的月壤。
- 嫦娥五号和嫦娥六号的检验结果照样适用（在嫦娥六号处，地图读数约为实测值的{{s.ce6.ratio}}倍）。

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
| 静海 | {{med.tranq}} | 阿波罗11号：15.1 [S23] |
| 风暴洋西部 | {{med.proc}} | 嫦娥五号：3.7和11.2，两项研究 [S32, S49] |
| 月球背面高地 | {{med.far}} | 无 |

纬度70°以下月球3 m深度内的总量，由下限、中心和上限图层分别求和：下限约{{t.low}}吨，中心约{{t.central}}吨，上限约{{t.high}}吨。备选版本A给出约{{t.altA}}吨。作为对比，Fa and Jin (2007) 给出的全月总量约为650,000吨 [S5]。70°以上地图没有估算，因此那里不给出总量。

- 中心总量中约{{highland}}%位于低钛网格单元（质量代码1，以高地为主）。那里的数值主要取决于基于{{fitN}}个着陆点的拟合截距。让截距在其留一法范围内变动，总量为{{t.icptLow}}至{{t.icptHigh}}吨。
- 下限总量取决于{{floor}} ppb的下限值（第2节第5步）：下限值占其中的{{floorShare}}%。若不设下限值，下限总量约为{{t.lowNoFloor}}吨；若采用{{floorAlt}} ppb的备选值，约为{{t.lowFloorAlt}}吨。

会改变总量的选择：
- 采用随深度变化的密度（Carrier剖面），3 m深度的月壤柱为每平方米5,440 kg，而不是4,980 kg，约多9% [S33]。
- 整层月壤厚于3 m：月海约4至8 m（4.4至8.1 m），高地约10 m [S23]；或者按2026年一项基于撞击坑的制图，分别约为4 m和6 m [S39]。计入整个深度会提高总量，增幅主要在高地。

这就是已发表的全球总量相差约四倍的原因（第7节）。本图集只报告3 m深度内的总量，并对此明确说明。

### 5. 标定与验证

**数据。** 对每个阿波罗和月球号着陆点，我们采用Slyuta et al. (2007) 汇编的“最具代表性”的全样月壤³He数值 [S23]。Slyuta et al. 将这些数值作为强束缚（注入）³He的数值给出；它们是作者从早期实验室研究中选取的，并非新的测量。钛数据取自地图在各着陆点周围3 × 3个细网格单元（0.0625°，合计约6 km宽）中读取的平均值，本表和第12节中的地图数值是模型在该点的数值。可下载的he3.tif中一个0.25°网格单元覆盖的范围更大，最多可相差约1 ppb（阿波罗11号：其所在单元为{{a11.cell}} ppb，本表为{{s.a11.c}}）。第4节中各区域的中位数（静海 {{med.tranq}} ppb）是第三种、范围更大的数值。

**地图与{{fitN}}个着陆点的对比（{{model}}，按发布版本，基于全部{{fitN}}个地点拟合）。**

| 着陆点 | 实测³He（ppb） | 地图中心值（ppb） | 地图范围（ppb） | 地图TiO₂（wt%） | 是否在范围内？ |
|---|---|---|---|---|---|
| 阿波罗11号 | 15.1 | {{s.a11.c}} | {{s.a11.lo}}至{{s.a11.hi}} | {{s.a11.ti}} | 是，位于最顶端 |
| 阿波罗12号 | 7.1 | {{s.a12.c}} | {{s.a12.lo}}至{{s.a12.hi}} | {{s.a12.ti}} | 是 |
| 阿波罗14号 | 5.7 | {{s.a14.c}} | {{s.a14.lo}}至{{s.a14.hi}} | {{s.a14.ti}} | 是 |
| 阿波罗15号 | 4.4 | {{s.a15.c}} | {{s.a15.lo}}至{{s.a15.hi}} | {{s.a15.ti}} | 是 |
| 阿波罗16号 | 1.4 | {{s.a16.c}} | {{s.a16.lo}}至{{s.a16.hi}} | {{s.a16.ti}} | 是 |
| 阿波罗17号 | 8.0 | {{s.a17.c}} | {{s.a17.lo}}至{{s.a17.hi}} | {{s.a17.ti}} | 是 |
| 月球16号 | 7.9 | {{s.l16.c}} | {{s.l16.lo}}至{{s.l16.hi}} | {{s.l16.ti}} | 是 |
| 月球20号 | 3.1 | {{s.l20.c}} | {{s.l20.lo}}至{{s.l20.hi}} | {{s.l20.ti}} | 是 |
| 月球24号 | 3.4 | {{s.l24.c}} | {{s.l24.lo}}至{{s.l24.hi}} | {{s.l24.ti}} | 是 |

这些地点落在范围内是构造使然：范围正是由这些地点构建的。公平的检验是下面的留一法检验。

阿波罗11号：Slyuta给出的15.1 ppb高于月壤10084的11次全样分析的平均值（11.8 ppb，范围9.2至17.9）[S22]。若以11.8为准，地图会更接近。

**拟合统计量（{{fitN}}个着陆点，地图TiO₂）。**

| 版本 | R² | RMSE | 留一法RMSE |
|---|---|---|---|
| B，{{model}}（中心） | {{r2B}} | {{rmseB}} ppb | {{looB}} ppb |
| A，含注量（备选） | {{r2A}} | {{rmseA}} ppb | {{looA}} ppb |
| C，Ding 2023（未在此拟合） | 0.65 | 2.26 ppb | |

**已发布范围的留一法检验。** 每个着陆点都由其余八个地点的拟合来预测，系数和宽度也一并重新拟合；嫦娥五号和嫦娥六号从不参与拟合。{{cov.calN}}个着陆点中有{{cov.cal}}个落在各自的范围内。在独立地点中，嫦娥六号落在范围外，嫦娥五号不评分（第12节）。约{{cov.calPct}}%的这一覆盖率就是范围的含义：它不是90%区间。

**发布门槛。** 运行前写定的规则在11项检验上计算平均区间评分（Gneiting and Raftery 2007，宽度加上任何偏离量的20倍，越低越好），嫦娥五号取其两个数值的区间（3.7至11.2 ppb）。这是门槛本身的计数方式，此处按计算结果保留：评分为{{score}}，{{prevModel}}为{{p.score}}（嫦娥五号两个数值分开计时为{{score12}}对{{p.score12}}）。只有在评分不变差、且全部{{fitN}}个地点都落在已发布范围内时，{{model}}才会取代{{prevModel}}。

**通俗地说，这意味着什么。**
- 排除在拟合之外时，这{{fitN}}个着陆点的偏差约为{{looB1}} ppb（留一法）。唯一可以评分的新地点嫦娥六号偏差为{{e.ce6}} ppb。范围向外扩展{{w}} ppb，即两个拟合版本中较大的留一法误差。
- 在这{{fitN}}个着陆点，地图的平均偏差约为{{rmseB}} ppb。它在阿波罗11号偏低（实测值落在给出的范围之内，位于最顶端），在月球24号偏高（约为实测值的{{s.l24.ratio}}倍）。
- 在独立检验地点嫦娥六号，地图给出的数值约为实测值的{{s.ce6.ratio}}倍。嫦娥五号不评分：两项已发表测量结果不一致（第12节）。
- 拟合只基于{{fitN}}个点。9个点无法确定一个包含这么多选择的模型。
- 在这些着陆点上，含注量项的模型（A）比只用钛的模型（B）拟合得更差。自{{model}}起，中心地图是B；A仍保留在范围内，并作为单独图层，因为磁尾的物理机制仍表明应当存在一定遮挡。
- 9个着陆点全部位于月球正面的低纬度至中纬度地区，且大多在月海上。月球背面和极区没有任何标定依据。
- 地图是把一个7.6 km网格单元的平均值，与取自某一点的几克样品相比较。
- 全样月壤数值掩盖了强烈的粒径效应。大部分氦存在于粒径小于100 µm的颗粒中。在一份阿波罗17号月壤中，³He从最细粒级的8.8 ppb降到粗颗粒中的1.0 ppb [S24]。
- 样品在采集和储存过程中可能损失了氦，损失也许高达40% [S1]。若是如此，所有数值以及标定都会偏低。

**未纳入拟合。** 嫦娥五号（风暴洋，2020）和嫦娥六号（月球背面，2024）的月壤未纳入拟合，而是作为独立检验（第12节）[S32, S46, S49]。不过它们参与了一项选择：范围的下限值（第2节第5步）来自单次分析的比值，其中最低的一个来自嫦娥五号，而嫦娥六号也是参与比较的比值之一。若把它们纳入拟合，将形成一个新的模型版本。

### 6. 分辨率

- 分析网格：0.25°（赤道处约7.6 km）。
- 展示用地图：每度16像素（约1.9 km），采用同一公式。
- 实际细节比像素更粗：钛数据取自Lunar Prospector处（质量代码1）约为60 km，而且一个在9个着陆点上拟合的模型无法分辨局部变化。请在熔岩平原的尺度上解读地图，而不是在单个撞击坑的尺度上。

### 7. 不确定性

- 给出的范围是每个网格单元中版本A、B、C的离散范围，两侧各扩展{{w}} ppb，钛数据取自Lunar Prospector处最多再加1 ppb，下限值为{{floor}} ppb（第2节第5步）。这是模型间的离散范围，并非正式的置信区间。
- **范围代表的概率。** 每次把一个着陆点排除在拟合之外，{{cov.calN}}个中有{{cov.cal}}个落在范围内（约{{cov.calPct}}%），而唯一可以评分的新地点嫦娥六号落在范围外。因此，请把范围理解为月壤实际数值落在其中的概率大约为四分之三，既不是90%，也不是确定无疑。九个地点加一个新地点太少，无法说得更精确。
- 范围按这{{fitN}}个标定地点的留一法误差向外扩展，因此已发布的范围在样本内覆盖它们是预料之中的，并不构成检验。在嫦娥六号，实测值低于给出的范围。嫦娥五号不评分（第12节）。
- 下限依赖{{floor}} ppb的下限值，这是一项假设（第2节第5步）。
- 范围不包括钛地图的误差、B的纬度假设（第2节第3步）以及样品处理中可能的损失（0%至+40%）。作为粗略判断（而非计算得出的区间），月海数值可能偏差约一半，高地数值可能偏差两倍或更多。
- 已发表的全球总量相差约四倍，主要源于深度和密度的选择：约650,000至660,000吨（Fa and Jin 2007和2010）[S5, S6]，约100万吨（Wittenberg et al. 1986）[S4]，以及约250万吨（Slyuta et al. 2007，其中87%位于较厚的高地月壤中，按4.4至10.1 m月壤厚度和1,900至2,000 kg/m³计算）[S23]。我们的中心值{{t.central}}吨（下限{{t.low}}吨，上限{{t.high}}吨）只计算纬度70°以下的表层3 m，不能与全月、全深度的总量直接比较。

### 8. 局限性

1. **极区情况未知。** 一些作者认为，极寒的极区月壤可能保留两倍或更多的氦（一项理论估算高达约44 ppb，属弱束缚且未给出出处）[S23]；Crawford (2015) 指出这一点“目前尚不清楚”[S1]。我们检索了2015年至2026年的文献，寻找关于寒冷或阴影月壤中氦保留量的实测数值，没有找到可用作界限的数值。因此在70°以上，所有氦-3图层都为空。要做极区图层，需要对极区或寒冷月壤中的氦进行测量，可以来自加热月壤的着陆器，也可以来自返回的极区样品。
2. **纬度未经检验。** 全部{{fitN}}个标定地点都位于赤道两侧27°以内。版本B假设氦-3的保留能力在70°以内不随纬度变化；版本A假设它随太阳风入射角下降。在60°至70°之间，两者相差约两倍，且都在范围之内。
3. **最佳地点未经采样。** 中心值最高的地点都没有样品。
4. **以钛代替钛铁矿。** 富钛的玻璃质月壤保留氦的能力很差：阿波罗17号橙色玻璃含8.6 wt% TiO₂，但其最细粒级中只有1.1 ppb [S24]。嫦娥五号的研究发现，氦被困在钛铁矿颗粒玻璃质边缘的气泡中 [S13]。
5. **高地钛数据分辨率低。** 低于2 wt%时，钛数据取自分辨率约60 km的Lunar Prospector，因此高地数值是平滑的平均值。
6. **没有成熟度项。** 新鲜撞击坑溅射物所含的氦很可能少于地图所示。
7. **浓度不等于储量。** 地图显示的是月壤中可能含有的量，而不是可以回收或出售的量。情景工具（第9节和第10节）是基于假设的情景。
8. **这是静态图景。** 模型不模拟氦随时间的损失。

### 9. 远景评分

远景评分在明确假设下对地点进行排序，分值为0至100。它不是资源量估算；经过分类的矿产资源需要实地采样。所有权重均可编辑，链接会对权重进行编码，以便复现分享的地图。

**未经验证。** 该评分在模型的假设下对地点排序。还没有任何测量检验过这一排序，而在嫦娥六号，地图读数约为实测³He的{{s.ce6.ratio}}倍（第12节）。0.25°的分析网格单元（约7.6 km）只适合初步勘察。

**门槛。** 只要满足以下任一条件（在相应图层可用时），该地点就不予评分：圆形区域内可作业部分（坡度不大于10°）不足20%（无法获得这一比例时，改用平均坡度大于15°），岩石覆盖超过5%的表面，月壤厚度不足1 m（这一门槛实际上从不触发：模型给出的厚度处处至少为2.5 m）。未估算³He的地方（纬度70°以上）也不予评分：其他因子无法代替品位。

**因子。** 每个因子通过一个限幅线性映射变为0至1之间的数值，`s = clamp((x - x0) / (x1 - x0), 0, 1)`。

| 因子 | 输入 | 得0分时 | 得1分时 | 默认权重 | 理由 |
|---|---|---|---|---|---|
| 品位 | {{model}}中心³He（ppb） | 3 ppb | 18 ppb | 35 | 产量随品位同步增长；18 ppb是实测全样月壤的最高值，高于它的数值属于外推 |
| 可开采深度 | min(月壤厚度, 3 m)，来自模型月壤厚度图层（Rajšić et al. 2026） [S39] | 1 m | 3 m | 0 | 各设计均挖到3 m [S22, S34]。模型厚度处处至少为2.5 m，因此该因子在任何地点都在0.75到1之间，无法区分地点：权重为0 |
| 地形 | 可作业得分（圆形区域内坡度不大于10°部分的比例，来自LOLA的237 m像元：30%得0，90%得1）与岩石得分（Diviner岩石覆盖率：不超过0.5%得1，达到2%或更高得0）中的较低者 [S29, S54] | | | 30 | 富集但崎岖的地点不算好的远景区；取较低得分可避免平坦但多岩石的地点得高分。单元平均岩石覆盖率超过2%，说明单元内某处有新鲜溅射物 |
| 附近有实测样品 | ³He输入质量（相机钛数据1，Lunar Prospector 0.5）× 与最近一个有实测³He的地点的距离（100 km以内为1，到1,500 km及以外降至0.3） | | | 10 | 远离任何实测月壤或依赖粗分辨率钛数据的地点要打折扣；该因子不随品位升高 |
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
| 品位C | 该地点的LHA-1中心值 | 第2节 |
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

**一台100 t/h机器的产量**（仅白天，默认值）：10 ppb时每年约2.7 kg，20 ppb时每年约5.4 kg。作为参照，已公布的最大一笔采购为每年10,000升，约合1.35 kg。

**未包括的内容。** 发射和运输成本、机器磨损与维修、夜间作业、月尘影响，以及将产品运回地球所需的能量和成本。机械释放（以破碎或搅拌代替加热）未纳入模型：它在实验室中对注入氦的模拟月壤有效，但尚未在真实月壤上得到验证 [S22]。

### 11. 可复现性

- 模型代码（处理流程和标定脚本）尚未公开，将与决策记录一同发布，每个版本都会获得DOI。在此之前，每个发布的网格都在其清单文件中记录模型编号（{{model}}）及其输入数据；本页也给出了用公开输入地图重新计算中心地图所需的公式、系数和各地点数值。
- 在计算{{model}}之前，其规则和必须通过的检验都已写下并注明日期；结果在之后记录，无论结果如何。早期版本保持不变，仍可下载（第13节）。
- 系数、输入数据或标定表的任何改动都会产生一个新的模型版本，并附有注明日期的说明，解释改动内容和原因。

### 12. 什么会改变这张地图

**独立检验。** 有两处月壤未纳入拟合，用作检验。它们的³He由已发表的⁴He含量和³He/⁴He比值换算得到。

| 地点 | 实测³He（ppb） | 地图中心值（ppb） | 地图范围（ppb） | 在范围内？ |
|---|---|---|---|---|
| 嫦娥五号（2020，风暴洋），Li et al. 2023 | 3.74（2.53至4.56） | {{s.ce5.c}} | {{s.ce5.lo}}至{{s.ce5.hi}} | 不评分 |
| 嫦娥五号，Zhang et al. 2024 | 11.2（约10.1至12.3） | {{s.ce5.c}} | {{s.ce5.lo}}至{{s.ce5.hi}} | 不评分 |
| 嫦娥六号（2024，月球背面），Zhang et al. 2026 | 4.42（2.69至5.99） | {{s.ce6.c}} | {{s.ce6.lo}}至{{s.ce6.hi}} | 否 |

在嫦娥六号，地图给出的数值约为实测值的{{s.ce6.ratio}}倍，超出了给出的范围 [S46]。在嫦娥五号，两项已发表测量结果相差约三倍：3.7 ppb（Li et al. 2023）和11.2 ppb（Zhang et al. 2024），两者都是用同样方法测量的全样月壤，但取自不同的铲样 [S32, S49]。**本站各处如何计入嫦娥五号。** 一个地点，两个已发表数值。我们只计一次，在第三次测量确定哪个数值成立之前，不判定它在范围内或范围外。地图的{{s.ce5.c}} ppb介于两者之间。唯一的例外是{{model}}的发布门槛，它事先按区间计入嫦娥五号（第5节）；其评分按计算结果报告。

**偏差中有多少来自钛。** 我们在每个地点用返回月壤实测的TiO₂代替轨道数值，按同样的注量和范围规则重新计算地图 [S51, S52]。在嫦娥五号（地图{{s.ce5.ti}} wt%，月壤5.0 wt%），地图将读到{{s.ce5.cf}} ppb：相对于Li et al. 2023，钛可以解释约{{s.ce5.cfShare}}%的偏差，其余部分可能源于年轻、发育程度较低的月壤保留氦的能力较弱。在嫦娥六号（地图{{s.ce6.ti}} wt%，月壤2.7 wt%，被来自月海以外的溅射物稀释），地图将读到{{s.ce6.cf}} ppb，接近实测的4.42：钛可以解释约{{s.ce6.cfShare}}%的偏差。总体上误差中有多少来自钛，目前尚无定论：这取决于阿波罗17号采用哪一个月壤钛值，那里仅月海月壤就读到8.4 wt%。

**月球背面的太阳风。** Zhang et al. (2026) 发现，嫦娥六号的氦含量比同一实验室测得的嫦娥五号月壤低约2.5倍，钛铁矿约低2.8倍，并得出结论：氦的多少取决于钛铁矿。我们的注量项给嫦娥六号地点的太阳风约为嫦娥五号的1.3倍，这使预测的比值偏离了实测比值。仅凭一对地点无法定论，但这是反对版本A中背面额外注量（并支持不含注量项的版本B）的证据 [S46, S49]。再加上B的留一法误差更小，这就是{{model}}采用B作为中心地图的原因。回退的规则已事先确定：如果三份或更多从未参与拟合的新月壤使A的误差比B至少低0.5 ppb，A将重新成为中心版本。

把月壤成熟度（Kaguya OMAT）作为第二条线索加入并没有帮助：在{{prevModel}}中对版本A检验时，作为线性项，它使留一法误差从3.34 ppb升至4.30 ppb。阅读年轻熔岩平原上的高值时，请记住这一点。

**接下来可能改变它的因素。**

- 着陆器上加热月壤并测量其释放气体的仪器：Magna Petra预订搭乘ispace着陆器的NASA MSOLO质谱仪（现为任务4或之后，计划于2029年），以及Interlune由NASA资助的提取载荷，计划于2028年搭乘商业着陆器 [S47, S53]。加热月壤的数据还能检验释放曲线和捕集因子（第10节）。
- 返回样品的实验室氦-3数值：更多嫦娥五号和嫦娥六号月壤，以及今后的采样返回任务。嫦娥七号和嫦娥八号不带回月壤。

无法检验它的：Griffin-1（最早2027年1月）在南极附近着陆，位于纬度70°以上、地图不给出氦-3估算的区域内。而相机，无论在轨道上还是在月球车上（例如Griffin-1上Interlune的相机），读取的都是钛和月壤成熟度，也就是模型自身的线索，因此它们的估算无法检验一张由同样线索制成的地图 [S47]。

每一项新测量都会与已发布的地图比较，模型的任何改动都会产生一个新版本（第11节）。

### 13. {{model}}有哪些变化

{{model}}（{{modelDate}}）取代{{prevModel}}（{{prevDate}}）。规则在运行之前已写下并注明日期，它必须通过的检验也是如此（第5节）。变化内容及原因如下：

- **中心版本B，仅依据钛。** B的留一法误差更小（{{looB}}对{{looA}} ppb），而且嫦娥六号月壤所含的氦随其钛铁矿同步变化，与A赋予背面的额外太阳风不符（第12节）。A作为备选图层（he3_alt_a）保留，并包含在范围之内。
- **宽度规则。** 范围按A和B两者中较大的留一法误差（{{w}} ppb）向外扩展，而不是按中心版本的误差，因此改用B并没有使范围变窄。
- **下限值。** 下限停在{{floor}} ppb而不是0，这是一项假设，见第2节第5步。备选值{{floorAlt}} ppb给出的下限总量为{{t.lowFloorAlt}}吨，而不是{{t.low}}吨。
- **70°以上没有数值。** 现在所有氦-3图层在纬度70°以上都为空，不仅地图瓦片如此，网格和下载文件也是如此；总量只针对纬度70°以下的月球。我们没有找到能够支持极区估算的测量。
- **正面精细地图。** 400 m的正面地图按同一规则重新计算。
- **未改变的内容。** 输入数据、{{fitN}}个标定地点以及拟合系数，都与{{prevModel}}相同。

**版本对比。**

| | {{model}}（{{modelDate}}） | {{prevModel}}（{{prevDate}}） |
|---|---|---|
| 中心版本 | B，仅依据钛 | A，钛和太阳风 |
| 范围宽度 | {{w}} ppb，最多再加1 ppb | {{p.w}} ppb，最多再加1 ppb |
| 下限 | 下限值{{floor}} ppb | 0 ppb |
| 纬度70°以上 | 所有图层为空 | 地图上隐藏，文件中有数值 |
| 中心版本的留一法误差 | {{looB}} ppb | {{looA}} ppb |
| 范围检验，留一法 | {{cov.calN}}个地点中{{cov.cal}}个；嫦娥六号在范围外；门槛评分{{score}} | {{p.cov.calN}}个地点中{{p.cov.cal}}个；嫦娥六号在范围外；门槛评分{{p.score}} |
| 嫦娥五号 / 嫦娥六号中心值 | {{s.ce5.c}} / {{s.ce6.c}} ppb | {{p.s.ce5.c}} / {{p.s.ce6.c}} ppb |
| 静海中位数 | {{med.tranq}} ppb | {{p.med.tranq}} ppb |
| 总量，表层3 m，70°以下（下限、中心、上限） | {{t.low}}、{{t.central}}、{{t.high}}吨 | {{p.t70.low}}、{{p.t70.central}}、{{p.t70.high}}吨 |
| 总量，表层3 m，全月 | 70°以上不作估算 | {{p.t.low}}、{{p.t.central}}、{{p.t.high}}吨 |
| 文件 | [downloads/lha-1.2](/downloads/lha-1.2/) | [downloads/lha-1.1](/downloads/lha-1.1/)，保持不变 |

预测记分板保持冻结，沿用登记时的{{prevModel}}数值；当前地图仅列在旁边供比较。

## 资料来源

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 to 167. <https://doi.org/10.1177/0309133314567585>（预印本 <https://arxiv.org/abs/1410.6865>）
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. 经S1转引。
- **S4** Wittenberg, L. J., Santarius, J. F. and Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 to 178. <https://doi.org/10.13182/FST86-A24972>
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 to 23. <https://doi.org/10.1016/j.icarus.2007.03.014>
- **S6** Fa, W. and Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 to 4009. <https://doi.org/10.1007/s11434-010-4198-9>
- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 to 388. <https://doi.org/10.1029/1998GL900305>
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth's plasmasheet. *Annales Geophysicae* 25, 2037 to 2044. <https://doi.org/10.5194/angeo-25-2037-2007>
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. and Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 to 325. <https://doi.org/10.1016/j.icarus.2016.08.012>
- **S8** NASA Science (2008). The Moon and the magnetotail（“穿越需要约六天”；模型采用Hapgood的4.5天，见第2步）。<https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail>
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
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). Deeper solar wind penetration on the Moon's farside from noble gas records. *Nature Geoscience* 19, 887 to 892. <https://doi.org/10.1038/s41561-026-02042-w>. 嫦娥六号月壤：³He为4.42 ppb（2.69至5.99），由已发表的⁴He和³He/⁴He换算，为我们自己的计算。嫦娥六号的⁴He比嫦娥五号低约2.5倍，钛铁矿约低2.8倍。
- **S47** Interlune的仪器：Astrolab FLIP月球车上的多光谱相机，随Astrobotic Griffin-1发射（Astrolab，2025-08-05），<https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/> ；由NASA资助、计划于2028年搭乘商业着陆器的载荷（Interlune，2026-05-04），<https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development>. Griffin-1：最早2027年1月（NASA与Voyager，2026年末，据Wikipedia，2026-12-19查阅；Astrobotic最近一次更新为2025-10-24，当时给出2026年7月的窗口），<https://en.wikipedia.org/wiki/Griffin_Mission_One>
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). Presence of non-solar derived krypton and xenon unveiled by Chang'e-5 lunar soils. *Earth and Planetary Science Letters* 637, 118725. <https://doi.org/10.1016/j.epsl.2024.118725>. 九份嫦娥五号铲取月壤子样品：³He为11.2 ppb，由⁴He (19.85 ± 2.1) × 10⁻² cm³ STP/g和³He/⁴He (4.20 ± 0.02) × 10⁻⁴换算，为我们自己的计算。
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 to 7432. <https://doi.org/10.1016/j.gca.2009.09.013>. 太阳风³He/⁴He为(4.64 ± 0.09) × 10⁻⁴。
- **S51** Li, C. et al. (2022). *National Science Review* 9, nwab188. <https://doi.org/10.1093/nsr/nwab188>. 嫦娥五号全样月壤TiO₂约5.0 wt%（XRF，表1）。
- **S52** Li, C. et al. (2024). *National Science Review* 11, nwae328. <https://doi.org/10.1093/nsr/nwae328>. 嫦娥六号铲取月壤TiO₂为2.7 wt%（表2）；当地玄武岩为5.08 wt%。
- **S53** ispace 2026财年第一季度财报电话会议（2026-08-12）：Magna Petra的载荷从任务3（现为2028年）移至任务4或之后（2029年）。<https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/>
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Data: Diviner rock abundance, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, with the local-slope correction of Bandfield et al. (2016).

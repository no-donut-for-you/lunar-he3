---
id: story
title: "月のヘリウム3：9つのステップでたどる物語"
lang: ja
status: draft
updated: 2026-12-20
# view.layer: he3 | tio2 | basemap | illumination. view.zoom: 1 (whole globe) to 2.4 (closest).
# lat/lon are camera targets in degrees, east positive.
chapters:
  - id: sun-to-soil
    title: "太陽から月の土へ"
    claim: "太陽は数十億年かけて、月の砂にヘリウムを届けてきました。"
    lead: "太陽風はむき出しの月面にぶつかり、砂の中に閉じ込められます。そのヘリウム原子の約2,400個に1個が、希少な軽いヘリウム3です。"
    keyLabel: "太陽風のヘリウム4原子1個あたりのヘリウム3"
    view: { layer: basemap, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "約2,400個に1個"
      label: "太陽風の中で、ヘリウム4原子に対するヘリウム3原子の割合（公表値は2,200個に1個から2,700個に1個）"
      sources: [S3, S50, S1]
    key:
      short: "2,400個に1個"
      kind: measured
      format: "{n}個に1個"
      rangeCaption: "探査機が測定した公表値"
      range: { low: 2200, central: 2400, high: 2700, min: 2000, max: 2800 }
    body: >
      太陽は、太陽風と呼ばれる粒子の薄い流れを宇宙へ吹き出しています。
      地球では大気と磁場がそれを地面から遠ざけています。月にはそのどちらもないため、
      粒子は月面に直接ぶつかり、数十億年をかけて少しずつ砂の中に閉じ込められてきました。
      その大部分は水素です。数パーセントがヘリウムで、そのヘリウムのごく一部が、
      希少な軽いヘリウムであるヘリウム3です。

  - id: why-titanium
    title: "なぜチタンが重要なのか"
    claim: "ヘリウムを最もよく保つのは、ある黒い鉱物です。"
    lead: "チタンを多く含むイルメナイトは、ほかの一般的な月の鉱物より10倍から100倍多くヘリウムを保ちます。衛星は軌道からチタンを測れるので、誰も着陸していない場所でもヘリウム3を推定できます。"
    keyLabel: "ほかの鉱物と比べたイルメナイト"
    view: { layer: tio2, lat: 8.5, lon: 31.4, zoom: 2 }
    figure:
      value: "10倍から100倍"
      label: "イルメナイトという鉱物が、月によくある他の鉱物と比べてヘリウムをどれだけよく保持するか"
      sources: [S25, S2]
    key:
      short: "10倍から100倍"
      kind: measured
    map: { site: tranquillitatis, layer: tio2 }
    body: >
      月の砂は、どれも同じようにヘリウムを保持するわけではありません。
      イルメナイト（チタン鉄鉱）という暗い色のチタンに富む鉱物は、他の鉱物よりはるかによくヘリウムを保持します。
      そのため、チタンの多い溶岩からできた土ほど、ヘリウム3を多く含む傾向があります。
      人工衛星は軌道上からチタンを地図にできるので、誰も訪れていない場所のヘリウム3も推定できます。
      それでも、ヘリウム3はとても希少です。平均的な土壌試料で約4 ppb（10億分の4）しかありません。

  - id: old-soil
    title: "古い土ほど多く含む"
    claim: "太陽風に長くさらされた土ほど、多くを含みます。"
    lead: "古い土は、若いクレーターの新しい岩よりも長くヘリウムを集めてきました。小さな衝突が、それを表面から数メートルまで混ぜ込みます。"
    keyLabel: "ガスの量がほぼ同じ深さ（アポロの掘削コア）"
    view: { layer: basemap, lat: 9.6, lon: -20.1, zoom: 2.2 }
    figure:
      value: "2 mから3 m"
      label: "アポロのドリルコアで、太陽風起源のガスがほぼ同じ量見られる深さ"
      sources: [S1, S2]
    key:
      short: "2 mから3 m"
      kind: measured
    map: { at: "9.6,-20.1", layer: basemap, label: "コペルニクス・クレーター" }
    body: >
      土が太陽風にさらされてきた時間が長いほど、集めたヘリウムは多くなります。
      科学者はこれを成熟度と呼びます。ここに見えるコペルニクスのような若いクレーターは、
      新しい岩石をまき散らします。それらは長くさらされていないため明るく見えます。
      小さな隕石が表層をかき混ぜ続けるので、ヘリウムは最初の数メートルにわたって混ざり込みます。

  - id: best-spots
    title: "最も有望な場所はどこか"
    claim: "最も豊かな平原では、約{{med.proc0}}から{{med.tranq0}} ppb（質量で10億分の1）です。"
    lead: "表側では、チタンに富む暗い平原、静かの海と嵐の大洋が目立ちます。これは私たちの推定値で、各地点の幅はもっと広くなります。"
    keyLabel: "最も豊かな平原での中央値"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "約{{med.proc0}}から{{med.tranq0}} ppb"
      label: "チタンの最も多い平原（嵐の大洋西部、静かの海）における中心推定値の中央値。各地点の幅はこれより広くなります。嵐の大洋西部で唯一測定された土（嫦娥5号）は、ある研究では3.7 ppb、別の研究では11.2 ppbでした"
      sources: [M1, S1, S5, S23, S32, S49, S46]
    key:
      short: "{{med.proc0}}から{{med.tranq0}} ppb"
      note: "最も豊かな平原での推定値の中央です。各地点の幅はもっと広くなります。"
      kind: modelled
      ref: "site:Apollo 11"
      format: "{n} ppb"
      rangeCaption: "アポロ11号の着陸地点：当サイトの範囲と、そこで測定された土"
      measured: "アポロ11号の土"
    map: { site: procellarum }
    body: >
      チタンをたどると、月の表側で2つの暗い平原が際立ちます。
      アポロ11号が着陸した静かの海と、広大な嵐の大洋です。
      私たちの地図は、日本の探査機かぐやが見たチタンを使い、チタンだけからヘリウム3を読み取ります。
      {{model}}からは、各着陸地点で測られた土の平均値と比べて検証しています。アポロのほとんどの地点では、この平均値は以前に使っていた値より低くなります。
      そのため、平原の値は以前の版より低く出ます。これまでに測定された唯一の裏側の土（嫦娥6号）は、
      イルメナイトという鉱物の量に見合ったヘリウムを含んでおり、地図はその値を幅の中で読み取ります。
      裏側にはチタンの多い平原が少なく、その高地は約{{med.far}} ppbにとどまります。
      限界が1つ残っています。地図の検証に使った土はすべて赤道から27°以内のものなので、それより北や南では何も検証されていません。

  - id: how-much
    title: "どれくらいあるのか"
    claim: "約{{t.central}}トン。ただし、ごく薄く広がっています。"
    lead: "これは、月の表面から深さ3メートルまでにあるヘリウム3の、私たちの中心推定値です。最も豊かな場所でも、1平方キロメートルを3メートル掘って得られるのは約{{kg.tranq}}から100キログラムだけです。"
    keyLabel: "ヘリウム3、緯度70°未満の月全体"
    view: { layer: he3, lat: 0, lon: 0, zoom: 1 }
    figure:
      value: "1 km²あたり約{{kg.tranq}}から100 kg"
      label: "最も豊富な土の表層3 mに含まれるヘリウム3。{{med.tranq0}}から20 ppbの場合（最良の平原での私たちの中央値から、公表されている最も高い推定値まで）"
      sources: [M1, S1, S5, S23, S25, E1]
    key:
      kind: modelled
      ref: inventory
      format: "{n}トン"
      unit: "トン"
      marks: [{ value: 650000, kind: published, label: "Fa & Jin" }, { value: 2470000, kind: published, label: "Slyuta" }]
    map: { site: tranquillitatis }
    body: >
      私たちの中心推定では、緯度70°未満の月の表層3メートルに約{{t.central}}トンのヘリウム3があり、
      幅は約{{t.low}}トンから約{{t.high}}トンです。同じ土を別の妥当な方法で当てはめると、中心推定は{{t.rangeLo}}トンから{{t.rangeHi}}トンになります。
      その約{{highland}}%はチタンの少ない土（主に高地）にあり、
      そこでの推定は、アポロのわずか{{fitSites}}地点の土への当てはめに頼っています。
      月全体について公表されている推定値は、約65万トンから約250万トンまでさまざまです。
      これほど開きがあるのは、主に研究ごとに想定する土の深さや密度、
      そして高地のヘリウム量が異なるためです。いずれにしても、ヘリウム3はとても薄く広がっています。
      最良の場所でも、1平方キロメートルの土地を3メートルの深さまで掘って、
      そこに含まれるヘリウム3は約{{kg.tranq}}から100キログラムにすぎません。

  - id: getting-it-out
    title: "どうやって取り出すのか"
    claim: "1グラムのために、約{{dig.tranq}}トンの土が必要です。"
    lead: "ゆるい土をすくい、約700 °Cに加熱して、出てくるガスを集めます。難しいのは規模で、わずかな量のために膨大な土が必要です。"
    keyLabel: "ヘリウム3を1グラム得るために掘る土"
    view: { layer: he3, lat: 8.5, lon: 31.4, zoom: 2.4 }
    figure:
      value: "約{{dig.tranq}}トン"
      label: "現実的な回収率のもとで、最良の平原での中央値である{{med.tranq0}} ppbの土からヘリウム3を1グラム得るために掘る土の量（20 ppbなら約72トン）"
      sources: [M1, S22, S34, E1]
    key:
      short: "土{{dig.tranq}}トン"
      kind: modelled
    map: { site: tranquillitatis }
    body: >
      ヘリウム3は、掘り当てられるような塊としてたまっているわけではありません。
      ゆるい土をすくい上げ、最も細かい砂をふるい分け、約700 °Cに加熱します。
      すると閉じ込められていたヘリウム3の80から90%が放出されます。
      次に、それよりはるかに多い水素や通常のヘリウムから分離します。
      難しいのは規模です。ごくわずかな収量のために、機械は膨大な量の土を掘って加熱しなければなりません。

  - id: who-wants-it
    title: "誰が、なぜ欲しがるのか"
    claim: "まだ誰も集めていないのに、買い手はすでに契約しています。"
    lead: "いまの需要は発電所ではなく、量子コンピューターや研究所の超低温冷凍機から来ています。地球で得られるのは年に数千リットルだけです。"
    keyLabel: "合意された購入（BlueforsがInterluneから）"
    view: { layer: basemap, lat: 15, lon: -20, zoom: 1.2 }
    figure:
      value: "年間最大10,000リットル"
      label: "冷却装置メーカーのBlueforsが、2028年から2037年にInterluneから購入することに合意したヘリウム3（約1.35 kg）"
      sources: [S10, S9, S48]
    key:
      short: "年間最大10,000リットル"
      kind: claimed
    map: { site: procellarum }
    body: >
      現在の需要は発電所向けではありません。量子コンピュータや物理学の研究室で使われる超低温の冷凍機と、放射線検出器から生まれています。地球では、ヘリウム3は主に三重水素（トリチウム）がゆっくり崩壊してできるもので、毎年手に入るのは数千リットルにすぎません。そのため、まだ誰も採取していないうちから、月のヘリウム3を買う契約を結んだ買い手もいます。売り手は、最初の納品は地球のヘリウムから分離したヘリウム3になるかもしれないとしています。

  - id: fusion-power
    title: "地球の電力をまかなえるのか"
    claim: "まだ誰も作っていない炉のための、燃料の候補です。"
    lead: "ヘリウム3の核融合は放射性廃棄物が少ないものの、これで発電した炉はまだありません。世界の電力の10分の1をまかなうには、毎年数百平方キロメートルを掘る必要があります。"
    keyLabel: "世界の電力の10%のために毎年掘る豊かな土"
    view: { layer: he3, lat: 15, lon: -20, zoom: 1.4 }
    figure:
      value: "年間約500 km²"
      label: "2040年に予想される世界の電力の10%をつくるために、3 mの深さまで掘る必要がある豊富な土の面積"
      sources: [S1, E1]
    key:
      short: "年間500 km²"
      kind: modelled
    map: { site: procellarum }
    body: >
      理論上、ヘリウム3は放射性廃棄物の少ない種類の核融合の燃料になりえます。
      1グラムで、石炭約24トンを燃やすのと同じくらいの熱を出せます。
      しかし、これを使って発電した炉はまだありません。また、燃料を現在の主要な核融合実験の
      約3倍の高温にする必要があります。世界の電力の10分の1をまかなうには、
      毎年数百平方キロメートルを掘り返すことになります。

  - id: unknowns
    title: "まだわかっていないこと"
    claim: "この地図は、わずか{{fitN}}か所の土にもとづいています。"
    lead: "各地点を順に当てはめから外して試すと、{{cov.calN}}か所すべてが幅に収まりました。ただし、9地点だけでは幅がどれくらいの頻度で当たるのかは証明できません。極域と最も豊かな場所は、まだ試料がとられていません。"
    keyLabel: "地図の調整に使った着陸地点"
    view: { layer: illumination, lat: -89.9, lon: 0, zoom: 2 }
    figure:
      value: "9地点"
      label: "ヘリウム3が測定され、私たちの地図の調整に使った着陸地点。すべて月の表側です"
      sources: [M1, S23, S32, S46, S49]
    key:
      short: "9地点"
      kind: measured
      ref: "site:Chang'e-5"
      format: "{n} ppb"
      rangeCaption: "地図の調整に使っていない嫦娥5号の地点：当サイトの範囲と、測定された2つの土"
      measured: "Li 2023"
      marks: [{ value: 11.2, kind: measured, label: "Zhang 2024" }]
    map: { site: shackleton, layer: illumination }
    body: >
      私たちの地図は、わずか{{fitN}}か所の土で検証した推定です。順に当てはめから外すと、これらの場所でのずれは約{{looB1}} ppbで、{{cov.calN}}か所すべてが幅に入りました。これは見かけほど良い結果ではありません。チタンの地図は同じ土を使って作られており、9か所だけでは幅がどれくらいの頻度で当たるのかを示せないからです。当てはめに使わなかった嫦娥6号の土では、地図のずれは{{e.ce6}} ppbです。嫦娥5号では2つの研究が食い違っているため（3.7 ppbと11.2 ppb）、まだ採点していません。地図上で最も豊富な場所からは、試料が採取されたことがありません。地球へ運ばれる途中で試料からヘリウムが漏れた可能性もあり、実際の値はもっと高いかもしれません。極めて低温の極域がどれだけヘリウムを保持しているかは誰にもわからないため、地図は緯度70°より高緯度では何も表示しません。そして、採掘が採算に合うことを示した人はまだいません。
---

# 出典

各章の `sources` リストは、その章の図の数値と本文中のすべての数値をカバーしています。

- **M1** Helunarモデル {{model}}。計算式、入力データ、アポロの{{fitSites}}地点の{{fitSoils}}個の土による較正、{{fitN}}か所の着陸地点での検証、推定幅については「地図のつくり方」をご覧ください。中央値：静かの海 {{med.tranq}} ppb、嵐の大洋西部 {{med.proc}} ppb、裏側の高地 {{med.far}} ppb。緯度70°未満の月の表層3 mの総量は、1,660 kg/m³で中心約{{t.central}} t（妥当な関係式のあいだで{{t.rangeLo}}から{{t.rangeHi}} t）、下限{{t.low}} t、上限{{t.high}} t。中心の総量の約{{highland}}%はチタンの少ない（主に高地の）セルにあります。下限の総量は{{floor}} ppbの下限値に頼っています。これは測定された観測点平均のうち最も低い値です（下限の総量の{{floorShare}}%。下限値がなければ{{t.lowNoFloor}} t）。バルク土壌の平均値に対する一地点抜き検証：着陸地点{{cov.calN}}か所中{{cov.cal}}か所が幅の中で、嫦娥6号も幅の中です。誤差は{{looB}} ppbです。嫦娥5号は、公表された2つの値が食い違っている間は採点しません。
- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 to 167. <https://doi.org/10.1177/0309133314567585>。使用箇所：ドリルコアで深さ2から3 mまで一定の濃度分布。最も豊富な海で約0.10 g/m²（深さ3 m、200万 km²で2 × 10⁸ kg）。効率50%で2040年の世界予測電力（40,000 TWh）の10%をまかなうには年500 km²。太陽風のHe/Hは約0.04。試料からの損失は最大40%の可能性。
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. S1を通じて引用。アポロとルナの土壌の平均は4.2 ± 3.4 ppb（Ding et al. 2023はアポロの平均を3.59 ppbとしています）。
- **S3** Coplan, Ogilvie, Bochsler and Geiss. The relative abundance of ³He⁺⁺ in the solar wind。ISEE-3探査機の1978年から1981年のデータ：太陽風の³He/⁴Heは約4.3 × 10⁻⁴で、アポロの箔による測定とよく一致。NASA技術報告：<https://ntrs.nasa.gov/citations/19840005043>。Ulyssesのデータでは約3.75 × 10⁻⁴、嫦娥5号の土では4.02 × 10⁻⁴（地図のつくり方のS32）。
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 to 23. <https://doi.org/10.1016/j.icarus.2007.03.014>。静かの海と嵐の大洋で20 ppb超。月全体の総量は約6.5 × 10⁸ kg。
- **S9** 米国エネルギー省（DOE）同位体プログラム。Supply and demand of helium-3. <https://www.isotopes.gov/Supply-and-Demand-of-Helium-3>（トリチウムの崩壊により年間「数千リットル」が供給されています）。
- **S10** Blueforsプレスリリース（2025-09-16）。Bluefors to source helium-3 from the Moon with Interlune. <https://bluefors.com/news/bluefors-to-source-helium-3-from-the-moon-with-interlune-to-power-next-phase-of-quantum-industry-growth/>。1 kgあたり7,430リットルとして、10,000リットルは約1.35 kgです。
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. NASA KSC, AIAA ASCEND 2021. <https://ntrs.nasa.gov/citations/20210022801>。20 ppbの土を75 t掘ると³He 1 g（ウィスコンシン大学Mark III）。温度による放出。
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. <https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf>。700 °Cで³Heの80から90%が放出（Gibson 1971）。
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 to 7432. <https://doi.org/10.1016/j.gca.2009.09.013>。太陽風の³He/⁴He (4.64 ± 0.09) × 10⁻⁴、約2,200個に1個。
- **S23** Slyuta, E. N., Abdrakhimov, A. M. and Galimov, E. M. (2007). LPSC XXXVIII, abstract 2175. <https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf>。アポロ11、12、14、15、16、17号とルナ16、20、24号の各地点のヘリウム3の値。月全体の総量は約247万 t。
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). *Communications Earth & Environment* 4, 278. https://doi.org/10.1038/s43247-023-00937-9. 嫦娥5号の土：³Heは3.74 ppb、地図ではそこが{{s.ce5.c}} ppbです。
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). *Earth and Planetary Science Letters* 637, 118725. https://doi.org/10.1016/j.epsl.2024.118725. 同じ方法で測った、別のスコップで採った嫦娥5号の土：³Heは11.2 ppb。
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). *Nature Geoscience* 19, 887 to 892. https://doi.org/10.1038/s41561-026-02042-w. 嫦娥6号の土：公表された⁴Heと³He/⁴Heから求めた³Heは4.42 ppb（採点に使う値は{{s.ce6.m}} ppb）、地図ではそこが{{s.ce6.c}} ppbです（{{s.ce6.lo}}から{{s.ce6.hi}}）。そのヘリウムは、裏側の余分な太陽風ではなくイルメナイトに従います。
- **S48** GeekWire (2026). Interlune helium-3 Cold Capture. https://www.geekwire.com/2026/interlune-helium-3-cold-capture-moon/. Interluneの最初のヘリウム3の出荷は、地球のヘリウム由来になる可能性が高いと報じています。
- **S25** Ding, C. et al. (2023). *IEEE JSTARS* 16, 2764 to 2776. <https://doi.org/10.1109/JSTARS.2023.3253499>。イルメナイトは輝石、かんらん石、斜長石より10から100倍多くヘリウムを保持。嫦娥3号の着陸地点で0.083から0.114 g/m²。
- **E1** 工学的検討にもとづく私たちの計算。掘る土の量 = 1 g ÷ (C × 10⁻⁹ × 0.69)。0.69は全体の回収率です（ヘリウムの90%が細粒分とともに保持され、700 °Cで85%が放出され、90%が捕集される）。これにより{{med.tranq0}} ppbで約{{dig.tranq}} t、20 ppbで72 tとなり、S22と整合します。深さ3 mまでの1 km²あたりのヘリウム3 = C × 10⁻⁹ × 1,660 kg/m³ × 3 m × 10⁶ m²で、1 ppbあたり約5 kg。つまり{{med.tranq}} ppbで約{{kg.tranq}} kg、20 ppbで100 kgです。D-³He核融合（1反応あたり18.35 MeV）では、³He 1グラムで約163 MWhの熱が出ます。約24 MJ/kgの石炭では、同じ熱を得るのに約24 tが必要です。「約3倍の高温」：D-T核融合は20 keV付近、D-³He核融合は60 keV付近で最もよく働きます（NASA, <https://ntrs.nasa.gov/api/citations/19930004797/downloads/19930004797.pdf>）。

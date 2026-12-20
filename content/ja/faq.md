---
id: faq
title: "よくある質問"
lang: ja
status: draft
updated: 2026-12-20
# Source ids match story.md and methodology.md; extra sources for this page are listed below.
questions:
  - id: what-is-it
    q: "ヘリウム3とは何ですか？"
    a: >
      ヘリウムの軽くて希少な種類です。普通のヘリウムは中性子を2個持っていますが、
      ヘリウム3は1個です。地球では非常に希少で、供給の大部分は、ゆっくりとヘリウム3に変わる
      放射性の気体である三重水素（トリチウム）の副産物として得られています。
    sources: [S9]

  - id: why-moon
    q: "なぜ月にはヘリウム3があり、地球にはほとんどないのですか？"
    a: >
      ヘリウム3は太陽から吹く風、つまり太陽風に含まれています。地球では大気と磁場がその風を地面から遠ざけ、
      大気に届いたヘリウムもゆっくりと宇宙へ逃げていきます。月には大気も全体を覆う磁場もないため、
      数十億年にわたって太陽風がヘリウム3を砂の中に押し込んできました。
    sources: [S1]

  - id: how-much
    q: "どれくらいあるのですか？"
    a: >
      私たちの中心推定では、緯度70°未満の月の表層3メートルに約{{t.central}}トンあり、幅は約{{t.low}}トンから約{{t.high}}トンです。同じ土を別の妥当な方法で当てはめると、中心の値は{{t.rangeLo}}トンから{{t.rangeHi}}トンになります。その約{{highland}}%はチタンの少ない高地の土にあり、アポロの{{fitSites}}地点の土に頼っています。70°より高緯度については推定を示しません。月全体について公表されている推定値は
      約65万トンから約250万トンまでさまざまで、その主な理由は研究ごとに想定する土の深さが違うことです。
      ヘリウム3はとても薄く広がっています。試料で測られた平均値（約4 ppb）の土1立方メートルに含まれるのは約0.007グラムです（1トンあたり約0.004グラム）。
    sources: [M1, S1, S2, S5, S23]

  - id: how-sure
    q: "地図はどれくらい確かですか？"
    a: >
      検証の成績が示すほどには確かではありません。そのことも示しています。地図は、すべて月の表側にある{{fitN}}か所の着陸地点の土で検証しており、比べる相手は各地点で測られた土の平均値です。各地点を順に当てはめから外すと、これらの地点でのずれは約{{looB1}} ppbです。当てはめに使わなかった中国の試料である嫦娥6号では、地図のずれは{{e.ce6}} ppbです。嫦娥5号では公表された2つの測定値が食い違っているため（3.7 ppbと11.2 ppb）、まだ採点していません。幅には{{cov.calN}}か所の着陸地点すべてと嫦娥6号が入りました。ただし、チタンの地図は同じ土を使って作られており、9地点だけでは幅がどれくらいの頻度で当たるのかを示せません。確実な値ではなく、ありそうな範囲としてお読みください。緯度70°より高緯度では、地図は何も表示しません。
    sources: [M1, S23, S32, S46, S49]

  - id: where-best
    q: "最も有望な場所はどこですか？"
    a: >
      チタンに富む暗い溶岩平原、特に月の表側にある静かの海と嵐の大洋です。
      私たちのモデルでは、その中央の値は約{{med.proc0}}から{{med.tranq0}} ppbです。
      以前に公表されたモデルでは20 ppb超とされています。嵐の大洋西部で唯一測定された土（嫦娥5号）は、
      ある研究では3.7 ppb、別の研究では11.2 ppbでした。私たちの地図はチタンだけをもとにしています。
      これまでに測定された唯一の裏側の土（嫦娥6号）のヘリウムは、裏側が余分に受ける太陽風ではなく、
      イルメナイトの量に見合っているからです。また、裏側にはそうした平原が少ししかありません。極域はまだわからない問題です。
    sources: [M1, S5, S7, S32, S49, S46]

  - id: worth-mining
    q: "採掘する価値はありますか？"
    a: >
      まだ誰にもわかりません。ヘリウム3は希少なのでとても高い価格で売れ、早くから契約を結んだ買い手もいます。
      しかし、最も豊富な平原でも、私たちの中央値の品位では1グラムを得るのに約{{dig.tranq}}トンを掘ることになります。
      日中に1時間100トンを掘る機械1台で、そこで得られるのは年間わずか約3キログラムです。
      それが採算に合うかどうかは示されていません。
    sources: [S22, E1, M1, S40]

  - id: price
    q: "どれくらいの価値がありますか？"
    a: >
      公開された市場価格はありません。業界の推定は、ガス1リットルあたり約1,900から2,600米ドルです。これは標準の温度と圧力でのガス1リットルで、1キログラムは約7,400から7,500リットルにあたります。ヘリウム3を販売している米国エネルギー省は、1リットルあたりの価格を公表していません。2025年5月、同省はInterluneから3リットルを当時の市場価格とほぼ同じ価格で買うことに合意しましたが、その価格は明らかにしていません。採掘と販売を計画している企業Interluneは、1キログラムあたり約2,000万ドルとしており、これは1リットルあたり約2,700ドルにあたります。この数字は同社自身のものです。これらは推定値と企業の主張であり、市場データではありません。
    sources: [S16, S17]

  - id: power-earth
    q: "地球の電力をまかなえますか？"
    a: >
      近いうちには無理で、もしかすると永遠に無理かもしれません。まだ存在しない種類の核融合炉が必要で、
      しかも現在の主要な核融合実験の約3倍の高温で運転しなければなりません。ある総説によると、
      世界の電力のわずか10分の1をまかなうだけでも、最も豊富な土を毎年約500平方キロメートル
      掘り返すことになります。
    sources: [S1, E1]

  - id: clean
    q: "ヘリウム3の核融合はクリーンですか？"
    a: >
      ほかのいくつかの方式よりはクリーンですが、完全にクリーンではありません。主な反応では、
      炉の部品を放射化させる中性子が出ません。しかし、重水素どうしの副反応の一部は避けられず、
      それらは中性子を出します。
    sources: [S1]

  - id: uses-today
    q: "現在は何に使われていますか？"
    a: >
      主に冷却と検出です。特殊な冷凍機がヘリウム3を使って絶対零度よりほんのわずかに高い温度まで冷やします。
      多くの量子コンピュータや物理学の実験には、この温度が必要です。1台あたり約5から40リットルを保持しています。
      また、保安や研究のための中性子検出器や、一部の肺の医療画像検査にも使われています。
    sources: [S9, S14, S22b]

  - id: legal
    q: "月で採掘することは合法ですか？"
    a: >
      決着はついていません。1967年の宇宙条約は、どの国も月の領有を主張できないと定めていますが、
      企業が資源を取得して売ってよいかどうかははっきりしていません。1979年の条約（月協定）は、
      月の資源を人類の共同の財産としていますが、加盟した国はわずかです。2015年の米国の法律は、
      自国民が採取したものを所有できるとしており、同様の考え方をとるアルテミス合意には79か国が署名しています。
      これに同意しない国もあります。
    sources: [S18, S19, S20, S23b]

  - id: who
    q: "誰が手に入れようとしていますか？"
    a: >
      スタートアップのInterluneは、2029年4月までに米国エネルギー省へ3リットルを納める契約を含む、購入契約を結んでいます。最初の納品は、地球のヘリウムから分離したヘリウム3になるかもしれません。Griffin-1着陸機で月へカメラを送り（早くても2027年1月）、2028年に小規模な抽出試験を行う計画です。Magna Petraは、ispaceの着陸機に載せたNASAの装置でヘリウム3を測定する計画で、現在はミッション4以降（2029年ごろ）です。中国の科学者は嫦娥5号の土に含まれるヘリウム3を研究しています。月でヘリウム3を採取した人はまだいません。
    sources: [S21, S24b, S25b, S26b, S48]

  - id: harm
    q: "採掘は月を傷つけますか？"
    a: >
      広い範囲の表層の土を掘り返すことになります。その土には太陽の歴史の記録も残されています。
      機械や着陸機が巻き上げる砂は、ほかのミッションや、アポロの着陸地点のような歴史的な場所を
      傷つけるおそれがあります。NASAはそうした場所に近づかないための勧告を公表していますが、
      誰に対しても拘束力はありません。
    sources: [S27b]

  - id: other-gases
    q: "土からほかに何か得られますか？"
    a: >
      はい、しかもずっと多くの量が得られます。ヘリウム3を1キログラム得るごとに、土を加熱すると
      約6トンの水素、3トンの普通のヘリウム、3トンの水、さらに炭素や窒素を含むガスも放出されます。
      月では、ロケット燃料などとして、こちらのほうがヘリウム3そのものより役に立つかもしれません。
    sources: [S22]

  - id: data
    q: "データはどこから来ていて、自由に使えますか？"
    a: >
      公表された科学研究からです。アポロとルナの試料の分析結果と、NASAやJAXAなどの月周回探査機による地図です。
      各レイヤーには出典と手法のページへのリンクがあります。私たちの地図とデータは、私たちと元のミッションを
      クレジットしていただければ、クリエイティブ・コモンズ表示ライセンスのもとでダウンロードして再利用できます。
    sources: [M1]
---

# 出典

M1、E1、S1、S2、S3、S5、S9、S10、S22、S23、S25、S48はstory.mdに、S4、S6、S8、S12からS14、S24、S26からS53はmethodology.mdに記載しています。このページ独自の出典は次のとおりです。

- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). *Geophysical Research Letters* 26(3), 385 to 388. <https://doi.org/10.1029/1998GL900305>（裏側の海とチタンの多い表側の海で最高値）。
- **S16** Interluneプレスリリース（2025-05-07）。US Department of Energy buys helium-3 from Interlune. <https://www.interlune.space/press-release/u-s-department-of-energy-buys-helium-3-from-u-s-space-resources-company-interlune-in-historic-agreement> 。1キログラムあたり2,000万ドルという価格はInterluneの発言です（CEO Rob Meyerson、CIM Magazineが報道、2025-09-25）：<https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/>。2,000万 ÷ 1 kgあたり7,430リットルで、1リットルあたり約2,700ドルです。
- **S17** バルク価格の推定：1リットルあたり1,900から2,600ドル（PostQuantum、2026-05-23）、<https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/> ; 1リットルあたり2,000から2,500ドル（Pulsar Helium、出典として米国のDOE同位体プログラムを挙げる、日付なし、2026-12-19閲覧）、<https://pulsarhelium.com/he-hub/about-he/> ; 1リットルあたり約2,500ドル（Edelgas Group、CIM Magazine、2025-09-25）、<https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/> ; DOE同位体プログラムは1リットルあたりの価格を公表していません（2026-12-20閲覧）、<https://www.isotopes.gov/Supply-and-Demand-of-Helium-3> ; DOEは2025年5月、Interluneから3リットルを「at approximately today's commercial market price」で買うことに合意、価格は非公表（Inside Outer Space、2026-03-19）、<https://www.leonarddavid.com/?p=48064>。標準の温度と圧力でのガスのリットルで、1キログラムあたり約7,400から7,500リットル。「推定」と表示しています。
- **S18** 宇宙条約（1967年）第2条。国連宇宙部（UNOOSA）。<https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outerspacetreaty.html>
- **S19** 米国商業宇宙打ち上げ競争力法、Public Law 114-90（2015年）、Title IV、51 U.S.C. 51303。<https://www.congress.gov/bill/114th-congress/house-bill/2262>
- **S20** NASA、アルテミス合意。<https://www.nasa.gov/artemis-accords/>（2026-12-13付のNASA発表によれば署名国は79か国）。
- **S21** Interluneの契約：DOE同位体プログラム、2029年4月までに3リットル（2025-05-07）。Maybell Quantum、2029年から2035年に年数千リットル（2025-05-07）。Bluefors、2028年から2037年に年最大10,000リットル（2025-09-16）。<https://www.interlune.space/press-release/interlune-announces-maybell-quantum-as-first-commercial-customer-to-buy-helium-3>
- **S22b** 米国議会調査局（2011年）。The helium-3 shortage: supply, demand, and options for Congress, R41419（肺の医療画像、中性子検出器）。<https://www.everycrsreport.com/files/20111006_R41419_7303f1d7c70786db47dd2aa18ba24f7a85e9c23d.html>
- **S23b** 月協定（1979年）。国連宇宙部（UNOOSA）。<https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/moon-agreement.html>（締約国は約17か国で、米国、中国、ロシアは含まれません）。
- **S24b** Astrobotic Griffin-1に搭載されるAstrolab FLIP探査車のInterlune製マルチスペクトルカメラ（2025-08-05）：<https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/> 。2028年の商業着陸機に載るNASA資金のInterlune製ペイロード（2026-05-04）：<https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development>。Griffin-1は早くても2027年1月の予定です（NASAとVoyager、2026年末。Wikipedia、2026-12-19閲覧）：<https://en.wikipedia.org/wiki/Griffin_Mission_One>
- **S25b** Magna Petraとispace：ヘリウム3を測定するため、NASAのMSOLO質量分析計をispaceのマイクロローバーに搭載（2025-10-03）、<https://ispace-inc.com/wp-content/uploads/2025/10/20251003-MagnaPetra_ispace.pdf> 。ミッション3からミッション4以降（2029年予定）に移りました（ispace決算説明会、2026-08-12）、<https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/>
- **S26b** 中国科学院（2026-07-24）、報道。嫦娥5号の土の気泡に閉じ込められたヘリウム3。研究そのものは地図のつくり方のS13です。<https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml>
- **S27b** NASA (2011). NASA's recommendations to space-faring entities: how to protect and preserve the historic and scientific value of U.S. government lunar artifacts. <https://www.nasa.gov/pdf/617743main_NASA-USG_LUNAR_HISTORIC_SITES_RevA-508.pdf>

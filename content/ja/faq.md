---
id: faq
title: "よくある質問"
lang: ja
status: draft
updated: 2026-12-22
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
      私たちの中心推定では、北緯{{maxLat}}°から南緯{{maxLat}}°までの月の表層3メートルに約{{t.central}}トンあります。私たちの下限の地図を合計すると約{{t.low}}トン、上限の地図では約{{t.high}}トンです。計算式を同じ土に別の妥当な方法で当てはめると、総量はこれより多く、最大で{{t.rangeHi}}トンになります。私たちの総量の約{{highland}}%はチタンの少ない土（主に高地）にあり、そこでの推定はアポロの{{fitSites}}地点の土に頼っています。{{maxLat}}°より高緯度については推定を示しません。月全体について公表されている推定値は
      約65万トンから約250万トンまでさまざまで、その主な理由は研究ごとに想定する土の深さが違うことです。
      ヘリウム3はとても薄く広がっています。試料で測られた平均値（約4 ppb）の土1立方メートルに含まれるのは約0.007グラムです（1トンあたり約0.004グラム）。
    sources: [M1, S1, S2, S5, S23]

  - id: how-sure
    q: "地図はどれくらい確かですか？"
    a: >
      検証の成績から受ける印象ほど確かではなく、そのことも隠さず示しています。地図は、すべて月の表側にある{{fitN}}か所の着陸地点の土で検証しており、比べる相手は各地点で測られた土の平均値です。各地点を順に当てはめから外すと、その地点での地図のずれは約{{looB1}} ppbです。ほかの地点の平均値をそのまま使う当て推量なら、ずれは約{{looGuess}} ppbになります。当てはめに使わなかった中国の嫦娥6号の試料では、地図のずれは{{e.ce6}} ppbです。嫦娥5号では公表された2つの測定値が食い違っているため（3.7 ppbと11.2 ppb）、まだ採点していません。11.2 ppbという値と嫦娥6号の値は同じ研究室によるものなので、一方に問題があれば、もう一方にも問題があるかもしれません。幅には{{cov.calN}}か所の着陸地点すべてと嫦娥6号が入りました。ただし、チタンの地図は同じ土を使って作られており、9地点だけでは幅がどれくらいの頻度で当たるのかを示せません。確実な値ではなく、ありそうな範囲としてお読みください。緯度{{maxLat}}°より高緯度では、地図は何も表示しません。
    sources: [M1, S23, S32, S46, S49]

  - id: where-best
    q: "最も有望な場所はどこですか？"
    a: >
      チタンに富む暗い溶岩平原、特に月の表側にある静かの海と嵐の大洋です。
      私たちのモデルでは、その中央値は約{{med.proc0}}から{{med.tranq0}} ppbです。
      以前に公表されたモデルでは20 ppb超とされています。嵐の大洋西部で唯一測定された土（嫦娥5号）は、
      ある研究では3.7 ppb、別の研究では11.2 ppbでした。私たちの地図はチタンだけをもとにしています。
      これまでに測定された唯一の裏側の土（嫦娥6号）について、測定した研究チームは、
      ヘリウムの量がイルメナイトの量に見合っていると報告しています。私たちはその数値から、
      裏側が余分に受ける太陽風による上乗せは見られないと解釈しています。
      また、裏側にはチタンの多い平原が少ししかありません。極域についてはまだわかっていません。
    sources: [M1, S5, S7, S32, S49, S46]

  - id: worth-mining
    q: "採掘する価値はありますか？"
    a: >
      まだ誰にもわかりません。2023年、米国地質調査所は月のヘリウム3を
      「存在が推定される回収不能資源（inferred unrecoverable resource）」に分類しました。
      おそらく存在するものの、回収する技術は存在せず、今後30年以内に登場する見込みもないという意味です。
      ヘリウム3は希少なのでとても高い価格で売れ、早くから契約を結んだ買い手もいます。
      問題は量ではありません。世界で使われるのは年に数キログラムで、月の表層3メートルには数十万トンあります。
      重要なのは、1グラムあたりのコストです。
      最も豊富な平原でも、私たちの中央値の品位では1グラムを得るのに約{{dig.tranq}}トンを掘ることになります。
      日中だけ動いて1時間あたり100トンを掘る機械1台でも、そこで得られるのは年間わずか約2キログラムです。
      それが採算に合うかどうかは示されていません。
    sources: [S60, S61, S22, E1, M1, S40]

  - id: price
    q: "どれくらいの価値がありますか？"
    a: >
      公開された市場価格はありません。業界の報告と、締結済みで最大の契約について報道された金額からは、標準の温度と圧力でのガス1リットルあたり約2,000から3,000米ドルと見られます。1キログラムは約7,400から7,500リットルなので、1グラムあたり約15,000から22,000ドル、1キログラムあたり1,500万から2,200万ドルになります。ヘリウム3を販売している米国エネルギー省は、1リットルあたりの価格を公表していません。2025年5月、同省はInterluneから3リットルを当時の市場価格とほぼ同じ価格で買うことに合意しましたが、その価格は明らかにしていません。採掘と販売を計画している企業Interluneは、1キログラムあたり約2,000万ドルとしており、これは1リットルあたり約2,700ドルにあたります。この数字は同社自身のものです。これらは推定値と企業の主張であり、市場データではありません。
    sources: [S16, S17]

  - id: power-earth
    q: "地球の電力をまかなえますか？"
    a: >
      近いうちには無理で、もしかすると永遠に無理かもしれません。まだ存在しない種類の核融合炉が必要で、
      しかも燃料を、ほとんどの核融合計画が使う燃料（重水素と三重水素）の約3倍から5倍の高温にしなければなりません。
      試験装置でヘリウム3を核融合させた例はありますが、使ったエネルギーより多くのエネルギーを生み出したものはありません。
      ある総説によると、世界が2040年に使うと予想される電力のわずか10分の1をまかなうだけでも、土に20 ppb含まれているとして、
      毎年約500平方キロメートルを掘り返すことになります。
      私たちの地図で最も豊富な平原の{{med.proc0}}から{{med.tranq0}} ppbなら、毎年約{{km2.tranq}}から{{km2.proc}}平方キロメートルになります。
    sources: [S1, S59, S62, M1, E1]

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
      月の資源を人類の共同の財産としていますが、加盟した国はわずかです。米国、ルクセンブルク、日本には、
      企業が採取したものの所有を認める法律があり、アラブ首長国連邦は許可制で規制しています。
      アルテミス合意には79か国が署名しており、資源を採取すること自体は領有の主張にはあたらないとしています。
      中国とロシアは署名していません。
      国連の作業部会は自主的な原則を作成中で、2027年の合意を目指しています。
    sources: [S18, S19, S19b, S20, S23b, S23c]

  - id: who
    q: "誰が手に入れようとしていますか？"
    a: >
      スタートアップのInterluneは販売契約をすでに結んでおり、その中には2029年4月までに米国エネルギー省へ3リットルを納める契約もあります。最初の納品は、地球のヘリウムから分離したヘリウム3になるかもしれません。Griffin-1着陸機で月へカメラを送り（早くても2027年1月）、2028年に小規模な抽出試験を行う計画です。このカメラが読み取るのはチタンと土の年代で、ヘリウムそのものではありません。着陸するのも、私たちの地図が空白になっている南極の近くです。Black Moon Energyは、同社からも購入する契約を米国エネルギー省が2026年3月に結んだとしています。Magna Petraは、ispaceの着陸機に載せたNASAの装置でヘリウム3を測定する計画で、現在はミッション4以降（2029年ごろ）の予定です。中国の科学者は嫦娥5号の土に含まれるヘリウム3を研究しています。月でヘリウム3を採掘した人はまだいません。
    sources: [S21, S21b, S24b, S25b, S26b, S48]

  - id: harm
    q: "採掘は月を傷つけますか？"
    a: >
      広い範囲の表層の土を掘り返すことになります。その土には太陽の歴史の記録も残されています。
      機械や着陸機が巻き上げる砂は、ほかのミッションの妨げになったり、アポロの着陸地点のような歴史的な場所を傷つけたりするおそれがあります。アポロ11号は、私たちの地図でヘリウム3が最も豊富な平原の中に着陸しました。NASAはそうした場所に近づかないための勧告を公表していますが、それを義務づける拘束力のある国際ルールはありません。
      一方、月の裏側は、電波天文学のために国際的な電波の規則で守られています。
    sources: [S27b, S27c]

  - id: other-gases
    q: "土からほかに何か得られますか？"
    a: >
      はい、しかもずっと多くの量が得られます。ヘリウム3を1キログラム得るごとに、土を加熱すると
      約6トンの水素、3トンの普通のヘリウム、3トンの水、さらに炭素や窒素を含むガスも放出されます。
      月では、ロケット燃料などとして、こちらのほうがヘリウム3そのものより役に立つかもしれません。
    sources: [S22]

  - id: data
    q: "データはどこから来ていますか？自由に使えますか？"
    a: >
      公表された科学研究からです。アポロとルナの試料の分析結果と、NASAやJAXAなどの月周回探査機による地図です。
      各レイヤーには出典と手法のページへのリンクがあります。私たちの地図とデータは、私たちと元のミッションを
      クレジットしていただければ、クリエイティブ・コモンズ表示ライセンスのもとでダウンロードして再利用できます。
    sources: [M1]
---

# 出典

M1、E1、S1、S2、S3、S5、S9、S10、S22、S23、S25、S48とS59からS62はstory.mdに、S4、S6、S8、S12からS14、S24、S26からS53はmethodology.mdに記載しています。このページ独自の出典は次のとおりです。

- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). *Geophysical Research Letters* 26(3), 385 to 388. <https://doi.org/10.1029/1998GL900305>（裏側の海とチタンの多い表側の海で最高値）。
- **S16** Interluneプレスリリース（2025-05-07）。US Department of Energy buys helium-3 from Interlune. <https://www.interlune.space/press-release/u-s-department-of-energy-buys-helium-3-from-u-s-space-resources-company-interlune-in-historic-agreement> 。1キログラムあたり2,000万ドルという価格はInterluneの発言です（CEO Rob MeyersonがSpaceNewsに語り、heiseが2025-01-28に報道）：<https://heise.de/en/news/Interlune-Helium-3-from-the-moon-for-quantum-computers-on-Earth-10259748.html>。2,000万 ÷ 1 kgあたり7,430リットルで、1リットルあたり約2,700ドルです。
- **S17** 大口取引の価格は1リットルあたり約2,000から3,000ドル。次の値から丸めたものです：1リットルあたり1,900から2,600ドル（PostQuantum、2026-05-23）、<https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/> ; 1リットルあたり2,000から2,500ドル（Pulsar Helium、出典として米国のDOE同位体プログラムを挙げる、日付なし、2026-12-19閲覧）、<https://pulsarhelium.com/he-hub/about-he/> ; 1リットルあたり約2,500ドル（Edelgas Group、CIM Magazine、2025-09-25）、<https://magazine.cim.org/en/news/2025/mining-the-moon-s-helium-en/> ; 報道されたBluefors契約の金額（最大100,000リットルで3億ドル超、同じ記事）は、1リットルあたり少なくとも約3,000ドルになります ; DOE同位体プログラムは1リットルあたりの価格を公表していません（2026-12-20閲覧）、<https://www.isotopes.gov/Supply-and-Demand-of-Helium-3> ; DOEは2025年5月、Interluneから3リットルを「at approximately today's commercial market price」で買うことに合意、価格は非公表（Inside Outer Space、2026-03-19）、<https://www.leonarddavid.com/?p=48064>。標準の温度と圧力でのガスのリットルで、1キログラムあたり約7,400から7,500リットル。「推定」と表示しています。
- **S18** 宇宙条約（1967年）第2条。国連宇宙部（UNOOSA）。<https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/outerspacetreaty.html>
- **S19** 米国商業宇宙打ち上げ競争力法、Public Law 114-90（2015年）、Title IV、51 U.S.C. 51303。<https://www.congress.gov/bill/114th-congress/house-bill/2262>
- **S19b** ルクセンブルク、宇宙資源の探査と利用に関する2017年7月20日の法律：<https://space-agency.public.lu/en/agency/legal-framework/law_space_resources_english_translation.html> 。日本、宇宙資源法（2021年、令和3年法律第83号）：許可を受けた者は、認められた計画に従って採掘したものを所有します。アラブ首長国連邦、連邦法令第46号（2023年、Federal Decree-Law）。連邦法第12号（2019年）に代わるもので、宇宙活動にはUAE宇宙庁の許可が必要です：<https://uaelegislation.gov.ae/en/legislations/2129>
- **S20** NASA、アルテミス合意。<https://www.nasa.gov/artemis-accords/>（2026-12-13付のNASA発表によれば署名国は79か国）。
- **S21** Interluneの契約：DOE同位体プログラム、2029年4月までに3リットル（2025-05-07）。Maybell Quantum、2029年から2035年に年数千リットル（2025-05-07）。Bluefors、2028年から2037年に年最大10,000リットル（2025-09-16）。<https://www.interlune.space/press-release/interlune-announces-maybell-quantum-as-first-commercial-customer-to-buy-helium-3>
- **S21b** Black Moon Energy（2026-03-18）、米国エネルギー省との契約についての同社自身の発表：<https://blackmoon.energy/press-releases/black-moon-energy-signs-contract-with-department-of-energy-for-purchase-of-lunar-helium-3/>
- **S22b** 米国議会調査局（2011年）。The helium-3 shortage: supply, demand, and options for Congress, R41419（肺の医療画像、中性子検出器）。<https://www.everycrsreport.com/files/20111006_R41419_7303f1d7c70786db47dd2aa18ba24f7a85e9c23d.html>
- **S23b** 月協定（1979年）。国連宇宙部（UNOOSA）。<https://www.unoosa.org/oosa/en/ourwork/spacelaw/treaties/moon-agreement.html>（締約国は約17か国で、米国、中国、ロシアは含まれません）。
- **S23c** Ünüvar, G. (2026-09-25). Space resources and the anatomy of consensus at COPUOS. Opinio Juris. <https://opiniojuris.org/2026/09/25/space-resources-and-the-anatomy-of-consensus-at-copuos/>（国連の作業部会による原則の草案。拘束力はなく、2027年の合意を目指しています）。
- **S24b** Astrobotic Griffin-1に搭載されるAstrolab FLIP探査車のInterlune製マルチスペクトルカメラ（2025-08-05）：<https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/> 。2028年の商業着陸機に載るNASA資金のInterlune製ペイロード（2026-05-04）：<https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development>。Griffin-1は早くても2027年1月の予定です（NASAとVoyager、2026年末。Wikipedia、2026-12-19閲覧）：<https://en.wikipedia.org/wiki/Griffin_Mission_One>
- **S25b** Magna Petraとispace：ヘリウム3を測定するため、NASAのMSOLO質量分析計をispaceのマイクロローバーに搭載（2025-10-03）、<https://ispace-inc.com/wp-content/uploads/2025/10/20251003-MagnaPetra_ispace.pdf> 。ミッション3からミッション4以降（2029年予定）に移りました（ispace決算説明会、2026-08-12）、<https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/>
- **S26b** 中国科学院（2026-07-24）、報道。嫦娥5号の土の気泡に閉じ込められたヘリウム3。研究そのものは地図のつくり方のS13です。<https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml>
- **S27b** NASA (2011). NASA's recommendations to space-faring entities: how to protect and preserve the historic and scientific value of U.S. government lunar artifacts. <https://www.nasa.gov/pdf/617743main_NASA-USG_LUNAR_HISTORIC_SITES_RevA-508.pdf>
- **S27c** 国際電気通信連合（ITU）（2026-08）。Cosmology from the Moon in a radio-quiet environment. <https://www.itu.int/hub/2026/08/cosmology-from-the-moon-in-a-radio-quiet-environment/>（無線通信規則22.22から22.25：月の遮へい区域、shielded zone of the Moon）。

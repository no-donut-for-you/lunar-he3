---
id: methodology
title: "地図のつくり方"
lang: ja
status: draft
updated: 2026-12-20
model: "{{model}}"
---

# 地図のつくり方

## 要点

月全体のヘリウム3を測った人はいません。地図の検証には、アポロとルナの{{fitN}}か所の着陸地点で得られた分析値を使っており、そのすべてが地球に面した側にあります。嫦娥5号と嫦娥6号の土も測定されていますが、当てはめには入れていません。それ以外の場所はすべて推定です。

私たちのモデル{{model}}は、1つの手がかり、つまり軌道上から地図化されたチタンからヘリウム3を読み取ります。チタンを含む鉱物イルメナイトに富む土ほど、ヘリウムをよく保持します。チタンとヘリウム3の関係は、アポロの{{fitSites}}地点の{{fitSoils}}個の土で当てはめています。チタンは現在、日本の探査機かぐやで作られた2つの地図から求めています。

{{model}}では、比べる相手の値が変わりました。以前の版は、2007年にまとめられた地点の値で採点していました。アポロのほとんどの地点では、これはそこで測られた土より高い値です。{{model}}は、各地点で公表された土の測定値の平均を使います。この値で見ると、前の地図{{prevModel}}はほぼどこでも高すぎます。

どれくらいずれるのでしょうか。{{fitN}}か所の着陸地点をそれぞれ順に当てはめから外すと、地図のずれは約{{looB1}} ppbです。採点できる唯一の新しい地点である嫦娥6号では、ずれは{{e.ce6}} ppbです。嫦娥5号では公表された2つの測定値が食い違っているため（3.7 ppbと11.2 ppb）、3つ目の測定で決着がつくまで採点しません。

幅の意味：同じ検証で、{{fitN}}地点すべてと嫦娥6号が、それぞれの幅の中に入りました。9地点だけでは、この種の幅がどれくらいの頻度で当たるのかを示せないため、確実な値ではなく、ありそうな範囲としてお読みください。幅の下限が{{floor}} ppbを下回ることはありません。これはアポロ16号で測られた観測点平均のうち最も低い値です。緯度70°より高緯度では、地図は何も表示しません。

## 技術的な説明

### 1. 地図にしている量

| 量 | 記号 | 単位 |
|---|---|---|
| よく混ざった上部レゴリス中の³He濃度 | C | 質量比のppb（ng/g） |
| 推定幅の下限と上限 | C_low, C_high | 質量比のppb |
| 中心値の1シグマの不確かさ | s | 質量比のppb |
| 品質コード（チタンの出典） | Q | 0, 1（70°より高緯度は空） |
| 明示した別の関係式（地点内での当てはめ） | C_A | 質量比のppb |
| 深さ3 mまでの単位面積あたりの³He | I | g/m²（1 g/m² = 1 t/km²） |
| ある領域の総量 | M = Σ I · A_cell | トン |

### 2. モデル{{model}}

LHA-1は、Fa and Jin (2007) [S5] とJohnson et al. (1999) [S7] の構成から出発しました。³HeはTiO₂に比例して直線的に増えます。バージョン1.2からは、中心の地図に太陽風フルエンスの項はありません。{{model}}はこの形を保ち、3つの点を変えています。採点に使う値、チタンの地図、そして関係式の当てはめ方です（セクション13）。

**ステップ1. チタン、T（wt%）。** かぐやのマルチバンドイメージャによる2つのTiO₂地図の平均を、公表されたとおりに使います。Yang et al. (2023)（嫦娥5号の土を含まないfigshare版）とZhang et al. (2023) です [S55, S56]。どちらも南緯65°から北緯65°をカバーします。データのない緯度65°から70°の間は、6つのTiO₂プロダクトを組み合わせたもの（アンサンブル）で埋め、その不確かさも別に持たせます。品質コードがどちらかを示します。0 = かぐやの平均、1 = アンサンブルによる補完。推定幅に使うチタンの不確かさは、0.25°で{{sigT}} wt%です。緯度70°より高緯度では、品質コードを含むすべてのヘリウム3レイヤーが空です。

かぐやの2つの地図は、どちらも作成者が持ち帰られたアポロとルナの土で学習させたもので、Zhang et al. (2023) は嫦娥5号の土も使っています。そのため、{{fitN}}か所の着陸地点では、チタンは独立した読み取りではありません。独立しているのは嫦娥6号だけです（セクション5）。

**ステップ2. チタンとヘリウム3の関係。** アポロの{{fitSites}}地点の{{fitSoils}}個のバルク土壌で、地点ごとに切片を1つずつ持たせて当てはめます（混合モデル）。傾きは、地図が扱う尺度である地点平均どうしの差から求めます（地点間の傾き、またはMundlakの傾き）[S58]。

```
C = {{fx.c0}} + {{fx.c1}} · T
```

地点の中で見ると、傾きはより小さくなります（{{fx.bw}}）。直線のまわりの地点平均のばらつきはτ = {{tau}} ppbです。ルナの地点は当てはめに入れていません。データセットに、試料ごとのバルク土壌のヘリウムと土の化学組成がないためです。ルナの地点もアポロの地点と同じように採点します（セクション5）。

**ステップ3. 別の関係式。** 同じ土に対する、ほかの3つの妥当な当てはめも残しています。

| 関係式 | 式 | 用途 |
|---|---|---|
| 地点間、{{model}}（中心） | {{fx.c0}} + {{fx.c1}}·T | 中心の地図 |
| 地点内（REMLによるランダム切片） | {{fx.r0}} + {{fx.r1}}·T | 明示した別の関係式、レイヤーhe3_alt_a。推定幅を広げ、総量の範囲の上端を決めます |
| すべての土に1本の直線（プール） | {{fx.p0}} + {{fx.p1}}·T | 感度の確認 |
| 地点平均のみ | {{fx.o0}} + {{fx.o1}}·T | 感度の確認 |

中心の関係式は実行前に決めたもので、着陸地点を順に外したときの誤差が最も小さくなります（{{looB}} ppb。地点内の当てはめは{{alt.reml.loo}}）。区間スコアが最もよいのは地点内の当てはめです（{{alt.reml.score}}、中心は{{score}}）。そのため、総量の範囲の上端はこちらで決めています（セクション4）。

**ステップ4. 推定幅。** 各セルで次のように計算します。

```
s²     = τ² + Var(a + b·T) + b²·σ_T² + s_struct²
C_low  = max({{floor}}, C - 1.645·s)
C_high = C + 1.645·s
```

Var(a + b·T)はそのチタン値での当てはめた直線の不確かさ、σ_Tはチタンの不確かさです。s_struct = |C_A - C| / 1.645は、2つの関係式が食い違う場所で、別の関係式との差を加えます。1シグマのsはhe3_sigmaとして公開しています。

**下限値の{{floor}} ppb**は、着陸地点で測られた観測点平均のうち最も低い値です（アポロ16号、ステーション11）。これがなければ、高地の大部分で下限が0 ppbになります。そのような値を示した月の土はありません。地図化した面積の{{floorArea}}%で下限がこの値になり、下限の総量の{{floorShare}}%をこの下限値が占めます（セクション4）。

**ステップ5. 成熟度。** Fa and Jin (2007) とJohnson et al. (1999) は土の成熟度を含めています。私たちが使える公表された係数がなかったため、{{model}}では成熟度を除いています。光学的成熟度（OMAT）の地図は、参考用の別レイヤーとしてのみ表示しています。

**ステップ6. フラグ。**
- 18 ppbを超える値は外挿として表示します。実測されたバルク土壌でこれを超えるものはありません [S58]。{{model}}では、この値に達するセルはありません。
- 緯度70°より高緯度では、グリッド、GeoTIFF、地図タイル、ダウンロードのすべてで、ヘリウム3のレイヤーはすべて空です。そこには試料がなく、かぐやのチタン地図は65°までしかなく、非常に低温の極域の土がヘリウムを余分に保持するかどうかは誰にもわかりません（セクション8）。総量は緯度70°未満の月についての値です。

### 3. 入力データ

解析グリッドは0.25°（1440 × 720セル）の正距円筒図法で、半径1,737.4 kmのIAUの月球体を基準とし、経度は東を正として-180°から180°です。1セルは赤道で約7.6 kmです。

| 入力 | データセット | 元の解像度と範囲 | クレジット |
|---|---|---|---|
| TiO₂ wt%（ヘリウム3の入力） | Kaguya Multiband Imager TiO₂, Yang et al. (2023), figshare 24081438 [S55] | 59 m、237 mで読み取り、南緯65°から北緯65° | Yang et al.; JAXA/SELENE（かぐや） |
| TiO₂ wt%（ヘリウム3の入力） | Kaguya Multiband Imager TiO₂, Zhang et al. (2023), Zenodo 7264329 [S56] | 59 m、237 mで読み取り、南緯65°から北緯65° | Zhang et al.; JAXA/SELENE（かぐや） |
| TiO₂ wt%（緯度65°から70°の補完のみ） | 6つのTiO₂プロダクトのアンサンブル：上の2つ、LROC WAC (Sato et al. 2017) [S26]、Lunar Prospector (Prettyman et al. 2006) [S28]、ClementineとDivinerのクリスチャンセン特徴 | 0.25° | リリースのREADMEを参照 |
| TiO₂ wt%（地図に表示するチタンの層） | LROC WAC TiO₂ (Sato et al. 2017) [S26]. <https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/> | 400 m、南緯70°から北緯70° | NASA/GSFC/Arizona State University |
| FeOと成熟度（参考レイヤー） | Kaguya Multiband Imager FeO and optical maturity (Lemelin et al.) [S27]. <https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/> | 0.25°、南緯50°から北緯50° | JAXA/SELENE（かぐや）、USGS Astrogeologyが提供 |
| 背景画像 | LROC WAC global mosaic、1度あたり64ピクセル [S30] | 約474 m、全球 | NASA/GSFC/Arizona State University |
| 標高、傾斜 | LOLA gridded data record LDEM_64 [S29] | 約474 m、全球 | NASA/GSFC LOLA Science Team |
| 日照、永久影 | LOLAの平均日照率と永久影の地図 (Mazarico et al. 2011) [S31]. <https://imbrium.mit.edu/EXTRAS/ILLUMINATION/> | 元データ240 m、約950 mに平均化、緯度65°より極側 | NASA/GSFC |
| 温度 | Diviner bolometric maximum and minimum (Williams et al. 2017) [S45] | 0.5°、全球 | NASA/GSFC/UCLA |
| 較正値 | 公表されたバルク土壌の³He分析値、観測点ごと（セクション5）[S58] | 点 | セクション5を参照 |

**表側の詳細版（he3_fine）。** 2つ目のヘリウム3地図は、同じモデル（{{model}}、係数も同じで当てはめ直していません）を使い、かぐやのチタンの平均を0.25°ではなく約400 m（1/76°）で使います。範囲は南緯60°から北緯60°、西経90°から東経90°で、月の企業が注目する表側の海を含みます。海だけを切り出すマスクはないため、この範囲内の高地も計算しています。そこを拡大すると、アトラスはこの地図を表示します。レポートと候補地の絞り込みの数値は、引き続き0.25°グリッドから求めています。平均値は{{fine.mean}} ppbです。0.25°のセルに平均し直すと、{{fine.share}}%のセルで公開グリッドとの差が0.5 ppb以内に収まります。データのページから単独でダウンロードできます（he3_fineとその幅のレイヤー）。サイズが大きいため、zipには含めていません。限界は次のとおりです。

- 不確かさは小さくなっていません。幅は{{model}}と同じで、{{floor}} ppbの下限値を設けています。この尺度でのチタンの不確かさは{{sigTFine}} wt%です。400 mの画素に400 mの精度があるわけではありません。
- 当てはめには観測点平均を使いました。それを400 mの画素に使うのは、ヘリウム3がどちらの尺度でも同じようにチタンに従うと仮定することになり、まだ何も検証していません。
- 成熟度の項がないため、ヘリウムが少ない新しいクレーターも低く評価されません。400 mでは、7.6 kmのときより影響が大きくなります。
- 18 ppbを超える値は、主地図と同じく外挿です。1つだけ明るい画素は、豊富な土よりもチタン地図の誤りである可能性が高いです。
- 0.25°の地図についての嫦娥6号での検証は、そのまま当てはまります。

### 4. 濃度から総量へ

アポロのドリルコアでは、打ち込まれたガスが上部2から3 mにわたってほぼ一定の濃度で見られます。小さな衝突が土をかき混ぜ続けるためです [S1, S2]。公表されている採掘設計もすべて深さ3 mまでを対象としています [S22, S34]。総量の計算には、アトラスは次の式を使います。

```
I [g/m²] = C [ppb] × 1e-9 × ρ × d
ρ = 1,660 kg/m³ (Carrier et al. 1991, via Crawford 2015) [S33, S1]
d = 3 m
```

これにより、1 ppbあたり約5 mg/m²（1 ppbあたり1 km²につき5 kg）になります。静かの海の中央値（{{med.tranq}} ppb）では1 km²あたり約{{kg.tranq}} kg、公表されているモデル推定の最高値である20 ppb [S1, S5] では1 km²あたり約100 kgです。

**結果（{{model}}、表層3 m）。**

| 地域 | ³Heの中央値（ppb） | その地域で実測された土（ppb） |
|---|---|---|
| 静かの海 | {{med.tranq}} | アポロ11号：{{s.a11.m}}、バルク土壌の平均 [S58] |
| 嵐の大洋西部 | {{med.proc}} | 嫦娥5号：3.7と11.2、2つの研究 [S32, S49] |
| 裏側の高地 | {{med.far}} | なし |

緯度70°未満の月の、深さ3 mまでの総量（下限・中心・上限のレイヤーをそれぞれ合計）：下限約{{t.low}} t、中心約{{t.central}} t、上限約{{t.high}} t。比較として、Fa and Jin (2007) は月全体で約65万 tとしています [S5]。70°より高緯度では地図に推定がないため、そこの総量は示しません。

- **中心の総量は関係式によって変わります。** セクション2の妥当な関係式を使うと、中心の総量は{{t.rangeLo}} t（地点間、中心の地図）から{{t.rangeHi}} t（地点内）までになります。地点平均だけでは{{t.siteOls}} tです。
- **地点を1つずつ外すと、** 中心の総量は、中心の関係式で{{t.lsoLo}}から{{t.lsoHi}} t、地点内の関係式で{{t.lsoRemlLo}}から{{t.lsoRemlHi}} tの間で動きます。アポロの6地点だけでは、月全体の総量をこれ以上狭く絞り込めません。また、このばらつきにはチタン地図の誤差は含まれていません。
- **下限と上限は、各セルの端の値を合計したもの**なので、総量の範囲ではありません。すべてのセルを同時に5%または95%の端に置いた値です。
- 中心の総量の約{{highland}}%は、チタンの少ないセル（TiO₂が2 wt%未満、主に高地）にあります。そこでの値は主に当てはめの切片で決まります。
- 下限の総量は{{floor}} ppbの下限値に左右されます（セクション2、ステップ4）。下限の総量の{{floorShare}}%をこの値が占めます。下限値がなければ、下限の総量は約{{t.lowNoFloor}} tです。

総量を変える選択：
- 深さによって変わる密度（Carrierの分布）を使うと、深さ3 mまでの柱1 m²あたりは4,980 kgではなく5,440 kgとなり、約9%多くなります [S33]。
- レゴリス全体は3 mより厚く、海で約4から8 m（4.4から8.1 m）、高地で約10 m [S23]、あるいは2026年のクレーターにもとづく地図では約4 mと6 m [S39] です。全層を数えると総量は増え、特に高地で大きく増えます。

公表されている月全体の総量に約4倍の開きがあるのはこのためです（セクション7）。アトラスは深さ3 mまでの総量だけを示し、そのことを明記しています。

### 5. 較正と検証

**データ。** アポロの各地点の実測値は、表面と溝で採取された土のバルク分析の公表値を観測点ごとに平均し、さらに観測点どうしで平均したものです（T\*v2と呼びます）[S58]。コア、粒度区分、鉱物の分離試料、平均値の行は除き、質量差別の補正なしで印刷されたアポロ11号の分析1つも除いています。ルナ20号は、公表された唯一のバルク分析（Eugster et al. 1975）を使います [S57]。ルナ16号とルナ24号は、ほかにバルクの値がないため、Slyuta et al. (2007) がまとめた値のままです [S23]。各地点には、それぞれの測定の不確かさσ_truthを持たせています。地点での地図の値は、同じ観測点でモデルを平均したものなので、地図と測定は同じ場所を対象としています。ダウンロードできるhe3.tifの0.25°セル1つはより広い範囲を覆うため、値が異なることがあります（アポロ11号：そのセルでは{{a11.cell}} ppb、ここでは{{s.a11.c}}）。

**実測値が変わった理由。** 以前の版は、それまでの研究から選んでまとめたSlyuta et al. (2007) の値で採点していました。アポロの6地点とルナ20号では、これはバルク土壌の平均ではありません。アポロ11号の15.1 ppbは、土10084の11回のバルク分析のうち10回より高い値です。

| 地点 | 以前の値（Slyuta 2007） | バルク土壌の平均、T\*v2（ppb） | σ_truth（ppb） |
|---|---|---|---|
| アポロ11号 | {{s.a11.old}} | {{s.a11.m}} | {{s.a11.sig}} |
| アポロ12号 | {{s.a12.old}} | {{s.a12.m}} | {{s.a12.sig}} |
| アポロ14号 | {{s.a14.old}} | {{s.a14.m}} | {{s.a14.sig}} |
| アポロ15号 | {{s.a15.old}} | {{s.a15.m}} | {{s.a15.sig}} |
| アポロ16号 | {{s.a16.old}} | {{s.a16.m}} | {{s.a16.sig}} |
| アポロ17号 | {{s.a17.old}} | {{s.a17.m}} | {{s.a17.sig}} |
| ルナ16号 | {{s.l16.old}} | {{s.l16.m}}（Slyuta、変更なし） | {{s.l16.sig}} |
| ルナ20号 | {{s.l20.old}} | {{s.l20.m}}（Eugster et al. 1975、分析1回） | {{s.l20.sig}} |
| ルナ24号 | {{s.l24.old}} | {{s.l24.m}}（Slyuta、変更なし） | {{s.l24.sig}} |
| 嫦娥6号（検証用、当てはめには不使用） | {{s.ce6.old}} | {{s.ce6.m}} | {{s.ce6.sig}} |

アポロ12号、14号、15号の値は、少ない土か1つの研究室の分析にもとづいています。

**{{fitN}}地点との比較（{{model}}、公開版）。**

| 地点 | ³He実測値（ppb） | 地図の中心値（ppb） | 地図の幅（ppb） | 地図のTiO₂（wt%） | 幅の内側か |
|---|---|---|---|---|---|
| アポロ11号 | {{s.a11.m}} | {{s.a11.c}} | {{s.a11.lo}}から{{s.a11.hi}} | {{s.a11.ti}} | はい |
| アポロ12号 | {{s.a12.m}} | {{s.a12.c}} | {{s.a12.lo}}から{{s.a12.hi}} | {{s.a12.ti}} | はい |
| アポロ14号 | {{s.a14.m}} | {{s.a14.c}} | {{s.a14.lo}}から{{s.a14.hi}} | {{s.a14.ti}} | はい |
| アポロ15号 | {{s.a15.m}} | {{s.a15.c}} | {{s.a15.lo}}から{{s.a15.hi}} | {{s.a15.ti}} | はい |
| アポロ16号 | {{s.a16.m}} | {{s.a16.c}} | {{s.a16.lo}}から{{s.a16.hi}} | {{s.a16.ti}} | はい |
| アポロ17号 | {{s.a17.m}} | {{s.a17.c}} | {{s.a17.lo}}から{{s.a17.hi}} | {{s.a17.ti}} | はい |
| ルナ16号 | {{s.l16.m}} | {{s.l16.c}} | {{s.l16.lo}}から{{s.l16.hi}} | {{s.l16.ti}} | はい |
| ルナ20号 | {{s.l20.m}} | {{s.l20.c}} | {{s.l20.lo}}から{{s.l20.hi}} | {{s.l20.ti}} | はい |
| ルナ24号 | {{s.l24.m}} | {{s.l24.c}} | {{s.l24.lo}}から{{s.l24.hi}} | {{s.l24.ti}} | はい |

アポロの地点は当てはめに入っているため、これは公平な検証ではありません。公平な検証は、下の一地点抜き検証です。

**新しい値で採点した{{prevModel}}。** 地図の値は公開されたとおりの{{prevModel}}の値なので、変わるのは実測値だけです。{{prevModel}}は以前の値に当てはめたもので、その値は海の地点で高すぎました。バルク土壌の平均で見ると、ほぼどこでも高く出ます。

| 地点 | {{prevModel}}の地図（ppb） | 以前の値に対する誤差 | 新しい値に対する誤差 |
|---|---|---|---|
| アポロ11号 | {{p.s.a11.c}} | {{p.eOld.a11}} | {{p.e.a11}} |
| アポロ12号 | {{p.s.a12.c}} | {{p.eOld.a12}} | {{p.e.a12}} |
| アポロ14号 | {{p.s.a14.c}} | {{p.eOld.a14}} | {{p.e.a14}} |
| アポロ15号 | {{p.s.a15.c}} | {{p.eOld.a15}} | {{p.e.a15}} |
| アポロ16号 | {{p.s.a16.c}} | {{p.eOld.a16}} | {{p.e.a16}} |
| アポロ17号 | {{p.s.a17.c}} | {{p.eOld.a17}} | {{p.e.a17}} |
| ルナ16号 | {{p.s.l16.c}} | {{p.eOld.l16}} | {{p.e.l16}} |
| ルナ20号 | {{p.s.l20.c}} | {{p.eOld.l20}} | {{p.e.l20}} |
| ルナ24号 | {{p.s.l24.c}} | {{p.eOld.l24}} | {{p.e.l24}} |
| 嫦娥6号 | {{p.s.ce6.c}} | {{p.eOld.ce6}} | {{p.e.ce6}} |

**一地点抜き検証。** {{fitN}}か所の着陸地点はそれぞれ、その地点を除いた当てはめで予測し、幅もすべて当てはめ直します。嫦娥5号と嫦娥6号は一度も当てはめに使いません。スコアは、{{fitN}}地点と嫦娥6号における90%水準の平均区間スコアです（Gneiting and Raftery 2007。幅に、外れた分の20倍を加えたもので、低いほどよい）。測定値のばらつきを外れと数えないよう、各幅はその地点のσ_truthだけ広げています。ルールと検証は、実行前にコミットしました。

| モデル、0.25°プロダクト | 誤差、一地点抜き | 区間スコア、10の検証 | 同、嫦娥6号を除く | 嫦娥6号の誤差 |
|---|---|---|---|---|
| {{model}} | {{looB}} ppb | {{score}} | {{score9}} | {{ce6.err}} ppb |
| {{prevModel}}、公開版 | {{p.loo}} ppb | {{p.score}} | {{p.score9}} | {{p.ce6.err}} ppb |
| {{prevModel}}の式を新しい値で当てはめ直したもの | {{rf.loo}} ppb | {{rf.score}} | {{rf.score9}} | 幅の外 |

400 mの表側プロダクトでは、区間スコアは{{scoreFine}}（嫦娥6号を除くと{{score9Fine}}）です。

**どれくらい確かか。**
- **{{prevModel}}よりよくなったことははっきりしています。** 新しい値で同じように採点すると、{{model}}はどの指標でも上回ります。各地点を外したときの誤差が小さく（{{looB}} ppbに対し{{p.loo}} ppb）、区間スコアがよく（{{score}}に対し{{p.score}}）、嫦娥6号の誤差がずっと小さくなっています（{{ce6.err}} ppbに対し{{p.ce6.err}} ppb）。
- **{{prevModel}}を当てはめ直したものより優れているかどうかは、嫦娥6号にかかっています。** アポロとルナの{{fitN}}地点だけで見ると、0.25°では当てはめ直したほうが{{model}}よりスコアがよくなります（{{rf.score9}}に対し{{score9}}）。{{model}}が上回る（{{score}}に対し{{rf.score}}、差は{{margin}}）のは、当てはめ直したものの嫦娥6号での幅が実測値を外すからにすぎません。400 mの表側プロダクトでは、嫦娥6号の有無にかかわらず{{model}}が上回ります（{{score9Fine}}に対し{{rf.score9Fine}}）。
- **チタンの地図はこれらの地点から学習しています。** かぐやの2つの地図は、どちらも持ち帰られたアポロとルナの土で学習させたものです。そのため{{fitN}}地点での検証はチタンについて独立ではなく、上のスコアはモデルを実際よりよく見せます。混じりけのない検証は嫦娥6号だけで、それも1点です。
- **9地点では、90%の幅が本当に90%の幅であることを示せません。** 測定の不確かさを含めない場合、幅に入るのは0.25°で{{cov.nsN}}地点中{{cov.ns}}地点、400 mの詳細版で{{cov.fineNsN}}地点中{{cov.fineNs}}地点です。9地点中9地点という結果は、66%の幅でも99%の幅でもよく起こります。地点間のばらつきτは{{fitSites}}地点にもとづいています。
- **嫦娥6号の幅には2つの版があります。** 地図はそこで{{s.ce6.lo}}から{{s.ce6.hi}} ppbを公開しています。採点のためには、測定自体の不確かさ（{{ce6.sig}} ppb）だけ広げ、{{ce6.sLo}}から{{ce6.sHi}} ppbとします。広いほうの区間は採点にだけ使います。
- **アポロ17号のオレンジ色のガラスを除いた場合。** 火山性のオレンジ色のガラスを含む土74220を除いて当てはめ直しても、選ばれる関係式も結果も同じです。区間スコアは{{shorty.score}}、中心の総量は{{t.shorty}} t（関係式のあいだで{{t.shorty}}から{{t.shortyHi}} t）です。

**わかりやすく言うと。**
- 当てはめから外すと、{{fitN}}か所の着陸地点のずれは約{{looB1}} ppbです。採点できる唯一の新しい地点である嫦娥6号では、ずれは{{e.ce6}} ppbです。
- {{fitN}}地点はすべて月の表側の低緯度から中緯度にあり、大部分は海にあります。月の裏側や極域を較正するものは何もありません。
- 地図は着陸地点の観測点にわたる平均を、各観測点で採取された数グラムと比べています。
- バルク土壌の値には、粒径による大きな違いが隠れています。ヘリウムの大部分は100 µmより細かい粒子にあります。アポロ17号のある土では、³Heは最も細かい粒度区分の8.8 ppbから、粗い粒子の1.0 ppbまで下がります [S24]。
- 試料は採取や保管の間にヘリウムを失った可能性があり、その量はおそらく最大40%です [S1]。そうであれば、すべての値と較正が低すぎることになります。

**当てはめに使っていないもの。** 嫦娥5号（嵐の大洋、2020年）と嫦娥6号（裏側、2024年）の土は当てはめに使わず、独立した検証に使っています（セクション12）[S32, S46, S49]。嫦娥5号は採点もしていません。Zhang et al. (2023) がこの土でチタン地図を学習させているためです。どちらかを当てはめに加える場合は、新しいモデル版とします。

### 6. 解像度

- 解析グリッド：0.25°（赤道で約7.6 km）。
- 表側の詳細版：同じ式から約400 m（セクション3）。
- 実際の細かさはピクセルより粗くなります。{{fitSites}}地点の観測点平均で当てはめたモデルでは、局所的な変化を捉えられません。地図はクレーター単位ではなく、溶岩平原の規模で読んでください。

### 7. 不確かさ

- 表示している幅は、各セルで中心の値に1.645 × sを足し引きしたものです。sは、地点平均のばらつき、当てはめた直線の不確かさ、チタンの不確かさ、別の関係式との差を合わせたもので、下限は{{floor}} ppbです（セクション2、ステップ4）。
- **幅が示す確率。** 90%の幅として作っています。各着陸地点を順に当てはめから外すと、{{cov.calN}}か所中{{cov.cal}}か所が幅の中に入り、嫦娥6号も入りました。9地点と新しい1地点では、90%の割合で当たるかどうかを言うには少なすぎます。
- 試料の取り扱いによる損失の可能性（0%から+40%）と、学習によって見えなくなっているチタン地図の誤差は含めていません。計算した区間ではなく大まかな判断として、海の値は半分程度、高地の値は2倍以上ずれている可能性があります。
- 公表されている月全体の総量には約4倍の開きがあり、その主な理由は深さと密度の選び方です。約65万から66万 t（Fa and Jin 2007および2010）[S5, S6]、約100万 t（Wittenberg et al. 1986）[S4]、約250万 t（Slyuta et al. 2007、その87%は厚い高地の土で、レゴリスの厚さ4.4から10.1 m、密度1,900から2,000 kg/m³で計算）[S23]。私たちの中心値{{t.central}} t（関係式のあいだで{{t.rangeLo}}から{{t.rangeHi}} t。下限{{t.low}} t、上限{{t.high}} t）は緯度70°未満の表層3 mだけを数えたもので、月全体・全層の総量とは直接比べられません。

### 8. 限界

1. **極域はわかっていません。** 非常に低温の極域の土は2倍以上のヘリウムを保持しうると主張する研究者もいます（ある理論的推定では最大約44 ppb。弱く結合したヘリウムの値で、出典は示されていません）[S23]。Crawford (2015) は、これは「現時点ではわかっていない」と述べています [S1]。低温の土や影の中の土に保持されるヘリウムについて、2015年から2026年の文献で測定値を探しましたが、上限として使えるものは見つかりませんでした。そのため、70°より高緯度ではヘリウム3のレイヤーはすべて空です。極域のレイヤーを作るには、極域または低温の土のヘリウムの測定が必要です。土を加熱する着陸機か、持ち帰った極域の試料による測定です。
2. **緯度は検証されていません。** {{fitN}}か所の着陸地点は、すべて赤道から27°以内にあります。モデルは、ヘリウム3の保持が緯度70°まで緯度によって変わらないと仮定しています。これを検証する試料はありません。
3. **最も有望な場所は試料が採られていません。** 中心値が最も高い場所には、試料がありません。
4. **チタンはイルメナイトの代わりの指標です。** ガラス質でチタンの多い土は、ヘリウムをあまり保持しません。アポロ17号のオレンジ色のガラスはTiO₂が8.6 wt%ありますが、最も細かい粒度区分でも1.1 ppbしかありません [S24]。嫦娥5号の研究では、イルメナイト粒子のガラス質の縁にある気泡にヘリウムが保持されていることがわかりました [S13]。
5. **チタンの地図は同じ土で学習しています。** 着陸地点での誤差はほかの場所より小さいため、セクション5の検証は楽観的です。
6. **成熟度の項がありません。** 新しいクレーターの放出物は、おそらく地図が示すよりヘリウムが少ないはずです。
7. **濃度は埋蔵量ではありません。** 地図は土に含まれているかもしれない量を示すもので、回収や販売ができる量ではありません。シナリオのツール（セクション9と10）は、前提にもとづくシナリオです。
8. **静的な描像です。** モデルは、時間とともにヘリウムが失われる過程をシミュレーションしていません。

### 9. 有望度スコア

有望度スコアは、明示した前提のもとで場所を0から100で順位付けするものです。資源量の推定ではありません。分類された鉱物資源量には、現地での試料採取が必要です。重みはすべて編集でき、リンクに重みが記録されるので、共有した地図を再現できます。

**未検証。** このスコアは、モデルの前提のもとで場所を順位付けするものです。順位付けを検証した測定はまだありません。0.25°の解析セル（約7.6 km）は、おおまかな下調べにしか使えません。

**除外条件。** 次のいずれかに当てはまる場所にはスコアを付けません（そのレイヤーがある場合）。円の中で作業できる部分（傾斜10°以下）が20%未満（この割合がない場合は平均傾斜が15°を超える）、岩が地表の5%を超えて覆っている、レゴリスの厚さが1 m未満（この条件は実際には当てはまりません。モデルの厚さはどこでも2.5 m以上です）。³Heを推定していない場所（緯度70°より高緯度）にもスコアを付けません。ほかの要素は品位の代わりになりません。

**要素。** 各要素は、上下限を設けた線形ランプ `s = clamp((x - x0) / (x1 - x0), 0, 1)` で0から1の数値に換算します。

| 要素 | 入力 | スコア0となる値 | スコア1となる値 | 標準の重み | 理由 |
|---|---|---|---|---|---|
| 品位 | {{model}}の³He中心値（ppb） | 3 ppb | 18 ppb | 35 | 産出量は品位に比例して増えます。18 ppbは実測されたどのバルク土壌よりも高く、それを超える値は外挿です |
| 採掘可能な深さ | min（レゴリスの厚さ、3 m）、モデルによるレゴリス層（Rajšić et al. 2026） [S39] | 1 m | 3 m | 0 | 設計案は3 mまで掘ります [S22, S34]。モデルの厚さはどこでも2.5 m以上なので、この要素はどの場所でも0.75から1になり、場所を区別できません。そのため重みは0です |
| 地形 | 作業可能スコア（円の中で傾斜10°以下の部分の割合。LOLAの237 m画素から算出。30%で0、90%で1）と岩スコア（Diviner の岩の被覆率。0.5%以下で1、2%以上で0）の低いほう [S29, S54] | | | 30 | 豊富でも荒れた場所は有望地ではありません。低いほうのスコアをとることで、平らでも岩の多い場所が高得点にならないようにしています。セル平均で岩が2%を超えるのは、セルのどこかに新しい放出物があるしるしです |
| 近くの実測試料 | ³He入力の品質（かぐやのチタン1、アンサンブルによる補完0.5）× ³Heが実測された最も近い地点までの距離（100 km以内で1、1,500 km以上で0.3まで下がる） | | | 10 | 実測された土から遠い場所や、より粗い補完データの場所は割り引きます。この要素は品位とともに上がりません |
| 地球との通信 | 地球直下点からの経度：80°以内で1、80°から100°で0.5、それ以上で0 | | | 10 | 地球との直接の無線通信なら中継衛星が不要です |
| 日照 | 平均日照率、緯度60°より高緯度でのみ使用 | 40% | 90% | 5 | 赤道付近では日照はどこでも約50%なので、場所の差になりません |

**入力。** 2026-12-20から、地形には軌道から測定した2つのレイヤーを使います。LOLAの237 m画素のうち傾斜10°以下の割合と、Diviner の岩の被覆率（約1 m以上の岩）です [S54]。どちらも0.25°のセル（約7.6 km）の平均で、傾斜の基線474 mでは岩塊や小さなクレーターが見えないため、実際の地面はもっと荒れています。作業可能な割合がない場所では、平均傾斜のセルを使います。日照は緯度60°より高緯度でのみ使います（設計上の扱いです。表を参照）。

そのため極域以外では、バランスの重みは品位35、地形30、近くの実測試料10、地球との通信10となり、比率に直すと41%、35%、12%、12%です。

**組み合わせ。** `Score = 100 × Σ(wᵢ · sᵢ) / Σwᵢ`。その場所に入力レイヤーがある要素だけで計算します。レイヤーがない場合はその要素を除き、重みを再配分し、地点レポートにどの要素が欠けているかを表示します。

**プリセット。**

| プリセット | 品位 | 深さ | 地形 | 近くの実測試料 | 地球との通信 | 日照 |
|---|---|---|---|---|---|---|
| バランス（標準） | 35 | 0 | 30 | 10 | 10 | 5 |
| 品位のみ | 100 | 0 | 0 | 0 | 0 | 0 |
| 安全な着陸 | 25 | 0 | 50 | 10 | 10 | 0 |
| 赤道域の採取機 | 40 | 0 | 35 | 0 | 15 | 0 |

ひな形にしたのは、アルテミスIIIの着陸地域の順位付けに使われた多基準評価法です（Peña-Asensio et al. 2025）[S37]。³Heの品位と工学的な要素を組み合わせた公表済みの手法は見つかりませんでした。

### 10. 採掘シナリオ

この計算機は「この前提のもとで、ここで機械1台がどれだけ生産するか」に答えます。シナリオであって埋蔵量ではなく、予測でもありません。

**標準値。**

| 入力 | 標準値 | 出典 |
|---|---|---|
| 品位 C | その地点での{{model}}の中心値 | セクション2 |
| 掘削深さ d | 3 m | ウィスコンシン大学のMark IIとMark III採掘機 [S34, S35] |
| かさ密度 ρ | 1.66 t/m³ | [S33]。Mark IIの掘削溝（1,258 t/h ÷ (11 m × 3 m × 23 m/h)）と一致 [S34] |
| 掘削速度 R | 100 t/h | Interluneの掘削機の設計目標で、実証されていません [S40] |
| 年間稼働時間 H | 3,942 h（日中のみ、太陽熱） | [S22, S35] |
| 細粒分へのふるい分け | あり：質量の45%と³Heの90%を残す | [S22, S34] |
| 加熱温度 | 700 °C | [S22, S34] |
| 放出率 | 下の曲線から。700 °Cで0.85 | [S22, S43] |
| 捕集と同位体分離 | 0.90 | 仮定。全体の流れがMark IIの産出量を再現するように選択 |
| 熱回収 | 85% | [S22, S34] |
| 熱容量 | 0.78 kJ/(kg·K) | ウィスコンシン大学の加熱装置（157 kg/sを670 K加熱するのに82 MW）から算出 [S22] |
| 電力 | 掘削1トンあたり0.28 kWh | Mark III（1,258 t/hで350 kW）から算出 [S35] |
| 1 kgあたりのリットル数 | 7,430 L/kg | モル質量3.016 g/mol、22.414 L/mol |

**放出曲線**（放出された³Heの累積割合、点の間は直線で結ぶ）：20 °Cで0、500 °Cで0.50、600 °Cで0.70（内挿値、実測ではありません）、700 °Cで0.85、800 °Cで0.95、900 °Cで0.96。実測点は、アポロ11号の土10084で500 °Cまでに約50%、800 °Cまでに約95%（Pepin et al. 1970）[S42]、700 °Cで80%から90%（Gibson 1971）[S43] です。

**計算式。**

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

副産物 k（³He 1 kgあたりに放出される量、kg。アポロ11号の土1種を700 °Cに加熱した場合で、目安にすぎません）[S22]：水素 6,100、ヘリウム4 3,100、水 3,300、一酸化炭素 1,900、二酸化炭素 1,700、メタン 1,600、窒素 500。

**整合性。** Mark IIの入力（1,258 t/h、3,942 h、10 ppb）では、計算機の結果は年約34 kg、年約1 km²、熱約48 GWhとなり、公表値の年33 kgに近くなります [S34, S35]。これは較正であって独立した検証ではありません。捕集率はこれに合うように選んでいます。

**100 t/hの機械1台で得られる量**（日中のみ、標準値）：10 ppbで年約2.7 kg、20 ppbで年約5.4 kg。規模の目安として、発表済みで最大の購入量である年10,000リットルは約1.35 kgです。

**含まれていないもの。** 打ち上げと輸送のコスト、機械の摩耗と修理、夜間の運転、月の砂ぼこり、そして製品を地球へ運ぶためのエネルギーとコスト。機械的な放出（加熱の代わりに粉砕やかき混ぜを使う方法）はモデルに含めていません。ヘリウムを打ち込んだ模擬土では研究室で効果がありましたが、本物の月の土では示されていません [S22]。

### 11. 再現性

- コード（パイプライン、較正データセット、スクリプト）と決定記録は、<https://github.com/no-donut-for-you/lunar-he3> で公開しています。公開するグリッドにはそれぞれ、モデルID（{{model}}）と入力データがマニフェストに記録されています。また、このページには、公開されている入力地図から中心の地図を計算し直すのに必要な計算式、係数、地点の値を載せています。
- {{model}}を計算する前に、そのルールと合格すべき検証を書き留めてコミットしました。結果は、それがどうであれ後から記録しています。以前の版は変更せずにダウンロードできます（セクション13）。
- 係数、入力データ、較正表を変更した場合は、新しいモデル版とし、何をなぜ変えたかを日付付きで記録します。

### 12. この地図を変えうるもの

**独立した検証。** 月の土2か所を当てはめから外し、検証に使いました。³Heは、公表されている⁴Heの量と³He/⁴He比から求めています。

| 地点 | 実測³He（ppb） | 地図の中心値（ppb） | 地図の幅（ppb） | 幅の中か |
|---|---|---|---|---|
| 嫦娥5号（2020年、嵐の大洋）、Li et al. 2023 | 3.74（2.53から4.56） | {{s.ce5.c}} | {{s.ce5.lo}}から{{s.ce5.hi}} | 採点しない |
| 嫦娥5号、Zhang et al. 2024 | 11.2（約10.1から12.3） | {{s.ce5.c}} | {{s.ce5.lo}}から{{s.ce5.hi}} | 採点しない |
| 嫦娥6号（2024年、裏側）、Zhang et al. 2026 | {{s.ce6.m}}（σ_truth {{ce6.sig}}） | {{s.ce6.c}} | {{s.ce6.lo}}から{{s.ce6.hi}} | はい |

嫦娥6号では、地図は実測値{{s.ce6.m}} ppbに対して{{s.ce6.c}} ppbを示し、示している幅の中にあります [S46]。{{prevModel}}はそこを{{p.s.ce6.c}} ppbとしていました。嫦娥5号では、公表された2つの測定値が約3倍食い違っています。3.7 ppb（Li et al. 2023）と11.2 ppb（Zhang et al. 2024）で、どちらも同じ方法で測ったバルク土壌の値ですが、別のスコップで採った試料です [S32, S49]。**このサイト全体での嫦娥5号の数え方。** 1つの地点に、公表された値が2つあります。1回だけ数え、どちらの値が正しいか3つ目の測定で決着がつくまで、幅の中とも外とも採点しません。また、Zhang et al. (2023) が嫦娥5号の土でチタン地図を学習させているため、{{model}}の混じりけのない検証にもなりません。地図の{{s.ce5.c}} ppbは2つの値の間にあります。

**裏側の太陽風。** Zhang et al. (2026) は、嫦娥6号のヘリウムが同じ研究室で測った嫦娥5号の土より約2.5倍少なく、イルメナイトも約2.8倍少ないことを示し、ヘリウムの量はイルメナイトに従うと結論しています [S46, S49]。そのため、{{prevModel}}以降、地図には裏側の太陽風の項がありません。

土の成熟度（Kaguya OMAT）を2つ目の手がかりとして加えても、以前の版で試したときには改善しませんでした。線形の項として加えると、一個抜き交差検証の誤差が悪化しました。若い溶岩平原の高い値は、この点を念頭に置いて読んでください。

**次に地図を変えうるもの。**

- 着陸機の上で土を加熱し、出てくるガスを測る装置。Magna PetraがispaceのランダーにNASAのMSOLO質量分析計を載せる予約をしており（現在はミッション4以降、2029年予定）、NASAの資金によるInterlune社の抽出装置は2028年に商業着陸機で運ぶ予定です [S47, S53]。加熱した土のデータは、放出曲線と捕集係数の検証にもなります（セクション10）。
- 持ち帰った試料の分析によるヘリウム3の値。嫦娥5号と嫦娥6号の土のさらなる分析と、今後のサンプルリターンです。嫦娥7号と嫦娥8号は土を持ち帰りません。
- 実測値が少ない土にもとづいているアポロ12号、14号、15号と、ルナ16号、24号での、さらなるバルク分析。

地図の検証にならないもの：Griffin-1（早くても2027年1月）は南極の近くに着陸します。地図がヘリウム3を推定していない、緯度70°より高緯度の範囲です。また、カメラは軌道上でも、Griffin-1に載るInterlune社のもののようにローバー上でも、チタンと土の成熟度、つまりモデル自身の手がかりを読み取るため、同じ手がかりから作った地図を検証することはできません [S47]。

新しい測定はそれぞれ公開中の地図と比べ、モデルを変更した場合は新しい版とします（セクション11）。

### 13. {{model}}で変わったこと

{{model}}（{{modelDate}}）は{{prevModel}}（{{prevDate}}）に代わる版です。ルールは実行前に書き留めてコミットし、{{prevModel}}と、新しい値で当てはめ直した{{prevModel}}の両方に対して合格すべき検証も同じようにしました（セクション5）。変わった点とその理由は次のとおりです。

- **比べる相手の実測値。** Slyuta et al. (2007) がまとめた値に代えて、地点ごとのバルク土壌の平均（T\*v2）を使います。Slyutaの値は、アポロの6地点とルナ20号ではバルク土壌の平均ではありません。ルナ16号とルナ24号はSlyutaの値のままです。各地点にそれぞれの測定の不確かさを持たせ、{{prevModel}}の誤差も新しい値で計算し直しました（セクション5）。
- **地点間で当てはめた関係式。** He-3 = {{fx.c0}} + {{fx.c1}} × TiO₂。アポロの{{fitSites}}地点の{{fitSoils}}個のバルク土壌で、傾きが地点どうしの差から決まるように当てはめています。地点内の当てはめ（{{fx.r0}} + {{fx.r1}} × TiO₂）は明示した別の関係式で、2つが食い違う場所では推定幅を広げます。
- **新しいチタン地図。** LROC WACとLunar Prospectorを混ぜたものに代えて、かぐやのマルチバンドイメージャによる2つの地図（Yang et al. 2023、Zhang et al. 2023）の平均を使います。どちらもアポロとルナの土で学習させているため、地点での検証は楽観的です（セクション5）。
- **海は低く、高地はほぼ同じ。** 嫦娥6号では、中心値が{{p.s.ce6.c}} ppbから{{s.ce6.c2}} ppbに下がり（実測値{{s.ce6.m}}）、そこの幅（{{s.ce6.lo}}から{{s.ce6.hi}} ppb）は実測値を含むようになりました。幅は全体として狭くなっています。
- **総量はほぼ変わりません。** 中心は{{t.central}} tで、{{prevModel}}では{{p.t.central}} tでした。関係式のあいだの範囲（{{t.rangeLo}}から{{t.rangeHi}} t）とあわせて公開しています。上限の総量は{{p.t.high}} tから{{t.high}} tに下がりました。
- **下限値**は仮定ではなくなり、着陸地点で測られた観測点平均のうち最も低い値（{{floor}} ppb、アポロ16号ステーション11）になりました。
- **変わっていないもの。** 緯度70°より高緯度は空のまま、成熟度の項も太陽風の項もなく、400 mの表側の地図は同じルールで計算し直しています。

**版の比較。**

| | {{model}}（{{modelDate}}） | {{prevModel}}（{{prevDate}}） |
|---|---|---|
| 比べる相手の実測値 | 地点ごとのバルク土壌の平均（T\*v2） | Slyuta et al. (2007) |
| 中心の関係式 | 地点間、{{fx.c0}} + {{fx.c1}} × TiO₂ | チタンのみ、9地点の値で当てはめ |
| チタンの入力 | かぐやのマルチバンドイメージャの平均 | LROC WACとLunar Prospectorの混合 |
| 推定幅 | 中心 ± 1.645 s、下限値{{floor}} ppb | 3つの版のばらつきを一定の幅で広げたもの、下限値{{p.floor}} ppb |
| 緯度70°より高緯度 | すべてのレイヤーで空 | すべてのレイヤーで空 |
| 誤差、一地点抜き、新しい値 | {{looB}} ppb | {{p.loo}} ppb |
| 区間スコア、10の検証、新しい値 | {{score}} | {{p.score}} |
| 嫦娥6号の中心値（実測{{s.ce6.m}}） | {{s.ce6.c2}} ppb、幅{{s.ce6.lo}}から{{s.ce6.hi}} | {{p.s.ce6.c}} ppb、幅{{p.s.ce6.lo}}から{{p.s.ce6.hi}} |
| 静かの海の中央値 | {{med.tranq}} ppb | {{p.med.tranq}} ppb |
| 総量、表層3 m、緯度70°未満（下限、中心、上限） | {{t.low}}、{{t.central}}、{{t.high}} t | {{p.t.low}}、{{p.t.central}}、{{p.t.high}} t |
| ファイル | [downloads/lha-1.3](/downloads/lha-1.3/SHA256SUMS) | [downloads/lha-1.2](/downloads/lha-1.2/SHA256SUMS)と[downloads/lha-1.1](/downloads/lha-1.1/SHA256SUMS)、変更せずに保存 |

予測のスコアボードは、登録したときの値のまま固定しています。現在の地図と前の地図は、比較のためにその横に表示しているだけです。

## 出典

- **S1** Crawford, I. A. (2015). Lunar resources: a review. *Progress in Physical Geography* 39(2), 137 to 167. <https://doi.org/10.1177/0309133314567585>（プレプリント <https://arxiv.org/abs/1410.6865>）
- **S2** Fegley, B. and Swindle, T. D. (1993). Lunar volatiles: implications for lunar resource utilization. In *Resources of Near-Earth Space*, University of Arizona Press. S1を通じて引用。
- **S4** Wittenberg, L. J., Santarius, J. F. and Kulcinski, G. L. (1986). Lunar source of ³He for commercial fusion power. *Fusion Technology* 10, 167 to 178. <https://doi.org/10.13182/FST86-A24972>
- **S5** Fa, W. and Jin, Y.-Q. (2007). Quantitative estimation of helium-3 spatial distribution in the lunar regolith layer. *Icarus* 190, 15 to 23. <https://doi.org/10.1016/j.icarus.2007.03.014>
- **S6** Fa, W. and Jin, Y.-Q. (2010). Global inventory of helium-3 in lunar regolith estimated by multi-channel microwave radiometer on Chang'E-1. *Chinese Science Bulletin* 55, 4005 to 4009. <https://doi.org/10.1007/s11434-010-4198-9>
- **S7** Johnson, J. R., Swindle, T. D. and Lucey, P. G. (1999). Estimated solar wind-implanted helium-3 distribution on the Moon. *Geophysical Research Letters* 26(3), 385 to 388. <https://doi.org/10.1029/1998GL900305>
- **S44** Hapgood, M. A. (2007). Modelling long-term trends in lunar exposure to the Earth's plasmasheet. *Annales Geophysicae* 25, 2037 to 2044. <https://doi.org/10.5194/angeo-25-2037-2007>
- **S45** Williams, J.-P., Paige, D. A., Greenhagen, B. T. and Sefton-Nash, E. (2017). The global surface temperatures of the Moon as measured by the Diviner Lunar Radiometer Experiment. *Icarus* 283, 300 to 325. <https://doi.org/10.1016/j.icarus.2016.08.012>
- **S8** NASA Science (2008). The Moon and the magnetotail（「通過に約6日かかる」。モデルはHapgoodの4.5日を使います。ステップ2を参照）。<https://science.nasa.gov/science-news/science-at-nasa/2008/17apr_magnetotail>
- **S12** NASA JPL, PIA00302, Nearside of Earth's Moon as seen by Clementine（海は表面の約16%を覆う）。<https://www.jpl.nasa.gov/images/pia00302-nearside-of-earths-moon-as-seen-by-the-clementine-spacecraft>
- **S13** Li et al. (2022). Taking advantage of glass: capturing and retaining the helium gas on the Moon. *Materials Futures* 1, 035101. <https://doi.org/10.1088/2752-5724/ac74af>. 嫦娥5号のイルメナイト中のヘリウム気泡。報道：中国科学院（2026-07-24）、<https://english.cas.cn/newsroom/cas-in-media/202607/t20260729_1179339.shtml>
- **S14** Maybell QuantumとInterluneの供給契約。The Quantum Insider, 2025-05-08. <https://thequantuminsider.com/2025/05/08/maybell-quantum-secures-helium-3-supply-from-interlune-for-scalable-cryogenics/>。希釈冷凍機は1台あたり約5から40リットルを保持（PostQuantum, 2026-05-23）、<https://postquantum.com/building-quantum-computers/quantum-cryogenic-infrastructure-helium3/>
- **S22** Olson, A. D. S. (2021). Lunar helium-3: mining concepts, extraction research, and potential ISRU synergies. AIAA ASCEND 2021, NASA KSC. <https://ntrs.nasa.gov/citations/20210022801>（土10084についてはHintenberger et al. 1970を、温度による放出についてはPepin et al. 1970を引用）
- **S23** Slyuta, E. N., Abdrakhimov, A. M. and Galimov, E. M. (2007). The estimation of helium-3 probable reserves in lunar regolith. LPSC XXXVIII, abstract 2175. <https://www.lpi.usra.edu/meetings/lpsc2007/pdf/2175.pdf>
- **S24** Shukla, S., Tolpekin, V., Kumar, S. and Stein, A. (2020). *Remote Sensing* 12, 3350. <https://doi.org/10.3390/rs12203350>
- **S25** Ding, C. et al. (2023). *IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing* 16, 2764 to 2776. <https://doi.org/10.1109/JSTARS.2023.3253499>
- **S26** Sato, H. et al. (2017). Lunar mare TiO₂ abundances estimated from UV/Vis reflectance. *Icarus* 296, 216 to 238. <https://doi.org/10.1016/j.icarus.2017.06.013>
- **S27** Lemelin, M. et al. (2016). Kaguya Multiband Imager mineral maps (FeO, optical maturity), 4 pixels per degree. LPSC 47, abstract 2994. USGS Astrogeologyで公開：<https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/index.html>。関連論文：Lemelin, M. et al. (2019), *Planetary and Space Science* 165, 230 to 243, <https://doi.org/10.1016/j.pss.2018.10.003>
- **S28** Prettyman, T. H. et al. (2006). Elemental composition of the lunar surface: analysis of gamma ray spectroscopy data from Lunar Prospector. *Journal of Geophysical Research* 111, E12007. <https://doi.org/10.1029/2005JE002656>。データ：PDS Geosciences Node（USGSによるGIS変換）、<https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html>
- **S29** Smith, D. E. et al. (2010). LOLA gridded data records, LRO-L-LOLA-4-GDR-V1.0. PDS Geosciences Node. <https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/>
- **S30** Speyerer, E. J. et al. (2011). LROC WAC global morphology mosaic. PDS Imaging Node. <https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/BDR/WAC_GLOBAL/>
- **S31** Mazarico, E. et al. (2011). Illumination conditions of the lunar polar regions using LOLA topography. *Icarus* 211, 1066 to 1081. <https://doi.org/10.1016/j.icarus.2010.10.030>。データ：<https://pgda.gsfc.nasa.gov/products/69>
- **S32** Li, J., Li, Z., Huang, Z. et al. (2023). Weak influence of the secondary surface processes on the regolith of Chang'E-5 landing site. *Communications Earth & Environment* 4, 278. <https://doi.org/10.1038/s43247-023-00937-9>. ³He/⁴He比は (4.02 ± 0.11) × 10⁻⁴。土壌全体の³Heは3.74 ppb（2.53から4.56）で、3つの土壌全体試料からSupplementary Data 1をもとに私たちが計算しました。
- **S33** Carrier, W. D., Olhoeft, G. R. and Mendell, W. (1991). Physical properties of the lunar surface. In *Lunar Sourcebook*, Cambridge University Press.
- **S34** Sviatoslavsky, I. N. (1992). Lunar He-3 mining: improvements on the design of the UW Mark II lunar miner. WCSAR-TR-AR3-9201-2, University of Wisconsin. <https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/wcsar9201-2.pdf>
- **S35** Gajda, M. E. (2006). A lunar volatiles miner. M.S. thesis, UWFDM-1304, University of Wisconsin. <https://fti.neep.wisc.edu/fti.neep.wisc.edu/pdf/fdm1304.pdf>
- **S37** Peña-Asensio, E., Neira-Acosta, A.-S. and Sánchez-Lozano, J. M. (2025). Evaluating potential landing sites for the Artemis III mission using a multi-criteria decision making approach. *Acta Astronautica* 226, 469 to 478. <https://doi.org/10.1016/j.actaastro.2024.10.049>（プレプリント <https://arxiv.org/abs/2406.19863>）
- **S39** Rajšić, A. et al. (2026). New constraints on the spatial and temporal evolution of the lunar surface regolith. *Planetary Science Journal* 7, 166. <https://doi.org/10.3847/PSJ/ae7a6f>。コードとデータ：<https://github.com/mattjsquared/lunar-surface-regolith>
- **S40** InterluneとVermeerによる実物大の掘削機の試作機。1時間あたり100 tのレゴリスを処理する設計（企業の発表、2025年）。<https://www.equipmentworld.com/technology/article/15746296/vermeer-helps-build-interlune-lunar-excavator-to-harvest-helium3>
- **S42** Pepin, R. O. et al. (1970). Rare gases in Apollo 11 lunar material. S22を通じて引用。
- **S43** Gibson, E. K. (1971). S34を通じて引用。
- **S46** Zhang, X.-H., Su, F., Li, Y.-J. et al. (2026). Deeper solar wind penetration on the Moon's farside from noble gas records. *Nature Geoscience* 19, 887 to 892. <https://doi.org/10.1038/s41561-026-02042-w>. 嫦娥6号のレゴリス：³Heは4.42 ppb（2.69から5.99）で、公表された⁴Heと³He/⁴He比から私たちが計算しました。嫦娥6号の⁴Heは嫦娥5号より約2.5倍、イルメナイトは約2.8倍少ない。
- **S47** Interluneの観測機器：Astrobotic Griffin-1に載るAstrolab FLIPローバーのマルチスペクトルカメラ（Astrolab, 2025-08-05）, <https://www.astrolab.space/2025/08/05/interlune-to-fly-multispectral-camera-on-astrolab-flip-rover-to-measure-helium-3-on-the-moon/> ; NASAの資金による、2028年の商業着陸機に載る観測機器（Interlune, 2026-05-04）, <https://www.interlune.space/press-release/interlune-awarded-6-9-million-contract-from-nasa-for-lunar-resource-development>. Griffin-1：早くても2027年1月（NASAとVoyager、2026年末。Wikipedia、2026-12-19閲覧。Astrobotic社の最新の更新は2025-10-24で、2026年7月の打ち上げ時期を示していました）、<https://en.wikipedia.org/wiki/Griffin_Mission_One>
- **S49** Zhang, X., Su, F., Avice, G., Stuart, F. M. et al. (2024). Presence of non-solar derived krypton and xenon unveiled by Chang'e-5 lunar soils. *Earth and Planetary Science Letters* 637, 118725. <https://doi.org/10.1016/j.epsl.2024.118725>. スコップで採った嫦娥5号の土の9つの部分試料：³Heは11.2 ppbで、⁴He (19.85 ± 2.1) × 10⁻² cm³ STP/gと³He/⁴He (4.20 ± 0.02) × 10⁻⁴から私たちが計算しました。
- **S50** Heber, V. S. et al. (2009). Noble gas composition of the solar wind as collected by the Genesis mission. *Geochimica et Cosmochimica Acta* 73, 7414 to 7432. <https://doi.org/10.1016/j.gca.2009.09.013>. 太陽風の³He/⁴He (4.64 ± 0.09) × 10⁻⁴。
- **S51** Li, C. et al. (2022). *National Science Review* 9, nwab188. <https://doi.org/10.1093/nsr/nwab188>. 嫦娥5号の土壌全体のTiO₂は約5.0 wt%（XRF、表1）。
- **S52** Li, C. et al. (2024). *National Science Review* 11, nwae328. <https://doi.org/10.1093/nsr/nwae328>. 嫦娥6号のスコップ採取の土のTiO₂は2.7 wt%（表2）。現地の玄武岩は5.08 wt%。
- **S53** ispace 2026年度第1四半期決算説明会（2026-08-12）：Magna Petraの搭載物はミッション3（現在は2028年）からミッション4以降（2029年）に移りました。<https://stockanalysis.com/quote/tyo/9348/transcripts/669940-q1-26-27/>
- **S54** Bandfield, J. L. et al. (2011). Lunar surface rock abundance and regolith fines temperatures derived from LRO Diviner Radiometer data. *Journal of Geophysical Research* 116, E00H02. https://doi.org/10.1029/2011JE003866. Data: Diviner rock abundance, DGDR_RA_AVG_CYL_128, PDS Geosciences Node, with the local-slope correction of Bandfield et al. (2016).
- **S55** Yang, C. et al. (2023). *Nature Communications* 14, 7554. Kaguya Multiband Imager element maps by deep learning. <https://doi.org/10.1038/s41467-023-43358-0>。使用したTiO₂地図：嫦娥5号の土を含まない版、figshare <https://doi.org/10.6084/m9.figshare.24081438>
- **S56** Zhang, L. et al. (2023). *Icarus* 397, 115505. <https://doi.org/10.1016/j.icarus.2023.115505>。かぐやのマルチバンドイメージャによるTiO₂地図で、アポロ、ルナ、嫦娥5号の土で較正されています。データ：<https://doi.org/10.5281/zenodo.7264329>
- **S57** Eugster, O. et al. (1975). Proceedings of the 6th Lunar Science Conference, 1989 to 2007. ルナ20号のバルク土壌、分析1回：³Heは2.33 ppb。
- **S58** Helunarの試料ごとの較正データセット（2026）：32本の論文にある106試料の、公表された685回のヘリウム分析。観測点、転記、補正を含み、<https://github.com/no-donut-for-you/lunar-he3> のdata/calibration/にあります。土の化学組成はHandbook of Lunar Soils（Morris et al. 1983, JSC 19069）から、<https://www.lpi.usra.edu/lunar/samples/LunarSoils.pdf>

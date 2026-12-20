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

月全体のヘリウム3を測った人はいません。地図の調整には、アポロとルナの9か所の着陸地点で得られた分析値を使っており、そのすべてが地球に面した側にあります。嫦娥5号と嫦娥6号の土も測定されていますが、その値はまだ私たちの当てはめに入っていません。それ以外の場所はすべて推定です。

私たちのモデル{{model}}は、1つの手がかり、つまり軌道上から地図化されたチタンからヘリウム3を読み取ります。チタンを含む鉱物イルメナイトに富む土ほど、ヘリウムをよく保持します。前の版の{{prevModel}}は、2つ目の手がかりとしてその場所が受ける太陽風の量を加えており、そのため月の裏側のヘリウムが表側より多くなっていました。試料はこれを一度も裏付けておらず、これまでに測定された唯一の裏側の土（嫦娥6号）は、イルメナイトの量に見合ったヘリウムを含んでいます。そのため、その版は現在、別版として、また推定幅の中にだけ残しています。

モデルの調整に使わなかった地点では、約{{looB1}} ppbの誤差を見込んでください。嫦娥6号の土は測定されていますが当てはめには使っておらず、そこでは地図が実測値の約{{s.ce6.ratio}}倍を示します。嫦娥5号では公表された2つの測定値が食い違っており（3.7 ppbと11.2 ppb）、地図の{{s.ce5.c}} ppbはその間にあります。地図の幅は{{fitN}}か所の較正地点から作っています。各着陸地点を順に当てはめから外す公平な検証では、着陸地点{{cov.calN}}か所中{{cov.cal}}か所、独立した地点{{cov.indN}}か所中{{cov.ind}}か所が幅の中に入りました（嫦娥5号は2つの測定値の範囲として1回だけ数え、幅の中。嫦娥6号は幅の外）。幅の下限が{{floor}} ppbを下回ることはありません。これは私たちが仮定した値です。緯度70°より高緯度では、地図は何も表示しません。

## 技術的な説明

### 1. 地図にしている量

| 量 | 記号 | 単位 |
|---|---|---|
| よく混ざった上部レゴリス中の³He濃度 | C | 質量比のppb（ng/g） |
| 推定幅の下限と上限 | C_low, C_high | 質量比のppb |
| 品質コード（チタンの出典） | Q | 0, 1（70°より高緯度は空） |
| 別版A（太陽風フルエンスを含む） | C_A | 質量比のppb |
| 深さ3 mまでの単位面積あたりの³He | I | g/m²（1 g/m² = 1 t/km²） |
| ある領域の総量 | M = Σ I · A_cell | トン |

### 2. モデル{{model}}

LHA-1は、Fa and Jin (2007) [S5] とJohnson et al. (1999) [S7] の構成から出発しました。³HeはTiO₂に比例して直線的に増え、その場所が受ける太陽風フルエンスに比例します。Fa and Jinの元の係数は公開されていないため、LHA-1は公開・公表された地点の値 [S23] で独自に係数を当てはめています。その際、各試料地点で地図自身が読み取るTiO₂を使っているので、以下の統計値は公開している地図そのものを表します。バージョン1.2からは、フルエンス項を含まない当てはめ（B）を中心の地図としています。フルエンスを含む版（A）は、明示した別版として、また推定幅の一部として残しています（セクション13）。

**ステップ1. チタン、T（wt%）。** 1度あたり16ピクセルに平均化したLROC WACのTiO₂ [S26] と、Lunar Prospectorのガンマ線分光計によるTiO₂（Prettyman et al. 2006）[S28] を混ぜ合わせて使います。2 wt%未満ではWACのプロダクトは仮の値しか示さないため（制作者は、この検出限界未満の変動は実際の存在量と一致しないと述べています）、2.5 wt%以上ではWACだけ、1.5 wt%以下ではLunar Prospectorだけを使い、その間は線形に混ぜます。境目が見えないよう、混ぜる割合は軽くなめらかにしています。緯度68°から70°にかけてLunar Prospectorへ移行します。下限は0.3 wt%です。各セルには品質コードを付けます。0 = 主にWAC、1 = 主にLunar Prospector（WACが検出限界付近または未満）。緯度70°より高緯度では、品質コードを含むすべてのヘリウム3レイヤーが空です。

**ステップ2. 正規化太陽風フルエンス、Fn（0から1）。別版Aだけが使います。** λを緯度、pを地球直下点を通る経線からの経度方向の角距離（0からπ、ラジアン）とします。Shukla et al. (2020, 式4) [S5, S24] が書き下したFa and Jin (2007) にしたがうと、1朔望月の太陽高度で重み付けしたフラックスのうち、磁気圏尾部の中で失われない割合はg(p)/2です。

```
g(p) = 2 + sin(p - fπ) - sin(p + fπ)    if p <= π(0.5 - f)
g(p) = 1 + sin(p - fπ)                  if π(0.5 - f) < p <= π(0.5 + f)
g(p) = 2                                if p > π(0.5 + f)
Fn   = cos(λ) · (2 - s · (2 - g(p))) / 2
```

- f = 4.5 / 29.53 = 0.152：月は1朔望月のうち満月の前後約4.5日間、地球の磁気圏尾部の中にいます（Hapgood 2007）[S44]。公表されている通過時間は約4から6日です（NASAは約6日としています [S8]）。4.5日はHapgoodの値で、Shukla et al. (2020) はfを0.14から0.27の範囲で試しています [S24]。
- s = 0.77：月が磁気圏尾部の中にいる間に尾部がさえぎるフラックスの割合です（私たちが導いた値で、Hapgoodの数値ではありません）。尾部の中でも、月は約108時間のうち約25時間はプラズマシートにさらされます（Hapgood 2007では月に10から40時間）[S44]。
- 除外される日は、太陽が月の表側の中心の高い位置にある日です。そのため、太陽高度で重み付けした合計では大きく効きます。結果として、Fnは表側の中心で0.65、裏側の赤道で1.00になります。

試料では、この遮蔽の強さを制約できません。Aについてsを0（遮蔽なし）から1（完全な遮蔽）まで変えて当てはめ直すと、一個抜き交差検証（leave-one-out）の誤差は2.68から3.67 ppbとなり、遮蔽がまったくない場合が最もよくなります。フルエンス項のないBは、さらによい結果になります（{{looB}} ppb）。そのため{{model}}ではBを中心の地図としています。Aではs = 0.77を採用しています。磁気圏尾部の物理から、ある程度の遮蔽は避けられないからです。嫦娥6号の土は、裏側の余分なフルエンスに反する2つ目の手がかりです。Zhang et al. (2026) によると、そのヘリウムは同じ研究室で測った嫦娥5号の土より約2.5倍少なく、イルメナイトの少なさ（約2.8倍）と見合っており、モデルが裏側に与える余分な太陽風とは合いません（セクション12）[S46, S49]。

**ステップ3. 濃度（中心値、較正B）。**

```
C = {{fx.B0}} + {{fx.B1}} · T
```

Bには緯度やフルエンスの項がありません。ヘリウム3の保持が、緯度26°（最も高緯度の試料地点であるアポロ15号）から70°までの間で、緯度とともに下がらないと仮定しています。これを検証する試料はありません。別版Aはcos（緯度）に比例して下がり、緯度60°から70°の間ではBがAの約2倍を示します（セクション8）。

**ステップ4. 推定幅に使う2つの別版。**

| 版 | 式 | 根拠 |
|---|---|---|
| B、{{model}}（中心） | {{fx.B0}} + {{fx.B1}}·T | 地図のTiO₂を使い{{fitN}}地点の値で当てはめ [S23] |
| A、フルエンスあり（{{prevModel}}の中心） | ({{fx.A0}} + {{fx.A1}}·T) · Fn / {{fx.fRef}} | 同じ{{fitN}}地点。{{fx.fRef}}はアポロ6地点のFnの平均値。独自のレイヤーhe3_alt_aとして公開 |
| C、Ding et al. 2023 | 1.379 + 1.072·T | アポロ12、14、15、16、17号の土で公表された当てはめ、R² = 0.81 [S25] |

**ステップ5. 推定幅。** 各セルで次のように計算します。

```
w      = {{w}} ppb + 1 ppb × L   (L = Lunar Prospector share of the TiO₂ blend, 0 to 1)
C_low  = min(A, max({{floor}}, min(A, B, C) - w))
C_high = max(A, B, C) + w
```

{{w}} ppbは、{{fitN}}地点における2つの一個抜き交差検証の誤差の二乗平均平方根のうち、大きいほうです（A {{looA}} ppb、B {{looB}} ppb、セクション5）。そのため、中心の版が変わっても推定幅は狭くなりません。追加分（Lunar Prospectorだけを使う場所では1 ppbまるごと）は、Lunar Prospectorのチタンが粗い（約60 km）ことを反映しています。Lは混ぜたTiO₂に占めるLunar Prospectorの割合（0から1）です。下限は常にAを含みます。

**下限値の{{floor}} ppbは仮定です。** これがなければ、高地の大部分で下限が0 ppbになります。そのような値を示した月の土はありません。{{floor}} ppbは、較正データの中で最も低い地点の値（アポロ16号、1.4 ppb）に、私たちが見つけた中で最も低い「1回の土壌全体分析とその地点の平均との比」（嫦娥5号、3.74 ppbに対して2.53、Li et al. 2023）を掛けた値です [S23, S32]。測定値ではありません。地図化した面積の{{floorArea}}%で下限がこの値になり、下限の総量の{{floorShare}}%をこの下限値が占めます（セクション4）。代わりに嫦娥5号の2つの研究の平均を使うと{{floorAlt}} ppbとなり、下限の総量は{{t.low}} tから{{t.lowFloorAlt}} tに下がります。検証地点の1つである嫦娥6号も、比べた比の1つです。

**ステップ6. 成熟度。** Fa and Jin (2007) とJohnson et al. (1999) は土の成熟度を含めています。私たちが使える公表された係数がなかったため、{{model}}では成熟度を除いています。光学的成熟度（OMAT）の地図は、参考用の別レイヤーとしてのみ表示しています。

**ステップ7. フラグ。**
- 18 ppbを超える値は外挿として表示します。私たちが見つけた土壌全体の最高値は17.9 ppbです（アポロ11号の土10084の1回の分析）[S22]。値の切り捨ては行いません。18 ppbを超えるのは、ごく小さな数か所（地図化した面積の約{{over.share}}%）だけです。最も高いのは{{over.lat}}、{{over.lon}}付近の約{{over.max}} ppbです。緯度60°より高緯度で15 wt%を超えるWACのチタン値は、データ処理による見かけ上の値（アーティファクト）として除いています。チタン地図の制作者が、高緯度の異常値を信用しないよう注意しているためです。
- 緯度70°より高緯度では、グリッド、GeoTIFF、地図タイル、ダウンロードのすべてで、ヘリウム3のレイヤーはすべて空です。そこには試料がなく、WACのチタン地図は70°までしかなく、非常に低温の極域の土がヘリウムを余分に保持するかどうかは誰にもわかりません（セクション8）。総量は緯度70°未満の月についての値です。

### 3. 入力データ

解析グリッドは0.25°（1440 × 720セル）の正距円筒図法で、半径1,737.4 kmのIAUの月球体を基準とし、経度は東を正として-180°から180°です。1セルは赤道で約7.6 kmです。表示用の地図は、同じモデルを1度あたり16ピクセル（約1.9 km）で描いています。

| 入力 | データセット | 元の解像度と範囲 | クレジット |
|---|---|---|---|
| TiO₂ wt%（2.5 wt%以上では単独、1.5から2.5 wt%では混合） | LROC WAC TiO₂ (Sato et al. 2017) [S26]. <https://pds.lroc.im-ldi.com/data/LRO-L-LROC-5-RDR-V1.0/LROLRC_2001/DATA/SDP/WAC_TIO2/> | 400 m、南緯70°から北緯70°。15 wt%を超える値は制作者により信頼性が低いとされています | NASA/GSFC/Arizona State University |
| TiO₂ wt%（1.5 wt%以下では単独、1.5から2.5 wt%では混合） | Lunar Prospector gamma ray spectrometer TiO₂ (Prettyman et al. 2006) [S28]. <https://pds-geosciences.wustl.edu/missions/lunarp/reduced_special.html> | 2°（約60 km）、全球 | NASA/LANL Lunar Prospector GRS team |
| FeOと成熟度（参考レイヤー） | Kaguya Multiband Imager FeO and optical maturity (Lemelin et al.) [S27]. <https://asc-pds-services.s3.us-west-2.amazonaws.com/mosaic/Lunar_MI_mineral_maps/4ppd/> | 0.25°、南緯50°から北緯50° | JAXA/SELENE（かぐや）、USGS Astrogeologyが提供 |
| 背景画像 | LROC WAC global mosaic、1度あたり64ピクセル [S30] | 約474 m、全球 | NASA/GSFC/Arizona State University |
| 標高、傾斜 | LOLA gridded data record LDEM_64 [S29] | 約474 m、全球 | NASA/GSFC LOLA Science Team |
| 日照、永久影 | LOLAの平均日照率と永久影の地図 (Mazarico et al. 2011) [S31]. <https://imbrium.mit.edu/EXTRAS/ILLUMINATION/> | 元データ240 m、約950 mに平均化、緯度65°より極側 | NASA/GSFC |
| 温度 | Diviner bolometric maximum and minimum (Williams et al. 2017) [S45] | 0.5°、全球 | NASA/GSFC/UCLA |
| 較正値 | 各地点の³He値（セクション5） | 点 | セクション5を参照 |

**表側の詳細版（he3_fine）。** 2つ目のヘリウム3地図は、同じモデル（{{model}}、係数も同じで当てはめ直していません）を使い、WACのチタンを0.25°に平均せず、本来の約400 m（1/76°）の画素のまま使います。範囲は南緯60°から北緯60°、西経90°から東経90°で、月の企業が注目する表側の海を含みます。海だけを切り出すマスクはないため、この範囲内の高地も計算しています。そこを拡大すると、アトラスはこの地図を表示します。レポートと候補地の絞り込みの数値は、引き続き0.25°グリッドから求めています。0.25°のセルに平均し直すと、99.99%のセルで公開グリッドとの差が0.25 ppb以内に収まります。公開ファイルには含まれていません。限界は次のとおりです。

- 不確かさは小さくなっていません。幅は{{model}}と同じ（{{w}} ppbに版A、B、Cのばらつきを加え、{{floor}} ppbの下限値を設けたもの）で、{{fitN}}地点で当てはめています。400 mの画素に400 mの精度があるわけではありません。
- 当てはめには0.25°のセルで平均したチタンを使いました。それを400 mの画素に使うのは、ヘリウム3がどちらの尺度でも同じようにチタンに従うと仮定することになり、まだ何も検証していません。
- 2 wt%未満のWACチタンは、作成者による1 wt%の仮の値です。WACが混合の主となる場所では、そうした画素は1 wt%になります。
- 成熟度の項がないため、ヘリウムが少ない新しいクレーターも低く評価されません。400 mでは、7.6 kmのときより影響が大きくなります。
- 18 ppbを超える値は、主地図と同じく外挿です。1つだけ明るい画素は、豊富な土よりもチタン地図の誤りである可能性が高いです。
- 嫦娥5号と嫦娥6号での検証はそのまま当てはまります（嫦娥6号では、地図は測定値の約{{s.ce6.ratio}}倍を示します）。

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
| 静かの海 | {{med.tranq}} | アポロ11号：15.1 [S23] |
| 嵐の大洋西部 | {{med.proc}} | 嫦娥5号：3.7と11.2、2つの研究 [S32, S49] |
| 裏側の高地 | {{med.far}} | なし |

緯度70°未満の月の、深さ3 mまでの総量（下限・中心・上限のレイヤーをそれぞれ合計）：下限約{{t.low}} t、中心約{{t.central}} t、上限約{{t.high}} t。別版Aでは約{{t.altA}} tです。比較として、Fa and Jin (2007) は月全体で約65万 tとしています [S5]。70°より高緯度では地図に推定がないため、そこの総量は示しません。

- 中心の総量の約{{highland}}%は、チタンの少ないセル（品質コード1、主に高地）にあります。そこでの値は主に、{{fitN}}地点による当てはめの切片で決まります。切片を一個抜き交差検証の範囲で動かすと、総量は{{t.icptLow}}から{{t.icptHigh}} tになります。
- 下限の総量は{{floor}} ppbの下限値に左右されます（セクション2、ステップ5）。下限の総量の{{floorShare}}%をこの値が占めます。下限値がなければ下限の総量は約{{t.lowNoFloor}} t、別案の{{floorAlt}} ppbでは約{{t.lowFloorAlt}} tです。

総量を変える選択：
- 深さによって変わる密度（Carrierの分布）を使うと、深さ3 mまでの柱1 m²あたりは4,980 kgではなく5,440 kgとなり、約9%多くなります [S33]。
- レゴリス全体は3 mより厚く、海で約4から8 m（4.4から8.1 m）、高地で約10 m [S23]、あるいは2026年のクレーターにもとづく地図では約4 mと6 m [S39] です。全層を数えると総量は増え、特に高地で大きく増えます。

公表されている月全体の総量に約4倍の開きがあるのはこのためです（セクション7）。アトラスは深さ3 mまでの総量だけを示し、そのことを明記しています。

### 5. 較正と検証

**データ。** アポロとルナの各地点について、Slyuta et al. (2007) [S23] がまとめた「最も代表的な」土壌全体の³He値を使います。Slyuta et al.はこれらを強く結合した（打ち込まれた）³Heの値としています。これは過去の分析研究から彼らが選んだ値であり、新たな測定ではありません。チタンは、各着陸地点のまわりの細かい3 × 3セル（0.0625°、全体で約6 km四方）で地図が読み取る平均値です。この表と12節の地図の値は、その地点でのモデルの値です。ダウンロードできるhe3.tifの0.25°セル1つはより広い範囲を平均するため、最大で約1 ppb異なることがあります（アポロ11号：そのセルでは{{a11.cell}} ppb、この表では{{s.a11.c}}）。4節の地域ごとの中央値（静かの海 {{med.tranq}} ppb）は、さらに広い範囲を使う3つ目の値です。

**{{fitN}}地点との比較（{{model}}、公開版、{{fitN}}地点すべてで当てはめ）。**

| 地点 | ³He実測値（ppb） | 地図の中心値（ppb） | 地図の幅（ppb） | 地図のTiO₂（wt%） | 幅の内側か |
|---|---|---|---|---|---|
| アポロ11号 | 15.1 | {{s.a11.c}} | {{s.a11.lo}}から{{s.a11.hi}} | {{s.a11.ti}} | はい、幅のいちばん上 |
| アポロ12号 | 7.1 | {{s.a12.c}} | {{s.a12.lo}}から{{s.a12.hi}} | {{s.a12.ti}} | はい |
| アポロ14号 | 5.7 | {{s.a14.c}} | {{s.a14.lo}}から{{s.a14.hi}} | {{s.a14.ti}} | はい |
| アポロ15号 | 4.4 | {{s.a15.c}} | {{s.a15.lo}}から{{s.a15.hi}} | {{s.a15.ti}} | はい |
| アポロ16号 | 1.4 | {{s.a16.c}} | {{s.a16.lo}}から{{s.a16.hi}} | {{s.a16.ti}} | はい |
| アポロ17号 | 8.0 | {{s.a17.c}} | {{s.a17.lo}}から{{s.a17.hi}} | {{s.a17.ti}} | はい |
| ルナ16号 | 7.9 | {{s.l16.c}} | {{s.l16.lo}}から{{s.l16.hi}} | {{s.l16.ti}} | はい |
| ルナ20号 | 3.1 | {{s.l20.c}} | {{s.l20.lo}}から{{s.l20.hi}} | {{s.l20.ti}} | はい |
| ルナ24号 | 3.4 | {{s.l24.c}} | {{s.l24.lo}}から{{s.l24.hi}} | {{s.l24.ti}} | はい |

構成上、これらは幅の中に入ります。幅はこれらと同じ地点から作っているからです。公平な検証は、下の一個抜き交差検証です。

アポロ11号：Slyutaの15.1 ppbは、土10084の11回の土壌全体分析の平均（11.8 ppb、範囲9.2から17.9）より高い値です [S22]。11.8と比べれば、地図はより近くなります。

**当てはめの統計（9地点、地図のTiO₂）。**

| 版 | R² | RMSE | 一個抜き交差検証のRMSE |
|---|---|---|---|
| B、{{model}}（中心） | {{r2B}} | {{rmseB}} ppb | {{looB}} ppb |
| A、フルエンスあり（別版） | {{r2A}} | {{rmseA}} ppb | {{looA}} ppb |
| C、Ding 2023（ここでは当てはめていない） | 0.65 | 2.26 ppb | |

**公開している幅の一個抜き交差検証。** 各着陸地点を、残りの8地点への当てはめで予測します。その際、係数と幅も当てはめ直します。嫦娥5号と嫦娥6号は一度も当てはめに使いません。着陸地点{{cov.calN}}か所中{{cov.cal}}か所、独立した地点{{cov.indN}}か所中{{cov.ind}}か所が幅の中に入りました（嫦娥5号は、公表された2つの値の範囲である3.7から11.2 ppbとして1回だけ数えます。2つの別々の値として数えると{{cov12.indN}}中{{cov12.ind}}）。平均区間スコア（Gneiting and Raftery 2007。幅に、外れた分の20倍を加えたもので、低いほどよい）は{{score}}で、同じ検証での{{prevModel}}は{{p.score}}です（嫦娥5号を2回数えると{{score12}}と{{p.score12}}）。実行前に、どちらのルールも書き留めていました。{{model}}が{{prevModel}}に代わるのは、スコアが悪くならず、{{fitN}}地点すべてを公開する幅の中に保つ場合だけです。

**わかりやすく言うと。**
- モデルの調整に使わなかった地点での誤差は約{{looB1}} ppbです（一個抜き交差検証（leave-one-out）の誤差）。推定幅は、当てはめた2つの版のうち大きいほうの誤差である{{w}} ppbだけ広げています。
- {{fitN}}地点で、地図は平均約{{rmseB}} ppbずれています。アポロ11号では低すぎ（実測値は示している幅の中の、いちばん上にあります）、ルナ24号では高すぎます（実測値の約{{s.l24.ratio}}倍）。
- 独立した地点である嫦娥6号では、地図は実測値の約{{s.ce6.ratio}}倍を示します。嫦娥5号では公表された2つの測定値が食い違っており、地図はその間にあります（セクション12）。
- 当てはめは{{fitN}}点で行っています。9点では、これだけ多くの選択を含むモデルを確定することはできません。
- これらの地点では、フルエンス項を含むモデル（A）はチタンだけのモデル（B）より当てはまりが悪くなります。{{model}}からは中心の地図をBとしています。Aは推定幅の中と独自のレイヤーとして残しています。磁気圏尾部の物理からは、なおある程度の遮蔽が起こるはずだからです。
- 9地点はすべて月の表側の低緯度から中緯度にあり、大部分は海にあります。月の裏側や極域を較正するものは何もありません。
- 地図は7.6 kmのセルの平均を、1か所で採取された数グラムと比べています。
- 土壌全体の値には、粒径による大きな違いが隠れています。ヘリウムの大部分は100 µmより細かい粒子にあります。アポロ17号のある土では、³Heは最も細かい粒度区分の8.8 ppbから、粗い粒子の1.0 ppbまで下がります [S24]。
- 試料は採取や保管の間にヘリウムを失った可能性があり、その量はおそらく最大40%です [S1]。そうであれば、すべての値と較正が低すぎることになります。

**当てはめに使っていないもの。** 嫦娥5号（嵐の大洋、2020年）と嫦娥6号（裏側、2024年）の土は地図の調整に使わず、独立した検証に使っています（セクション12）[S32, S46, S49]。当てはめに加える場合は、新しいモデル版とします。

### 6. 解像度

- 解析グリッド：0.25°（赤道で約7.6 km）。
- 表示用の地図：同じ式から、1度あたり16ピクセル（約1.9 km）。
- 実際の細かさはピクセルより粗くなります。チタンがLunar Prospector由来の場所（品質1）では約60 kmで、9地点で当てはめたモデルでは局所的な変化を捉えられません。地図はクレーター単位ではなく、溶岩平原の規模で読んでください。

### 7. 不確かさ

- 表示している幅は、各セルにおける版A、B、Cのばらつきを両側に{{w}} ppb広げ、チタンがLunar Prospector由来の場所ではさらに最大1 ppb広げ、下限を{{floor}} ppbとしたものです（セクション2、ステップ5）。モデル間のばらつきであり、正式な信頼区間ではありません。
- 幅は{{fitN}}か所の較正地点の一個抜き交差検証の誤差で広げているため、公開している幅がこれらをおおうのは当然の結果であり、検証ではありません。検証の結果は、着陸地点{{cov.calN}}か所中{{cov.cal}}か所が幅の中（一個抜き交差検証）、独立した地点{{cov.indN}}か所中{{cov.ind}}か所が幅の中です。嫦娥6号では、実測値は幅より下にあります。嫦娥5号では、公表された2つの値のうち低いほうは幅より下に、高いほうは幅の中にあります（セクション12）。
- 下限は、仮定である{{floor}} ppbの下限値に頼っています（セクション2、ステップ5）。
- チタン地図の誤差、Bの緯度に関する仮定（セクション2、ステップ3）、試料の取り扱いによる損失の可能性（0%から+40%）は含めていません。計算した区間ではなく大まかな判断として、海の値は半分程度、高地の値は2倍以上ずれている可能性があります。
- 公表されている月全体の総量には約4倍の開きがあり、その主な理由は深さと密度の選び方です。約65万から66万 t（Fa and Jin 2007および2010）[S5, S6]、約100万 t（Wittenberg et al. 1986）[S4]、約250万 t（Slyuta et al. 2007、その87%は厚い高地の土で、レゴリスの厚さ4.4から10.1 m、密度1,900から2,000 kg/m³で計算）[S23]。私たちの中心値{{t.central}} t（下限{{t.low}} t、上限{{t.high}} t）は緯度70°未満の表層3 mだけを数えたもので、月全体・全層の総量とは直接比べられません。

### 8. 限界

1. **極域はわかっていません。** 非常に低温の極域の土は2倍以上のヘリウムを保持しうると主張する研究者もいます（ある理論的推定では最大約44 ppb。弱く結合したヘリウムの値で、出典は示されていません）[S23]。Crawford (2015) は、これは「現時点ではわかっていない」と述べています [S1]。低温の土や影の中の土に保持されるヘリウムについて、2015年から2026年の文献で測定値を探しましたが、上限として使えるものは見つかりませんでした。そのため、70°より高緯度ではヘリウム3のレイヤーはすべて空です。極域のレイヤーを作るには、極域または低温の土のヘリウムの測定が必要です。土を加熱する着陸機か、持ち帰った極域の試料による測定です。
2. **緯度は検証されていません。** {{fitN}}か所の較正地点は、すべて赤道から27°以内にあります。版Bは、ヘリウム3の保持が緯度70°まで緯度によって変わらないと仮定し、版Aは太陽風の角度とともに下がると仮定しています。緯度60°から70°では両者に約2倍の差があり、どちらも推定幅の中にあります。
3. **最も有望な場所は試料が採られていません。** 中心値が最も高い場所には、試料がありません。
4. **チタンはイルメナイトの代わりの指標です。** ガラス質でチタンの多い土は、ヘリウムをあまり保持しません。アポロ17号のオレンジ色のガラスはTiO₂が8.6 wt%ありますが、最も細かい粒度区分でも1.1 ppbしかありません [S24]。嫦娥5号の研究では、イルメナイト粒子のガラス質の縁にある気泡にヘリウムが保持されていることがわかりました [S13]。
5. **高地のチタンは粗いデータです。** 2 wt%未満ではチタンは約60 kmのLunar Prospector由来なので、高地の値はなめらかな平均値になります。
6. **成熟度の項がありません。** 新しいクレーターの放出物は、おそらく地図が示すよりヘリウムが少ないはずです。
7. **濃度は埋蔵量ではありません。** 地図は土に含まれているかもしれない量を示すもので、回収や販売ができる量ではありません。シナリオのツール（セクション9と10）は、前提にもとづくシナリオです。
8. **静的な描像です。** モデルは、時間とともにヘリウムが失われる過程をシミュレーションしていません。

### 9. 有望度スコア

有望度スコアは、明示した前提のもとで場所を0から100で順位付けするものです。資源量の推定ではありません。分類された鉱物資源量には、現地での試料採取が必要です。重みはすべて編集でき、リンクに重みが記録されるので、共有した地図を再現できます。

**未検証。** このスコアは、モデルの前提のもとで場所を順位付けするものです。順位付けを検証した測定はまだなく、嫦娥6号では地図が実測³Heの約{{s.ce6.ratio}}倍を示します（セクション12）。0.25°の解析セル（約7.6 km）は、おおまかな下調べにしか使えません。

**除外条件。** 次のいずれかに当てはまる場所にはスコアを付けません（そのレイヤーがある場合）。円の中で作業できる部分（傾斜10°以下）が20%未満（この割合がない場合は平均傾斜が15°を超える）、岩が地表の5%を超えて覆っている、レゴリスの厚さが1 m未満（この条件は実際には当てはまりません。モデルの厚さはどこでも2.5 m以上です）。³Heを推定していない場所（緯度70°より高緯度）にもスコアを付けません。ほかの要素は品位の代わりになりません。

**要素。** 各要素は、上下限を設けた線形ランプ `s = clamp((x - x0) / (x1 - x0), 0, 1)` で0から1の数値に換算します。

| 要素 | 入力 | スコア0となる値 | スコア1となる値 | 標準の重み | 理由 |
|---|---|---|---|---|---|
| 品位 | {{model}}の³He中心値（ppb） | 3 ppb | 18 ppb | 35 | 産出量は品位に比例して増えます。18 ppbは実測された土壌全体の最高値で、それを超える値は外挿です |
| 採掘可能な深さ | min（レゴリスの厚さ、3 m）、モデルによるレゴリス層（Rajšić et al. 2026） [S39] | 1 m | 3 m | 0 | 設計案は3 mまで掘ります [S22, S34]。モデルの厚さはどこでも2.5 m以上なので、この要素はどの場所でも0.75から1になり、場所を区別できません。そのため重みは0です |
| 地形 | 作業可能スコア（円の中で傾斜10°以下の部分の割合。LOLAの237 m画素から算出。30%で0、90%で1）と岩スコア（Diviner の岩の被覆率。0.5%以下で1、2%以上で0）の低いほう [S29, S54] | | | 30 | 豊富でも荒れた場所は有望地ではありません。低いほうのスコアをとることで、平らでも岩の多い場所が高得点にならないようにしています。セル平均で岩が2%を超えるのは、セルのどこかに新しい放出物があるしるしです |
| 近くの実測試料 | ³He入力の品質（カメラのチタン1、Lunar Prospector 0.5）× ³Heが実測された最も近い地点までの距離（100 km以内で1、1,500 km以上で0.3まで下がる） | | | 10 | 実測された土から遠い場所や、粗いチタンデータの場所は割り引きます。この要素は品位とともに上がりません |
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
| 品位 C | その地点でのLHA-1の中心値 | セクション2 |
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

- モデルのコードは公開パイプライン（`pipeline/he3_model.py`）にあり、公開するグリッドにはそれぞれ、モデルID（{{model}}）と入力データがマニフェストに記録されています。
- {{model}}を計算する前に、そのルールと合格すべき検証を書き留めて日付を付けました。結果は、それがどうであれ後から記録しています。以前の版は変更せずにダウンロードできます（セクション13）。
- 係数、入力データ、較正表を変更した場合は、新しいモデル版とし、何をなぜ変えたかを日付付きで記録します。

### 12. この地図を変えうるもの

**独立した検証。** 月の土2か所を当てはめから外し、検証に使いました。³Heは、公表されている⁴Heの量と³He/⁴He比から求めています。

| 地点 | 実測³He（ppb） | 地図の中心値（ppb） | 地図の幅（ppb） | 幅の中か |
|---|---|---|---|---|
| 嫦娥5号（2020年、嵐の大洋）、Li et al. 2023 | 3.74（2.53から4.56） | {{s.ce5.c}} | {{s.ce5.lo}}から{{s.ce5.hi}} | いいえ |
| 嫦娥5号、Zhang et al. 2024 | 11.2（約10.1から12.3） | {{s.ce5.c}} | {{s.ce5.lo}}から{{s.ce5.hi}} | はい |
| 嫦娥6号（2024年、裏側）、Zhang et al. 2026 | 4.42（2.69から5.99） | {{s.ce6.c}} | {{s.ce6.lo}}から{{s.ce6.hi}} | いいえ |

嫦娥6号では、地図は実測値の約{{s.ce6.ratio}}倍を示し、示している幅の外にあります [S46]。嫦娥5号では、公表された2つの測定値が約3倍食い違っています。3.7 ppb（Li et al. 2023）と11.2 ppb（Zhang et al. 2024）で、どちらも同じ方法で測った土壌全体の値ですが、別のスコップで採った試料です [S32, S49]。地図の{{s.ce5.c}} ppbはその間にあるため、3つ目の測定で決着がつくまで、嫦娥5号は地図を裏付けも否定もしません。

**ずれのうちチタンによる分。** 各地点で、軌道からの値の代わりに持ち帰った土で測ったTiO₂を使い、同じフルエンスと幅の決め方で地図を計算し直しました [S51, S52]。嫦娥5号（地図{{s.ce5.ti}} wt%、土5.0 wt%）では地図は{{s.ce5.cf}} ppbとなり、Li et al. 2023に対するずれの約{{s.ce5.cfShare}}%をチタンで説明できます。残りは、若く発達の進んでいない土がヘリウムを保ちにくいためと考えられます。嫦娥6号（地図{{s.ce6.ti}} wt%、土2.7 wt%。海の外から飛んできた放出物で薄まっています）では{{s.ce6.cf}} ppbとなり、実測の4.42に近くなります。ずれの約{{s.ce6.cfShare}}%をチタンで説明できます。誤差全体のうちどれだけがチタンによるものかは、まだ決まっていません。アポロ17号で土のどのチタン値を使うかによって変わり、海の土だけでは8.4 wt%になります。

**裏側の太陽風。** Zhang et al. (2026) は、嫦娥6号のヘリウムが同じ研究室で測った嫦娥5号の土より約2.5倍少なく、イルメナイトも約2.8倍少ないことを示し、ヘリウムの量はイルメナイトに従うと結論しています。私たちのフルエンス項は嫦娥6号の地点に嫦娥5号の約1.3倍の太陽風を与えるため、予測される比が実測の比から離れてしまいます。1組の地点だけでは決められませんが、版Aにおける裏側の余分なフルエンスに反し、フルエンス項のない版Bを支持する証拠です [S46, S49]。Bの一個抜き交差検証の誤差が小さいことと合わせて、これが{{model}}でBを中心の地図とした理由です。元に戻すルールもあらかじめ決めてあります。当てはめに一度も使っていない新しい土が3つ以上得られ、そこでAの誤差がBより0.5 ppb以上小さければ、Aを再び中心とします。

土の成熟度（Kaguya OMAT）を2つ目の手がかりとして加えても改善しませんでした。{{prevModel}}で版Aについて試したところ、線形の項として加えると、一個抜き交差検証の誤差は3.34 ppbから4.30 ppbに悪化しました。若い溶岩平原の高い値は、この点を念頭に置いて読んでください。

**次に地図を変えうるもの。**

- 着陸機の上で土を加熱し、出てくるガスを測る装置。Magna PetraがispaceのランダーにNASAのMSOLO質量分析計を載せる予約をしており（現在はミッション4以降、2029年予定）、NASAの資金によるInterlune社の抽出装置は2028年に商業着陸機で運ぶ予定です [S47, S53]。加熱した土のデータは、放出曲線と捕集係数の検証にもなります（セクション10）。
- 持ち帰った試料の分析によるヘリウム3の値。嫦娥5号と嫦娥6号の土のさらなる分析と、今後のサンプルリターンです。嫦娥7号と嫦娥8号は土を持ち帰りません。

地図の検証にならないもの：Griffin-1（早くても2027年1月）は南極の近くに着陸します。地図がヘリウム3を推定していない、緯度70°より高緯度の範囲です。また、カメラは軌道上でも、Griffin-1に載るInterlune社のもののようにローバー上でも、チタンと土の成熟度、つまりモデル自身の手がかりを読み取るため、同じ手がかりから作った地図を検証することはできません [S47]。

新しい測定はそれぞれ公開中の地図と比べ、モデルを変更した場合は新しい版とします（セクション11）。

### 13. {{model}}で変わったこと

{{model}}（{{modelDate}}）は{{prevModel}}（{{prevDate}}）に代わる版です。ルールは実行前に書き留めて日付を付け、合格すべき検証も同じようにしました（セクション5）。変わった点とその理由は次のとおりです。

- **中心はチタンだけの版B。** Bのほうが一個抜き交差検証の誤差が小さく（{{looB}} ppbに対し、Aは{{looA}} ppb）、嫦娥6号の土は、Aが裏側に与える余分な太陽風ではなく、イルメナイトの量に見合ったヘリウムを含んでいます（セクション12）。Aは別版のレイヤー（he3_alt_a）として、また推定幅の中に残しています。
- **幅の決め方。** 推定幅は、中心の版の誤差ではなく、AとBの一個抜き交差検証の誤差のうち大きいほう（{{w}} ppb）だけ広げます。そのため、Bに切り替えても幅は狭くなっていません。
- **下限値。** 下限は0ではなく{{floor}} ppbで止まります。これは仮定で、セクション2のステップ5で説明しています。別案の{{floorAlt}} ppbでは、下限の総量は{{t.low}} tではなく{{t.lowFloorAlt}} tになります。
- **70°より高緯度は空。** 地図タイルだけでなくグリッドとダウンロードでも、緯度70°より高緯度ではヘリウム3のレイヤーがすべて空になりました。総量は緯度70°未満の月についての値です。極域の推定を裏付ける測定は見つかりませんでした。
- **表側の詳細地図。** 400 mの表側の地図を、同じルールで計算し直しました。
- **変わっていないもの。** 入力データ、{{fitN}}か所の較正地点、当てはめた係数は{{prevModel}}と同じです。

**版の比較。**

| | {{model}}（{{modelDate}}） | {{prevModel}}（{{prevDate}}） |
|---|---|---|
| 中心の版 | B、チタンのみ | A、チタンと太陽風 |
| 推定幅の広げ方 | {{w}} ppb + 最大1 ppb | {{p.w}} ppb + 最大1 ppb |
| 下限 | 下限値{{floor}} ppb | 0 ppb |
| 緯度70°より高緯度 | すべてのレイヤーで空 | 地図では非表示、ファイルには値あり |
| 中心の版の一個抜き交差検証の誤差 | {{looB}} ppb | {{looA}} ppb |
| 幅の検証（一個抜き交差検証） | {{cov.calN}}地点中{{cov.cal}}、独立{{cov.indN}}地点中{{cov.ind}}、スコア{{score}} | {{p.cov.calN}}地点中{{p.cov.cal}}、独立{{p.cov.indN}}地点中{{p.cov.ind}}、スコア{{p.score}} |
| 嫦娥5号 / 嫦娥6号の中心値 | {{s.ce5.c}} / {{s.ce6.c}} ppb | {{p.s.ce5.c}} / {{p.s.ce6.c}} ppb |
| 静かの海の中央値 | {{med.tranq}} ppb | {{p.med.tranq}} ppb |
| 総量、表層3 m、緯度70°未満（下限、中心、上限） | {{t.low}}、{{t.central}}、{{t.high}} t | {{p.t70.low}}、{{p.t70.central}}、{{p.t70.high}} t |
| 総量、表層3 m、月全体 | 70°より高緯度は推定なし | {{p.t.low}}、{{p.t.central}}、{{p.t.high}} t |
| ファイル | [downloads/lha-1.2](/downloads/lha-1.2/) | [downloads/lha-1.1](/downloads/lha-1.1/)、変更せずに保存 |

予測のスコアボードは、登録したときの{{prevModel}}の値のまま固定しています。現在の地図は、比較のためにその横に表示しているだけです。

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

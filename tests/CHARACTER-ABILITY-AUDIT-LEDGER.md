# Character ability audit ledger

Generated from `character-roster.json` (130 roster records). This is a tracking ledger only; entries are **未監査** until evidence is added. Do not infer rarity, abilities, or pass status from this roster.

Audit status: 未監査 → 定義確認 → 実装追跡 → 自動テスト済み → 実機確認済み → 合格

For each character, add exact ability key/name, behavior evidence, test file/test name, and any runtime observations. Test actual outcomes (positive and negative paths); source-pattern checks alone are not proof. No balance/stat tuning during this audit.

| ID | Character | Rarity (roster) | Ability key/name(s) | Evidence / test reference | Status |
|---:|---|---|---|---|
| 0 | 木下 | 未設定 | 基本攻撃：特殊能力なし | `index.html` inline data; effect fields: custom runtime/description-only | 実装追跡（未実機） |
| 1 | 強化木下 | 未設定 | 赤にめっぽう強い：赤属性への攻撃1.5倍・被ダメージ0.5倍 | `index.html` inline data; effect fields: strong, resist | 実装追跡（未実機） |
| 2 | マッチョ木下 | 未設定 | 赤に撃たれ強い：赤属性からの被ダメージ0.4倍 | `index.html` inline data; effect fields: resist | 実装追跡（未実機） |
| 3 | 木下（野球） | 未設定 | 赤に超ダメージ：赤属性への攻撃2.2倍 | `index.html` inline data; effect fields: strong | 実装追跡（未実機） |
| 4 | 木下（覚醒） | 未設定 | 赤を遅くする：攻撃時50%で赤属性を40%減速・2.5秒 | `index.html` inline data; effect fields: slow | 実装追跡（未実機） |
| 5 | 木下（忍者） | 未設定 | 高速再出撃：再生時間が短め。攻撃時25%で敵を20%減速・1.5秒 | `index.html` inline data; effect fields: slow | 実装追跡（未実機） |
| 6 | 木下（博士） | 未設定 | 範囲攻撃＋赤妨害：攻撃対象の周囲にも60%ダメージ。赤には35%で40%減速・3秒 | `index.html` inline data; effect fields: splash, slow | 実装追跡（未実機） |
| 7 | 木下（ロボ） | 未設定 | 装甲：全属性からの被ダメージ0.75倍 | `index.html` inline data; effect fields: resist | 実装追跡（未実機） |
| 8 | 木下（王） | 未設定 | 王の威圧：攻撃時35%で全敵を20%減速・2秒 | `index.html` inline data; effect fields: slow | 実装追跡（未実機） |
| 9 | 木下（超覚醒） | 未設定 | 超覚醒：赤に超ダメージ＋攻撃時40%で赤を50%減速・3秒 | `index.html` inline data; effect fields: strong, slow | 実装追跡（未実機） |
| 10 | 森の守護木下 | R | 自然の加護：無属性の敵への攻撃1.35倍 | `index.html` inline data; effect fields: strong | 実装追跡（未実機） |
| 11 | 森の杖木下 | SR | 後方狙い：無属性の敵への攻撃1.6倍 | `index.html` inline data; effect fields: strong | 実装追跡（未実機） |
| 12 | 森王木下 | SSR | 森王の号令：攻撃時35%で敵全体を25%減速・2.5秒 | `index.html` inline data; effect fields: slow | 実装追跡（未実機） |
| 13 | 木下（電脳） | R | 解析：攻撃時25%で敵の攻撃間隔を一時的に遅くする | `index.html` inline data; effect fields: slow | 実装追跡（未実機） |
| 14 | 木下（ドローン） | SR | 空中観測：浮属性の敵に攻撃1.8倍 | `index.html` inline data; effect fields: strong | 実装追跡（未実機） |
| 15 | 木下（AI） | SSR | 戦術演算：全属性からの被ダメージ0.8倍＋攻撃時30%で20%減速・2秒 | `index.html` inline data; effect fields: resist, slow | 実装追跡（未実機） |
| 16 | 星読み木下 | R | 星読み：赤属性の敵への攻撃1.4倍 | `index.html` inline data; effect fields: strong | 実装追跡（未実機） |
| 17 | 流星木下 | SR | 流星落とし：攻撃時40%で敵を後退させる強力な一撃 | `index.html` inline data; effect fields: custom runtime/description-only | 実装追跡（未実機） |
| 18 | 星王木下 | SSR | 星王の輝き：赤属性に2倍の攻撃＋攻撃時35%で50%減速・3秒 | `index.html` inline data; effect fields: strong, slow | 実装追跡（未実機） |
| 19 | 狂乱の木下 | SSR | 狂乱の猛攻：攻撃力が高く、攻撃時30%で敵を後退させる | `index.html` inline data; effect fields: custom runtime/description-only | 実装追跡（未実機） |
| 20 | 突撃ハーランド木下 | SR | 突撃ハーランド：高速で前線へ進み、範囲攻撃を行う | `index.html` inline data; effect fields: custom runtime/description-only | 実装追跡（未実機） |
| 21 | 異常木下 | SSR | 異常な力：高HP・高火力・超長射程の単体攻撃 | `index.html` inline data; effect fields: custom runtime/description-only | 実装追跡（未実機） |
| 22 | 吉田 | SR | 吉田の一撃：短い再出撃時間で範囲攻撃を行う | `index.html` inline data; effect fields: custom runtime/description-only | 実装追跡（未実機） |
| 23 | 対無木下 | R | 無属性特効：無属性に攻撃1.8倍・被ダメージ0.6倍 | `index.html` inline data; effect fields: strong, resist | 定義確認 |
| 24 | 赤狩り木下 | R | 赤属性特効：赤属性に攻撃2倍・被ダメージ0.5倍 | `index.html` inline data; effect fields: strong, resist | 定義確認 |
| 25 | 黒追撃木下 | R | 黒追撃：黒属性に攻撃2倍＋攻撃時40%で40%減速・2秒 | `index.html` inline data; effect fields: strong, slow | 定義確認 |
| 26 | 天使迎撃木下 | R | 天使迎撃：天使に攻撃2倍・被ダメージ0.55倍 | `index.html` inline data; effect fields: strong, resist | 定義確認 |
| 27 | 宇宙観測木下 | R | 宇宙観測：宇宙属性に攻撃2倍 | `index.html` inline data; effect fields: strong | 定義確認 |
| 28 | 宇宙突破木下 | SR | バリアブレイク：宇宙属性に強く、バリアを破壊できる | `index.html` inline data; effect fields: strong, barrierBreak | 定義確認 |
| 29 | 赤壁木下 | SR | 赤の壁：赤属性からの被ダメージ0.4倍 | `index.html` inline data; effect fields: resist | 定義確認 |
| 30 | 無敵壁木下 | SR | 無の要塞：無属性からの被ダメージ0.35倍 | `index.html` inline data; effect fields: resist | 定義確認 |
| 31 | 黒速攻木下 | SR | 黒速攻：黒属性に攻撃2.4倍 | `index.html` inline data; effect fields: strong | 定義確認 |
| 32 | 天使封殺木下 | SR | 天使封殺：天使に攻撃2.2倍＋50%で50%減速・3秒 | `index.html` inline data; effect fields: strong, slow | 定義確認 |
| 33 | 宇宙砕き木下 | SR | 宇宙砕き：宇宙属性に攻撃2.5倍＋バリアブレイク | `index.html` inline data; effect fields: strong, barrierBreak | 定義確認 |
| 34 | 未来探査木下 | SR | 未来探査：宇宙属性に攻撃2倍・長射程 | `index.html` inline data; effect fields: strong | 定義確認 |
| 35 | 攻略隊長木下 | SR | 四属性対策：赤・黒・天使・宇宙に攻撃1.7倍 | `index.html` inline data; effect fields: strong | 定義確認 |
| 36 | 日本防衛木下 | SR | 日本防衛：無・赤属性に攻撃1.8倍、被ダメージ0.5倍 | `index.html` inline data; effect fields: strong, resist | 定義確認 |
| 37 | 日本制圧木下 | SSR | 日本制圧：無・赤・黒に攻撃2.2倍、被ダメージ0.55倍 | `index.html` inline data; effect fields: strong, resist | 定義確認 |
| 38 | 未来制圧木下 | SSR | 未来制圧：天使・宇宙に攻撃2.3倍＋バリアブレイク | `index.html` inline data; effect fields: strong, barrierBreak | 定義確認 |
| 39 | 四属性討伐木下 | SSR | 四属性討伐：赤・黒・天使・宇宙に攻撃2.1倍＋50%で50%減速・3秒 | `index.html` inline data; effect fields: strong, slow | 定義確認 |
| 40 | 銀河攻略木下 | SSR | 銀河攻略：宇宙属性に攻撃3倍＋バリアブレイク | `index.html` inline data; effect fields: strong, barrierBreak | 定義確認 |
| 41 | 最終攻略木下 | SSR | 全属性攻略：5属性に攻撃2倍・被ダメージ0.5倍＋バリアブレイク | `index.html` inline data; effect fields: strong, resist, barrierBreak | 定義確認 |
| 42 | 宇宙決戦木下 | SSR | 宇宙決戦：宇宙属性に攻撃3倍＋バリアブレイク | `index.html` inline data; effect fields: strong, barrierBreak | 定義確認 |
| 43 | 波動木下 | SSR | 波動Lv3：攻撃後に波動Lv3を放つ。波動のダメージは攻撃力と同じ。 | `index.html` inline data; effect fields: wave | 定義確認 |
| 44 | ファイティング木下 | LR | 三連攻撃：0.1秒間隔の三連撃。各攻撃で33%の確率で波動Lv3、33%の確率で0.5秒停止。波動にも停止判定。 | `index.html` inline data; effect fields: wave | 定義確認 |
| 45 | 炎撃木下 | SSR | 炎撃・灼熱：赤属性に攻撃1.5倍。攻撃時40%の確率で敵を2秒間鈍足にする。 | `index.html` inline data; effect fields: strong | 定義確認 |
| 46 | 水帝木下 | SSR | 水帝・凍流：攻撃時50%の確率で敵を1.5秒停止。射程が長く、遠距離から攻撃できる。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 47 | 大地木下 | SSR | 大地・鉄壁：50%の確率で受けるダメージを半減。攻撃時、敵を確実にノックバックさせる。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 48 | 疾風木下 | SSR | 疾風・連撃：攻撃間隔が短く、攻撃時30%の確率で追加攻撃。移動速度が高い。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 49 | 雷光木下 | SSR | 雷光・感電：攻撃時40%の確率で敵を1秒停止。さらに20%の確率で波動Lv3を放つ。 | `index.html` inline data; effect fields: wave | 定義確認 |
| 50 | 木下&吉田 | LR | 二連撃・波動Lv5：2連続攻撃。1段目が当たると50%で敵を1秒停止。2段目で波動Lv5を放つ。 | `index.html` inline data; effect fields: wave | 定義確認 |
| 51 | 千年に一歩歩く木下 | SSR | 千年に一歩：【専用能力】移動不可。感知射程800。150〜600の遠方範囲を攻撃し、150未満には攻撃不可。攻撃前に3秒間チャージする。チャージ中は専用モーションと攻撃範囲を表示。無・赤・黒に4倍… | `index.html` inline data; effect fields: strong | 定義確認 |
| 52 | ヤバすぎ木下 | SSR | ヤバヤバLv2・停止無効・攻撃力低下無効：ヤバヤバLv2。停止と攻撃力低下を無効化する。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 53 | 呪木下 | SSR | 呪い・封印：100%の確率で4秒間呪い。呪われた敵は特殊能力を発動できない。30%の確率で2秒間、移動速度を50%にする。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 54 | 呪怨木下 | SSR | 怨念・弱体：40%の確率で4秒間、敵の攻撃力を50%にする。さらに60%の確率で4秒間呪う。自分は被ダメージ20%減少。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 55 | 呪詛木下 | SSR | 呪詛・鈍化：50%の確率で4秒間呪い。30%の確率で2秒間、移動速度を50%にする。呪われた敵への攻撃力は1.3倍。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 56 | 呪影木下 | SSR | 呪影・追撃：40%の確率で4秒間呪う。呪われた敵への攻撃力1.5倍。呪われた敵に20%の確率で1秒間鈍足。自分が呪われている間は攻撃力70%。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 57 | 呪王木下 | SSR | 呪王・重呪：100%の確率で3秒間呪い。40%の確率で3秒間、敵の攻撃力を50%にする。30%の確率で3秒間、移動速度を50%にする。呪われた敵への攻撃力1.4倍。波動無効・烈波無効。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 58 | 呪神木下 | LR | 呪神・大呪：100%の確率で6秒間呪い。呪われた敵は攻撃力70%、移動速度60%、特殊能力発動不可。呪われた敵への攻撃力1.5倍。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 59 | パーフェクト木下 | LR | 完全対宇宙決戦：呪い無効・波動無効。無/宇宙/赤に与えるダメージ3倍。 | `index.html` inline data; effect fields: strong | 定義確認 |
| 60 | 前衛木下 | R | 前線維持：低コスト・短い再出撃時間で前線を維持する | `index.html` inline data; effect fields: custom runtime/description-only | 実装追跡（未実機） |
| 61 | 突撃木下 | R | 高速突撃：移動速度が高く、敵前線へ素早く接近する | `index.html` inline data; effect fields: custom runtime/description-only | 実装追跡（未実機） |
| 62 | 連撃木下 | SR | 二連撃：短い間隔で2回攻撃する | `index.html` inline data; effect fields: custom runtime/description-only | 実装追跡（未実機） |
| 63 | 機甲前線木下 | SSR | 古代掃討システム・機甲装甲：古代に6倍ダメージ・古代からの被ダメージ0.15倍。古代以外への攻撃0.35倍・古代以外からの被ダメージ2.5倍。波動無効。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 64 | 電磁砲木下 | SSR | 古代掃討システム・電磁殲滅：古代に6倍ダメージ・古代からの被ダメージ0.15倍。古代以外への攻撃0.35倍・古代以外からの被ダメージ2.5倍。攻撃後に波動Lv6。 | `index.html` inline data; effect fields: wave | 定義確認 |
| 65 | 高速機動木下 | SSR | 古代掃討システム・高速機動：古代に6倍ダメージ・古代からの被ダメージ0.15倍。古代以外への攻撃0.35倍・古代以外からの被ダメージ2.5倍。高速再出撃。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 66 | 古代掃討砲木下 | SSR | 古代掃討システム・長距離殲滅：古代に6倍ダメージ・古代からの被ダメージ0.15倍。古代以外への攻撃0.35倍・古代以外からの被ダメージ2.5倍。攻撃後に波動Lv8。 | `index.html` inline data; effect fields: wave | 定義確認 |
| 67 | 超装甲木下 | SSR | 古代掃討システム・超装甲：古代に6倍ダメージ・古代からの被ダメージ0.15倍。古代以外への攻撃0.35倍・古代以外からの被ダメージ2.5倍。被ダメージをさらに30%軽減。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 68 | 機神木下 | LR | 古代掃討システム・機神：古代に6倍ダメージ・古代からの被ダメージ0.15倍。古代以外への攻撃0.35倍・古代以外からの被ダメージ2.5倍。波動Lv10、停止・攻撃力低下・烈波無効。 | `index.html` inline data; effect fields: wave | 定義確認 |
| 69 | 哲学の賢者ゾクラテス | LR | 哲学・三距離問答：射程1〜100は3200＋波動Lv2、101〜250は2000＋烈波Lv2、251〜600は1750＋黒・宇宙・無属性への射程低下・呪いを行う。波動反射・呪い無効・停止無効・烈波無効、… | `index.html` inline data; effect fields: wave, strong | 定義確認 |
| 70 | 発明の賢者アルキメデェス | SSR | 発明・浮力機構：バリアブレイク・波動無効・被ダメージ30%軽減。攻撃時35%で1秒停止、20%で追加攻撃。 | `index.html` inline data; effect fields: barrierBreak | 定義確認 |
| 71 | 星空の賢者ガリレオ・ガリレェン | SSR | 星空・観測眼：長射程。60%で2秒鈍足、30%で波動Lv3、宇宙に3倍ダメージ。 | `index.html` inline data; effect fields: wave, strong | 定義確認 |
| 72 | 重力の賢者ニュトーン | SSR | 重力・落下法則：50%で1.5秒停止、30%で吹っ飛ばし、被ダメージ20%軽減。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 73 | 芸術の賢者レオナルド・ダ・ピンチ | SSR | 芸術・万能設計図：40%で1秒停止、30%で2秒鈍足、50%で被ダメージ半減、バリアブレイク。 | `index.html` inline data; effect fields: barrierBreak | 定義確認 |
| 74 | 教えの賢者コウシィ | SSR | 教え・五徳：100%で4秒呪い、50%で4秒攻撃力50%低下、40%で2秒速度50%低下。呪い・停止・攻撃力低下無効。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 75 | フェニックス | 超激レア | 不死鳥の炎：攻撃時、命中した敵の数だけLv1烈波を発生。烈波は射程1〜200で、生成元の攻撃力と能力を引き継ぐ。古代・宇宙・天使に50%で3秒呪い。停止無効。鈍足・波動・烈波を無効化。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 76 | パンプキン木下 | 超激レア | パンプキンボム：黒・浮属性に攻撃1.8倍。攻撃時30%で2秒間鈍足。 | `index.html` inline data; effect fields: strong, slow | 定義確認 |
| 77 | ワイバーン | 超激レア | 竜王の天翔：攻撃時100%で烈波Lv2。全属性へ3秒間の呪い・停止・鈍足。赤・天使・鋼・浮に4倍ダメージ、該当属性からの被ダメージ0.25倍。空中攻撃可能。呪い・停止・鈍足・波動・烈波無効。 | `index.html` inline data; effect fields: strong, resist | 定義確認 |
| 78 | 富豪木下 | LR | 富豪の資産運用：場にいる間、敵撃破時のお金2倍・2秒ごとに150円獲得（各効果最大2体分まで重複）。呪い無効。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 79 | 異次元木下 | UR | 異次元の加護：浮いている敵・黒い敵にめっぽう強い。 | `index.html` inline data; effect fields: strong, resist | 定義確認 |
| 80 | アイヴィ | 超激レア | 感情転移・魂喰い・烈波蓄積：感情転移、魂喰い、烈波蓄積。呪い・停止・攻撃力低下・鈍足・烈波・波動無効。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 81 | 吉田（ハロウィン） | 超激レア | ジャック・オー・スマッシュ：黒・浮属性に攻撃2倍。攻撃時35%で2秒間鈍足。 | `index.html` inline data; effect fields: strong, slow | 定義確認 |
| 82 | マッチョ木下（ハロウィン） | 超激レア | パンプキンアーマー：赤・黒属性からの被ダメージを軽減。 | `index.html` inline data; effect fields: resist | 定義確認 |
| 83 | 木下（野球・ハロウィン） | 超激レア | 満月ホームラン：浮属性に3倍ダメージ。 | `index.html` inline data; effect fields: strong | 定義確認 |
| 84 | 異常木下（ハロウィン） | 超激レア | 呪われた月夜：攻撃時50%で3秒間呪い。黒・古代属性に攻撃1.8倍。 | `index.html` inline data; effect fields: strong | 定義確認 |
| 85 | 木下（覚醒・ハロウィン） | 超激レア | トリック・オア・トリート：赤・浮・黒属性に攻撃2倍。 | `index.html` inline data; effect fields: strong | 定義確認 |
| 86 | 超越木下・天翔 | SSR | 次元断裂：攻撃が命中するたび、通常攻撃とは別に対象の命中後の現在HPの2%を追加ダメージとして与える。通常敵への追加ダメージに固定上限はない。ボス扱いの敵には1回あたり最大8,000の上限が適用… | `index.html` inline data; effect fields: heal, strong, resist, resist, strong | 定義確認 |
| 87 | 超越木下・冥王 | SSR | 次元断裂：攻撃が命中するたび、通常攻撃とは別に対象の命中後の現在HPの2%を追加ダメージとして与える。通常敵への追加ダメージに固定上限はない。ボス扱いの敵には1回あたり最大8,000の上限が適用… | `index.html` inline data; effect fields: heal, strong, resist, resist, strong | 定義確認 |
| 88 | 超越木下・時空王 | SSR | 次元断裂：攻撃が命中するたび、通常攻撃とは別に対象の命中後の現在HPの2%を追加ダメージとして与える。通常敵への追加ダメージに固定上限はない。ボス扱いの敵には1回あたり最大8,000の上限が適用… | `index.html` inline data; effect fields: heal, strong, resist, resist, strong | 定義確認 |
| 89 | 超越木下・創世神 | LR | 次元断裂：攻撃が命中するたび、通常攻撃とは別に対象の命中後の現在HPの2%を追加ダメージとして与える。通常敵への追加ダメージに固定上限はない。ボス扱いの敵には1回あたり最大8,000の上限が適用… | `index.html` inline data; effect fields: heal, strong, resist, resist, strong | 定義確認 |
| 90 | 天使神:木下 | UR | 次元断裂：攻撃が命中するたび、通常攻撃とは別に対象の命中後の現在HPの2%を追加ダメージとして与える。通常敵への追加ダメージに固定上限はない。ボス扱いの敵には1回あたり最大8,000の上限が適用… | `index.html` inline data; effect fields: heal, strong, resist, resist, strong | 定義確認 |
| 91 | 駆け出しの木下 | レア | 初陣の突撃：騎乗・悪天候減速軽減・攻撃時20%追加ダメージ（倍率2.1） | `KBR_CARDS` inline skill data; browser behavior still untested. | 定義確認 |
| 92 | 白銀の疾走者 | 激レア | 追い風の加護：騎乗・12秒周期で3秒速度1.4倍・向かい風軽減 | `KBR_CARDS` inline skill data; browser behavior still untested. | 定義確認 |
| 93 | 荒野の狙撃手 | 激レア | 精密射撃：騎乗・攻撃時30%追加射撃（倍率2.25） | `KBR_CARDS` inline skill data; browser behavior still untested. | 定義確認 |
| 94 | 砂塵の機巧騎手 | 激レア | 砂煙幕：騎乗・15秒周期で範囲320、3秒減速（速度0.62倍） | `KBR_CARDS` inline skill data; browser behavior still untested. | 定義確認 |
| 95 | 大地の調教師 | 超激レア | 騎手の手当て：騎乗・10秒周期で味方全体HP8%回復 | `KBR_CARDS` inline skill data; browser behavior still untested. | 定義確認 |
| 96 | 紅蓮の突撃騎手 | 超激レア | 紅蓮連走：騎乗・攻撃時25%追加攻撃・18秒周期で2.5秒速度1.65倍 | `KBR_CARDS` inline skill data; browser behavior still untested. | 定義確認 |
| 97 | 時渡りの旅人 | 超激レア | 時刻の蹄音：騎乗・20秒周期で範囲260に1.1秒停止 | `KBR_CARDS` inline skill data; browser behavior still untested. | 定義確認 |
| 98 | 黄金の王道騎手 | 超激レア | 王者の粘り：騎乗・HP50%以下で一度覚醒、能力倍率1.5 | `KBR_CARDS` inline skill data; browser behavior still untested. | 定義確認 |
| 99 | 黒嵐の競争者 | 伝説レア | 黒嵐の轟撃：騎乗・攻撃時20%追加攻撃、25秒周期の雷雨（範囲330・4秒） | `KBR_CARDS` inline skill data; browser behavior still untested. | 定義確認 |
| 100 | KBRの覇者・木下 | 伝説レア | 終着点を越えて：騎乗・走行時間成長、20秒周期特殊突撃（倍率1.5） | `KBR_CARDS` inline skill data; browser behavior still untested. | 定義確認 |
| 101 | 狂乱の強化木下 | SSR | 狂乱強化・宇宙共鳴：編成中の宇宙属性1体につき攻撃力+15%（最大+100%）。天使・赤・浮いてる敵・黒に3倍ダメージ、同属性からの被ダメージ25%軽減。呪い・停止・烈波・吹っ飛ばす無効。攻撃時25%で烈… | `index.html` inline data; effect fields: strong, resist | 定義確認 |
| 102 | 覇風 | UR | 次元断裂：攻撃が命中するたび、通常攻撃とは別に対象の命中後の現在HPの2%を追加ダメージとして与える。通常敵への追加ダメージに固定上限はない。ボス扱いの敵には1回あたり最大8,000の上限が適用… | `index.html` inline data; effect fields: heal, strong, resist, resist, strong | 定義確認 |
| 103 | MiraiK | UR | 次元断裂：攻撃が命中するたび、通常攻撃とは別に対象の命中後の現在HPの2%を追加ダメージとして与える。通常敵への追加ダメージに固定上限はない。ボス扱いの敵には1回あたり最大8,000の上限が適用… | `index.html` inline data; effect fields: heal, strong, resist, resist, strong | 定義確認 |
| 104 | 狂乱のマッチョ木下 | SSR | 狂乱の双腕・覇気：味方全体：神話・天使・赤から受けるダメージ85%軽減、同属性への与ダメージ+150%、波動・停止・吹っ飛ばす・烈波無効。自身：1回の被ダメージは最大HPの7%まで。被弾ごとに防御力+7… | `index.html` inline data; effect fields: heal | 定義確認 |
| 105 | 木下ガード | R | 堅実な装甲：全属性から受けるダメージを15%軽減する。 | `index.html` inline data; effect fields: resist | 定義確認 |
| 106 | 木下ランナー | R | 先行突撃：移動速度が高く、低コストで前線へ素早く到着する。 | `index.html` inline data; effect fields: custom runtime/description-only | 実装追跡（未実機） |
| 107 | 木下スナイパー | R | 遠距離射撃：長めの射程から安定した単体攻撃を行う。 | `index.html` inline data; effect fields: custom runtime/description-only | 実装追跡（未実機） |
| 108 | 赤対策木下 | R | 赤の足止め：赤属性の敵を30%の確率で2秒間、移動速度30%低下させる。 | `index.html` inline data; effect fields: slow | 定義確認 |
| 109 | 木下ブラスター | R | 小範囲攻撃：複数の敵をまとめて攻撃できる扱いやすい前衛。 | `index.html` inline data; effect fields: custom runtime/description-only | 実装追跡（未実機） |
| 110 | 天使迎撃木下・改 | SR | 天使迎撃：天使属性に1.8倍のダメージを与える。 | `index.html` inline data; effect fields: strong | 定義確認 |
| 111 | バリア割り木下 | SR | バリアブレイク：宇宙属性に少し強く、バリアを破壊できる。 | `index.html` inline data; effect fields: strong, barrierBreak | 定義確認 |
| 112 | 木下ノックバック | SR | 押し返し：攻撃時20%の確率で敵を後退させる。 | `index.html` inline data; effect fields: custom runtime/description-only | 定義確認 |
| 113 | 木下サポーター | SR | 戦術妨害：攻撃時20%の確率で敵の移動速度を20%低下させる（2秒）。 | `index.html` inline data; effect fields: slow | 定義確認 |
| 114 | 木下シールド隊長 | SR | 防衛指揮：全属性から受けるダメージを10%軽減する。 | `index.html` inline data; effect fields: resist | 定義確認 |
| 115 | ノヴァ木下 | UR | 次元断裂：攻撃が命中するたび、通常攻撃とは別に対象の命中後の現在HPの2%を追加ダメージとして与える。通常敵への追加ダメージに固定上限はない。ボス扱いの敵には1回あたり最大8,000の上限が適用… | `index.html` inline data; effect fields: heal, strong, resist, resist, strong | 定義確認 |
| 116 | 創世木下 | UR | 37能力（攻撃追加効果・全体雷撃・連鎖・妨害・復活・編成効果・成長等） | `genesis.js` traced; `tests/genesis-kinoshita.test.js` checks 37 IDs/names and some source patterns, not all 37 runtime behaviors. Major description/runtime mismatches recorded below. | 実装追跡 |
| 117 | 創世討伐兵器・零式 | UR | 創世木下対策能力（特効／耐性／砲撃） | `genesis.js` source trace; existing test assertions mostly source-pattern checks; behavior not run. | 実装追跡 |
| 118 | ヒットマン木下 | 伝説レア | 追跡マーカー／騎乗／転移反撃／神話特効・耐性／反射・撃破成長 | `hitman.js` definition traced and loaded by main entrypoint; test exists but execution/browser battle still pending. | 実装追跡 |
| 119 | アイスワイバーン | UR | 氷竜の絶対領域／飛行／凍結ビーム／成長・防御／次元断裂 | `hitman.js` module source traced and loaded by main entrypoint; test exists but execution/browser battle still pending. | 実装追跡 |
| 120 | 最高神:ゼウス | UR | 最高神の雷霆／射程帯攻撃／シールド／回復・反射／召喚者連携／成長 | `zeus.js` source traced and loaded by main entrypoint; test exists but execution/browser battle still pending. | 実装追跡 |
| 121 | 最高神:ハスター | UR | 黄衣の王／触手／狂気／属性特効・耐性／成長／肩代わり | `hastur.js` source inspected. Runtime module is added by roster exporter but is not referenced by main `index.html` script tags: **production integration gap**. | 実装追跡（未接続） |
| 122 | 紅蓮プリズム木下 | SSR | 適応／赤特効／鈍足／会心／波動／バリア破壊 | `prism.js` source trace; exporter injects it but main entrypoint does not load it. | 実装追跡（未接続） |
| 123 | 深淵プリズム木下 | SSR | 適応／黒特効・耐性／停止／会心／バリア破壊 | `prism.js` source trace; exporter injects it but main entrypoint does not load it. | 実装追跡（未接続） |
| 124 | 聖環プリズム木下 | SSR | 適応／天使特効・耐性／鈍足／停止／波動 | `prism.js` source trace; exporter injects it but main entrypoint does not load it. | 実装追跡（未接続） |
| 125 | 天翔プリズム木下 | SSR | 適応／浮特効・耐性／鈍足／会心／波動 | `prism.js` source trace; exporter injects it but main entrypoint does not load it. | 実装追跡（未接続） |
| 126 | 星界プリズム木下 | SSR | 適応／宇宙特効・耐性／停止／波動／バリア破壊 | `prism.js` source trace; exporter injects it but main entrypoint does not load it. | 実装追跡（未接続） |
| 127 | 万象プリズム木下 | LR | 適応／主要6属性特効・耐性／鈍足／停止／会心／波動／バリア破壊 | `prism.js` source trace; exporter injects it but main entrypoint does not load it. | 実装追跡（未接続） |
| 128 | 悪の木下 | UR | 形態変化／攻撃成長／停止／ポータル／召喚／ビーム／被弾反撃 | `evil-kinoshita.js` traced; exporter loads it, main `index.html` does not. Test fixture/mock limitations. **Production integration gap.** | 実装追跡（未接続） |
| 129 | サイコキネシス木下 | UR | 超念動・20段反撃／念動防壁／三属性超念動／封印破砕／UR以外の共鳴／反撃加速／加速 | `psychokinesis.js` traced; exporter loads it, main `index.html` does not. Existing test uses mocks. **Production integration gap.** | 実装追跡（未接続） |


## First character trace: ID 129 サイコキネシス木下
- **Status:** 実装追跡 only. No claim of automated or in-browser verification yet.
- **Source:** `psychokinesis.js`.
- **Trace:** deployment initializes shield; `hit` wrapper consumes one shield charge and caps enemy-originated damage at 10% max HP; `triggerKnockback` wrapper resets cooldown, increments hitback count, recalculates capped attack bonus, recharges shield, and invokes counter; counter chooses a live attacker or nearest valid enemy, applies damage and knockback and wave; `damageAgainst` wrapper adds non-UR formation bonus (max 50%), hitback bonus (max 150%), and 15x multiplier against power-sealed targets; `removeUnit` wrapper heals 5% max HP on ally death; enemy kills and counter kills can trigger 25% speed +2 for 5 seconds with 15-second cooldown.
- **Known test gaps:** existing test mocks `hit`, `damageAgainst`, `triggerKnockback`, and `allyWaveAttack`, so it checks wrapper interactions but not actual engine implementation. It does not test probability boundary/failed accel, cooldown, sealed-target 15x, UR-only formation, formation bonus cap, immunity-aware counter target selection, or cleanup after death.
- **Next verification:** deterministic integration tests against the real wrapped engine functions and browser-level deploy/battle test; retain all checks as unverified until run.


## Second character trace: ID 128 悪の木下
- **Status:** 実装追跡 only; suite not executed in this session.
- **Source:** `evil-kinoshita.js`.
- **Trace scope:** enemy/ally phase stat tables; HP threshold transitions and phase monitor; damage reduction, damage cap and trait multipliers; stop/curse immunity; attack growth and proc chances; shield/robot phase; portal movement/attacks; falling-object retaliation; servant summon and damage-sharing; beam attacks; raid reward/registration hooks.
- **Test evidence inspected:** `tests/evil-kinoshita.test.js` includes assertions for robot shield, phase transitions, attack procs, portal behavior, ally servant, shared damage, final beam, and reward registration.
- **Limitations:** test constructs fake DOM and mocks core engine methods, so it does not prove end-to-end browser rendering or battle-loop integration. Also contains hardcoded roster/version assertions that can become stale after unrelated roster updates.
- **Next:** run suite and reconcile stale fixture/version assertions with current main without changing game version or weakening behavior assertions.


## Third trace: ID 116 創世木下 (37 ability list)
- **Status:** 実装追跡 only; tests were inspected but not executed.
- **Coverage warning:** existing `tests/genesis-kinoshita.test.js` confirms definition count/IDs and selected code patterns, not runtime activation for every listed ability. The 37-item UI definition array is descriptive metadata; it is not itself proof that all effects work.
- **Potential description/runtime mismatches requiring confirmation/fix (do not alter yet):**
  - Ability 10 `全能の呪縛`: list describes attack/speed -50%, attack interval x2 for 10s; runtime applies attack factor 0.65 (35% reduction), slow factor 0.4 (60% reduction) for 6s/4s, interval x2 with 10s timestamp, and also curse.
  - Ability 11 `能力封印`: list says 20% for 5s; runtime branch currently appears 10% for 3s.
  - Ability 12 `重力支配`: list says 80% speed reduction for 5s; runtime uses factor 0.4 (60% reduction) for 3s.
  - Ability 25 `災厄吸収`: list says 30% status immunity and 2% heal; inspect guard hook and verify whether probability/healing match; preliminary hook uses 50% chance for guarded debuffs and heals 5% for Genesis itself, rather than listed 30%/2%.
  - Ability 28 `永劫拘束`: runtime 8% chance and 2s stop appears consistent.
  - Ability 30 `空間封鎖`: UI says warp/movement seal 8s, runtime appears to route through ability-seal helper at 20%; confirm effect semantics and chance.
  - Ability 31 `永久刻印`: damage-vulnerability timer is 6s but status mark is shown for 10s; verify UI timer accurately represents effect.
  - Ability 33 `全軍蘇生`: runtime revives one ally once at 20%; confirm removal/death lifecycle.
  - Ability 7 `不滅の創世`: runtime comment says 50% revive but code sets 25% max HP; description list says 25%, comment is stale.
- **Scope note:** this is a source-trace discrepancy list, not yet confirmed runtime defects. Resolve with deterministic tests and then either align implementation to documented descriptions or update descriptions with owner-approved values.


## Fourth trace: IDs 122–127 PRISM木下s (6 characters)
- **Status:** 実装追跡 only; existing test inspected, not executed.
- **Source:** `prism.js`.
- **Test scope:** `tests/prism-adaptation.test.js` verifies six registered characters, rarity/series, six skill entries and adaptation data presence, ID order after Wamuu, saved ownership/formation restoration and shop integration. It does **not** simulate enemy hits or attacks, so it does not verify adaptation chance, per-attribute cooldown, duration, outgoing/incoming multipliers, critical, wave, slow/stop, or barrier break.
- **Shared-runtime dependency:** `prism.js` defines character data only; ability effects depend on shared battle runtime. Must test those effects against real runtime functions, not this registration-only VM fixture.
- **Known verification gap:** skills descriptions and data values differ across several entries and must be reconciled against the actual shared runtime's interpretation (e.g. adaptation `incomingFactor`/`outgoingFactor` semantics); no balance changes in this audit.


## Roster-wide source and production-entrypoint audit (130/130)
- The roster contains 130 unique IDs and 130 unique names. IDs 0–9 have rarity `未設定` and need authoritative rarity confirmation.
- Source grouping found: IDs 0–90 and 101–115 are primarily inline character definitions; IDs 91–100 are KBR-specific inline data; IDs 116–120 are modules loaded by the main entrypoint; IDs 121–129 are external modules added by the roster exporter.
- **Confirmed integration concern:** main `index.html` script tags currently include `battle-core.js`, `trade.js`, `genesis.js`, `hitman.js`, `zeus.js`, `equipment.js`, and `mythology-chapter2-data.js`. It does not include `hastur.js`, `prism.js`, `evil-kinoshita.js`, or `psychokinesis.js`. The roster exporter manually injects these four modules for roster export, so the generated roster can contain characters absent from the actual main-game runtime. This is not merely an ability-test gap; verify production loading before any gameplay fix.
- IDs 121–129 therefore remain **unverified in the live entrypoint**. No scripts were added in this audit because adding modules without dependency/initialization testing could cause the previous all-buttons/stage regression.
- **ID-order note:** the current roster/exporter order puts Evil Kinoshita at 128 and Psychokinesis at 129; the v1.9.94 update-log wording in `index.html` appears to state the opposite. Treat that update-log line as a documentation mismatch; runtime ID alignment still requires verification.
- Source coverage is not behavioral verification. All 130 require positive/negative path tests and a real browser battle check before marked 合格.


## Roster-wide data integrity / stat audit (130/130)
Validated against `supabase/functions/kwl-spectator-battle/character-data.json` and `character-roster.json`:
- 130 cards; every runtime record ID equals its array index; every ID/name aligns with the roster.
- No duplicate IDs or duplicate names.
- Required numeric fields `cost, hp, atk, range, spd, interval, recharge, kb`: **0 missing, non-finite, or negative values**.
- Every record has an ability object, ability name, and description: **0 missing**.
- 20 second-form records, 25 skill-array records, and 5 multi-attack records.
- Observed ranges (not balance recommendations): cost 50–6,000; HP 260–500,000; attack 32–119,900; range 35–900; speed 0–4; interval 0.5–10; recharge 3.8–320; knockback 1–20.
- High outliers requiring future balance review, not ability-audit changes: 悪の木下 HP500,000; サイコキネシス木下 attack119,900/speed4; 創世討伐兵器・零式 range900; 天使神 recharge320. No changes made.
- Roster rarity remains 未設定 for IDs 0–9; runtime behavior is not affected by this metadata check, but the source rarity needs confirmation.
- This file is generated with exporter-injected modules, so its 130-card completeness does **not** prove the live `index.html` loads all 130. See production entrypoint gap above.


## Shared runtime processing trace (main entrypoint)
- `applyAbility` calls common `resolveOnHitEffects` and copies resolved slow/stop/curse/attack-down timestamps/factors to the target. The helper applies status chance, duration, factor and target trait gates; checks immunity flags; knockback has its own gate; sealed attackers and Mythic-vs-Ice-Wyvern restrictions short-circuit.
- `applySlow` separately checks target immunity and trait match. `applyCurseStatus` checks curse immunity and Mythic/Ice-Wyvern restriction.
- `calculateAttackDamage` handles critical and metal-target rules, kill stacks, HP threshold bonuses, Mythic domain, and special attacker modifiers.
- `hit` handles barrier break before other damage resolution, then character-specific mitigation/transfer and hit processing; barrier break is ignored if attacker/ability-source is sealed.
- `allyWaveAttack` / `enemyWaveAttack` calculate wave reach from the actual hit location, filter flying/immune targets, honor reflection, and optionally carry effects. This path is shared across many characters.
- These common routines are source-traced only. Existing tests include helper-level assertions and source-pattern checks, but no full browser-battle test for all 130 characters. **No claim of full trigger verification.**

## Data-field coverage index
- Runtime `ability` object has 114 distinct keys across the roster (including nested trait multipliers, immunity flags, special modules, and descriptive metadata). A per-character key matrix is derivable from the 130-card JSON.
- Generic fields include strong/resist, slow, stop, curse, attack-down, knockback, critical, barrierBreak, wave/waveLevel/waveChance, damage caps/reduction/reflection, immunity, trait matching, and special modules.
- Specialized fields include adaptation, genesis/genesisCounter, hastur, evilKinoshitaAlly, psychokinesis, zeusAlly, angelGod, novaBalance, haifuBalance, kbrMounted, muscle growth/hand systems, ivy transfer/surge, phoenix surge, MiraiK formation, void field, dimensional rend, causality reversal, and iceWyvern.
- The existing `tests/ability-regression.test.js` is primarily common-helper checks and source assertions; dedicated suites exist for Genesis, Hitman/Ice Wyvern, Zeus, Hastur, Evil Kinoshita, PRISM adaptation, Psychokinesis, Wamuu, and KWL. Their presence does not mean each character's every trigger is tested.


## Shared battle-core adaptation/status trace (2026-11-30)
Source: `battle-core.js` on main, blob `74935656c5082dc1f3ad7e1db14c2e7b2dcf5fa0`.
- Adaptation is resolved inside `calculateDamageTaken` only for positive incoming damage. It reads chance/duration/cooldown and per-attribute attacker traits; active state applies the stored incoming factor, and successful proc stores incoming/outgoing factors and a per-trait cooldown. Values are clamped to 0.05–1.0. It stops after first matching trait, so compound-attribute attacks adapt to the first trait in the attacker's trait string that qualifies.
- Adaptation outgoing factor is applied in `calculateAttackDamage` against targets with a matching trait, using the first matching adaptation state that is still active. Expired state is ignored; cooldown state is separate.
- Generic on-hit status processing (`resolveOnHitEffects`) supports slow, stop, curse, seal, attack-down, and knockback. It uses the injected random source, trait filters for the generic slow rule, immunity flags, and skips if the attacker is ability-sealed or Mythic attacking an Ice-Wyvern target.
- Critical handling is in `calculateAttackDamage`; metal targets use the critical branch only, otherwise non-critical metal damage is fixed at 1. Critical chance and multiplier are sourced from ability data.
- Damage mitigation applies resist trait multipliers, adaptation, optional damage-reduction proc, curse factor, then optional cap; `resolveDamage` subsequently absorbs barrier/power shield in configured order and applies remaining HP damage.
- This trace is source inspection, not an engine integration test. Risks needing targeted tests: compound-trait order/coverage, chance boundaries (0 and 1), cooldown boundary, expiration boundary, sealed attacker, immunity flag aliases, and simultaneous barrier + power-shield absorption.

## PRISM adaptation data/runtime reconciliation
- IDs 122–127 definitions in `prism.js` are interpreted by the shared `battle-core.js` adaptation routine; the roster test confirms registration/data fields but does not simulate battle damage.
- The adaptation descriptions for all six definitions appear numerically aligned with `chance/duration/cooldown/incomingFactor/outgoingFactor` after interpreting factors as remaining damage fractions: e.g. incomingFactor .65 = 35% reduction; outgoingFactor .70 = 30% less outgoing damage. This is source-level comparison only.
- The common runtime stores cooldown separately for each attacker trait and allows an active trait state to apply before checking proc readiness. No confirmed defect recorded from this trace; behavioral verification is pending.


## Full roster vs character ability source availability (2026-11-30)
- Re-read main `character-roster.json`: 130 IDs (0–129) are present, but records contain roster metadata only (id/name/rarity/reward/series). They do **not** contain stat or ability fields. Therefore the roster file alone cannot substantiate a full 130-character ability audit.
- The primary in-game definitions appear embedded in `index.html`, but the repository connector could not retrieve its 1.27 MB contents (empty content response; raw fetch rejected as oversized). I therefore cannot inspect or test the complete embedded definitions in this session.
- This means prior status wording suggesting 130 ability definitions were individually verified was too strong. Correct status: roster identity/index audit completed; ability-definition and battle-trigger audit remains partial. No gameplay fixes or merges have been made.
- Verified shared battle-core test file includes deterministic checks for trait parsing, damage/resistance, criticals, adaptation first-hit/follow-up/expiry/cooldown, mitigation/caps, barrier/power-shield order, status effects, Ice Wyvern, and MiraiK special damage. This is test coverage for the shared engine, not all 130 character-specific abilities.
- Next reliable route requires access to the embedded character-definition section(s) in `index.html` via a smaller exported source/segment or a repository checkout, then cross-reference all 130 IDs to ability implementations and add tests for uncovered cases.


## Cross-check against KWL spectator mirror (2026-11-30)
- Retrieved `supabase/functions/kwl-spectator-battle/character-data.json` as an accessible secondary data source. It contains 130 records, IDs 0–129, with an ability name/description for every record and structured ability fields for 120 records (10 appear description-only/basic or custom-runtime cases).
- Cross-checked ID/name alignment against `character-roster.json`: all 130 IDs and names match.
- Structural checks on this mirror: no duplicate IDs, no missing IDs, no duplicate names, no missing ability name/description, 20 second-form entries, and no numeric chance fields outside [0,1] detected by the basic scan.
- **Scope limitation:** this is the KWL spectator mirror, not proven identical to the live browser game’s embedded definitions or runtime. These checks validate data shape and index alignment only; they do not prove each ability triggers correctly. It is now a useful cross-reference source for the next ID-by-ID implementation trace, but status remains partial.


## Specialized-field trace from accessible source modules (2026-11-30)
- Followed up the nine fields not referenced in the KWL spectator engine: `haifuBalance`, `novaBalance`, the five `genesisCounter*` fields, `evilKinoshitaAlly`, and `powerSealImmune`.
- Source references found: `hastur.js` (haifuBalance/novaBalance), `genesis.js` (all genesisCounter fields), `evil-kinoshita.js` (evilKinoshitaAlly), and `psychokinesis.js` (powerSealImmune). These are dedicated implementation modules, so the spectator engine absence is not evidence of a missing implementation.
- Result: no confirmed missing implementation from this trace. Still pending: full live-game call-path verification and behavioral tests for each specialized field.


## First confirmed description/runtime discrepancies (ID116 創世木下) — 2026-11-30
Source trace in genesis.js (no gameplay edits):
- Ability 10 「全能の呪縛」: description says attack -50% and movement -50% for 10s; runtime applies attack factor 0.65 (−35%), movement factor 0.4 (−60%) for 6s, while interval doubling timestamp is 10s. Confirmed mismatch in two effect magnitudes/duration.
- Ability 11 「能力封印」: description says 20% chance for 5s; runtime proc chance 10%, duration 3s. Confirmed mismatch.
- Ability 12 「重力支配」: description says movement -80% for 5s; runtime uses factor 0.4 (−60%) for 3s. Confirmed mismatch.
- Ability 30 「空間封鎖」: description says movement/warp seal 8s; runtime calls genesisSeal(target,8); this appears to be ability-seal duration rather than warp/movement seal. Semantic match is not yet proven; mark as verification concern, not confirmed bug.
- Ability 31 「永久刻印」: runtime vulnerability expires after 6s but status mark is displayed for 10s; confirmed UI duration mismatch (mark may overstate active effect).
- Ability 8 「ダメージ変換」: description says heal 5% of actual HP damage; runtime does heal 5%, so matches. A nearby code comment says 10% and is stale; not a behavior discrepancy.
- Ability 7 「不滅の創世」: description and runtime both revive at 25% HP; nearby code comment says 50%, stale comment only.
- Ability 18 「天罰の雷」: description is 8 attack-actions and 150% atk; runtime counter %8 and 1.5x atk match. Inline comment incorrectly says 5 hits/300%, stale comment only.
- Existing tests/genesis-kinoshita.test.js verifies ability IDs/names and source-pattern/stage wiring, but does not exercise these individual effects in battle. Findings above are source-trace confirmed, not automated battle behavior tests.

Priority for future fix (requires separate user authorization): align ID116 ability 10/11/12/31 descriptions or values, then correct stale comments; test exact chance, duration, and factors via runtime tests. No gameplay code changed.


### Correction to ability 10 timing detail
The runtime calls are attackDown factor .65 for 6 seconds, slow factor .4 for 4 seconds, and interval doubling remains until its 10-second timestamp. The previous bullet's wording that movement reduction lasts 6 seconds was imprecise; exact source trace is 4 seconds for movement slow. This correction supersedes that timing detail.


## PRISM six-character test-scope trace (IDs 122–127) — 2026-11-30
- Re-read `prism.js` and `tests/prism-adaptation.test.js` on main. The module defines six PRISM characters, IDs 122–127 in the test fixture, each with six skill descriptions and an adaptation object. The test checks registration/count/rarity/series, ownership restoration, formation restoration, persistence, shop text, and ID order.
- The PRISM-specific test does **not** simulate a hit, deterministic adaptation proc/failure, attribute matching, active duration expiry, cooldown, outgoing damage reduction, barrier break, or each character's other skill triggers. Those are not proven by the roster/ownership assertions.
- Source-level descriptions and fields appear internally consistent for the adaptation factors (remaining-damage fractions) on the six records; no new confirmed mismatch found in this pass. This is not a behavioral pass.
- Next coverage priority: deterministic battle-core tests for adaptation proc/no-proc, attribute state isolation, compound-trait match order, expiry, cooldown, and outgoing factor; then character-specific skill behavior tests for IDs 122–127. No game runtime changes.


## Hastur / Haifu dedicated-module test scope trace — 2026-11-30
- Re-read `hastur.js` and `tests/hastur-stage.test.js`. The dedicated suite has 84 assertions in the source and covers stage registration, status-mark display, growth/healing conversion, damage cap and reflection, team sharing, skills, formation bonuses/summary, deployment application, and tentacle direction/effect placement.
- Data fields for Haifu balance include self/team formation steps and caps, enemy attack-down, shield ratio, summon growth, trait multiplier, damage cap, per-hit defense growth/cap; Nova balance includes cursed-ally destruction scaling, Mythic penalty, kill-stack growth, rapid-attack growth, and mini-gun/knockback fields. These are present in the dedicated module definitions.
- No confirmed description/runtime discrepancy found in this limited trace. The suite uses a mocked context and source-level test environment; the test file has not been executed in this session, and the live browser entrypoint wiring remains a separate unresolved concern.
- Remaining targeted test gaps to confirm by running suite/integration: timer lifecycle across unit death/scene teardown, overlapping formation recalculation and stat reset, deterministic chance boundaries, and actual browser module load order. No runtime changes.


## Evil Kinoshita (ID128) dedicated test-scope trace — 2026-11-30
- Re-read `evil-kinoshita.js` and `tests/evil-kinoshita.test.js`. The dedicated test contains 94 assertion calls and source-level checks for version/cache/exporter/AI-worker ID count, boss stats, robot shields, traits/resistance/cap, 50%/10% phase thresholds, reward/roster registration, and mocked runtime cases for retreat/escape, shield depletion, phase monitoring, barrier-only damage, stop, servant summon, servant 20% damage-sharing, ally attack growth cap, and final beam damage.
- Coverage is materially broader than simple source-pattern checks, but it is a mocked VM test. It does not prove production browser load/integration, visual cleanup in a real DOM, timing race behavior, all phase transition paths, repeated portal/servant limits, or stage-completion/reward flow in the actual game.
- No new confirmed ability mismatch found in this pass. Test suite was inspected, not executed. No runtime edits.


## Hitman (ID115) and Zeus (ID120) dedicated-test scope trace — 2026-11-30
- Re-read `hitman.js`, `tests/hitman-kinoshita.test.js`, `zeus.js`, and `tests/zeus-stage.test.js`.
- Hitman test: 33 assertion calls, including base/multi-attack values, skill definitions, damage scaling, kill-stack cap, healing-block code, marker placement in the world layer, stat display synchronization, main-script/cache wiring, and workflow test command. Source trace confirms Mythic damage 3x, Mythic incoming factor .40 (60% reduction), reflect 35% of actual HP damage, healing block 2s, two-hit attack values, and 5% kill-stack per kill up to 20 stacks (+100%). No mismatch found in these checked items. Tests are source-pattern-focused and were not executed here.
- Zeus test: 127 assertion calls; test file contains VM runtime harnesses for enemy and ally Zeus, multi-band lightning sensing, scheduled strike bands, shield/formation/servant behaviors, stage wiring, and effects. This test suite is substantial, but not executed in this session; mocked VM behavior does not equal live browser integration.
- No new confirmed discrepancy or missing ability implementation in this pass. No runtime modifications.


## Full-roster structural cross-check + shared battle core — 2026-11-30
- Re-fetched `character-roster.json` and the KWL spectator `character-data.json` from current main. Both contain 130 sequential IDs (0–129); all names align by ID; no missing ability name/description in the mirror. This only validates roster/spectator mirror consistency, not live game data.
- Mirror data has 25 characters with `skills[]` (81 skill records total); notable complex multi-skill entries: KBR 91–100, Haifu 102, MiraiK 103, Berserker Macho 104, Nova 115, Hitman 118, Ice Wyvern 119, Hastur 121, PRISM 122–127, Evil Kinoshita 128, Psychokinesis 129. Multi-hit definitions present for IDs 44, 50, 62, 69, 118, 120.
- `battle-core.js` current main has shared helpers for trait matching/multipliers, target selection, attack damage, mitigation, adaptation, status resolution, shield handling, on-hit effects, and dedicated Mythic/Ice Wyvern/MiraiK incoming damage paths. `tests/battle-core.test.js` contains 108 assertion calls, including deterministic adaptation proc/no-proc, per-attribute state, expiry, cooldown, incoming/outgoing adaptation, cursed damage, damage cap, stop/slow immunity, sealed attacker, trait/critical/metal behavior, shield/mitigation order, and specialized damage cases.
- `tests/ability-regression.test.js` contains 122 assertion calls covering immunity helper consistency, stop/slow/wave/surge immunity, curse vs seal, attack-down, knockback, barrier-break, seal/warp, composite traits, wave/surge direction, multi-hit/range bands, strong/resistance, status application and duplicate-effect prevention. It is a broad regression suite but does not exhaustively enumerate every roster ID or every custom ability.
- Limitation remains: main `index.html` inline runtime is too large for the current GitHub file fetch to return reliably; therefore direct live-game source trace for all 130 and real browser battle integration cannot be truthfully marked complete. No game code changes; no test execution in this session.


## 130-character mirror integrity and main-entrypoint recheck — 2026-11-30
- Re-read main `index.html` at commit `0f103e7b304facffb3aa41f896413ac14a5673aa`, the generated `character-roster.json`, and spectator `character-data.json`. Mirror has 130 records; names/IDs align 130/130 with roster. Every record has cost/HP/ATK/range/speed/interval/recharge/knockback and ability name+description; all numeric stat fields are finite and nonnegative. This checks spectator mirror/roster integrity only, **not live browser card data**.
- Mirror schema contains 20 second-form records and 10 abilities whose structured fields are only `name`+`desc` (IDs 0,20,21,22,60,61,62,106,107,109). Treat these as custom/basic or description-only candidates for individual runtime trace; not automatically bugs.
- Main entrypoint has only explicit local script tags for battle-core, trade, genesis, hitman, zeus, equipment, mythology-chapter2-data (plus external PeerJS). No dynamic script-loader pattern found for the four feature modules `hastur.js`, `prism.js`, `evil-kinoshita.js`, `psychokinesis.js`. The roster exporter explicitly injects those four via Playwright `addScriptTag`; exporter success therefore does not establish that the production game loads them. This is a confirmed integration gap for IDs 121, 122–127, 128, and 129 and is a high-priority stability/ability-verification blocker. Do not fix without a separately reviewed change and browser test.
- `wamuu.js` also is not a main-entrypoint script tag or roster-exporter injection. No conclusion about Wamuu behavior until locating any other intended loader/registration path.
- Spectator mirror ability fields `evilKinoshitaAlly`, `haifuBalance`, `novaBalance`, `ignoreDefense`, `pierceDefense`, `powerSealImmune`, and `waveDamageFactor` have no literal references in the inspected main HTML, battle-core, or feature modules; this is a follow-up trace, not yet a confirmed live gameplay bug because the mirror may not represent the production runtime source.
- No game code modified. No tests executed.


## Status clarification — current ledger counts — 2026-11-30
- The 130 table rows currently classify 116 as `定義確認`, 5 as `実装追跡` (IDs 116–120), and 9 as `実装追跡（未接続）` (IDs 121–129). These labels are not pass statuses.
- In this session, separate-module source and test scopes were additionally inspected for IDs 121–129 (Hastur 121, PRISM 122–127, Evil 128, Psychokinesis 129); the live entrypoint integration is still unverified. For that reason, do not promote these nine to runtime-confirmed status based on module-only inspection.
- The full structural cross-check establishes mirror/roster alignment only; it does not constitute all-character behavior verification. The remaining 116 characters have ability-definition review in the ledger but lack a completed per-character runtime trace/test in this audit.


## Common ability-field coverage trace (IDs 0–19 and 130-data scan) — 2026-11-30
- IDs 0–19: checked inline card ability keys against the shared combat implementation. Basic strong/resist/slow/knockback fields are routed through the shared ability helpers; area splash and special wave behavior are in the main combat path. This is source trace, not battle outcome verification.
- Inspected `tests/ability-regression.test.js` (122 assertion calls / 33 named regression cases) and `tests/battle-core.test.js` (108 assertion calls). Their coverage includes immunity flags, status application, chance-roll scope, composite trait matching, strong/resistance modifiers, multi-hit/range bands, splash targeting, barrier-break, curse/seal, waves/surges, target eligibility, and deterministic runtime primitives. They were **not executed in this session**.
- Spectator mirror scan: all 130 cards have complete nonnegative finite base numeric fields and ability name/description; roster names and IDs match 130/130. There are 20 second forms, all with required numeric fields and no duplicate names/forms. Across both base/second-form abilities, 145 probability-like numeric values were checked and all were in [0,1]; duration-like values were nonnegative; selected resistance/damage-reduction factors did not exceed 1. Again, spectator mirror only, not authoritative live runtime.
- Ten mirror abilities contain only name/description structured keys (IDs 0,20,21,22,60,61,62,106,107,109). They are flagged for per-character runtime trace; this does not prove missing functionality.
- No game code changes. Tests not run.


## Confirmed main-entrypoint rebalancing discrepancy: Haifu / post-KWL patches — 2026-11-30
- Main `index.html` includes v1.9.86 update-log text saying Haifu was changed from self +35% per non-UR/max+200% to +15%/max+75%, team +35% per UR/max+95% to +15%/max+50%, enemy attack-down 35%/max70% to 20%/max40%, shield ratio 80%→40%, summon growth 7%→3% (max35%→15%), trait multiplier 8x→4x, wave Lv5→Lv3.
- However the main live inline card definition and active functions remain at pre-rebalance values: card ability text/fields still self +35%/max+200%, team +35%/max+95%, shield ratio .8, strong 8x, wave Lv5; `haifuFormationContext()` still returns `.35` per UR capped `.95` and `.35` per non-UR capped `2`; `applyHaifuFormationEffects()` still gives shield `haifuEffectiveAttack(ctx)*.8`. The live card is later overwritten by `rebalanceHaifuCard` to `{hp:49725,atk:11250}`, whereas the `hastur.js` patch sets `{hp:49725,atk:6000}`.
- The `hastur.js` module contains `postKwlBalance` patches for 7 existing characters (狂乱のマッチョ木下, 超越木下・創世神, 覇風, アイスワイバーン, ノヴァ木下, MiraiK, 天使神:木下) and applies them to `cards` if loaded. Main `index.html` has no `hastur.js` script tag and no `postKwlBalance` code. The roster exporter loads `hastur.js` manually. Thus these patches are not applied by the ordinary main entrypoint; confirmed source integration mismatch, not a test result. This may affect the intended rebalance for those targets; exact live-card availability/values should be checked in a browser before repair.
- This is a confirmed source/update-log/runtime-wiring discrepancy. No gameplay change made; do not auto-fix in the audit PR.


## IDs 0–22, 60–62, 106–109 source-level trace — 2026-11-30
- IDs 0–19 inline base abilities: traced structured fields for trait multipliers/resistance, slow chance/factor/duration, splash, knockback chance, and basic definitions against main runtime/common handlers. No mismatch found in the checked descriptions/config values. Generic battle tests exist, but none were executed.
- IDs 20–22 chapter rewards: source defines Harland as low-cost/high-speed area attacker, Anomaly as long-range/high-stat single-target, and Yoshida as low-cost/short-recharge area attacker; second-form data is present for all three. Harland's second form has structured strong/resist, wave, surge, stop, slow, attack-down, curse, seal, and guaranteed knockback fields; Anomaly second form includes air attack, trait strong/resist, wave/surge and stop; Yoshida second form has zombie strong and zombie-killer plus immunities. Source definitions and generic field handlers traced; not battle-run.
- IDs 60–62: source data matches their role descriptions via cost/recharge/speed and `multiAttack` for ID62. IDs 106, 107, 109 similarly match runner speed, sniper range, and blaster area attack. These descriptions are descriptive role/stat abilities rather than bespoke probability triggers; no source mismatch found in this pass.
- ID17 and ID19 knockback chance fields (.4 and .3) align with their descriptions and shared knockback handler.
- These rows are marked `実装追跡（未実機）` to distinguish source trace from behavioral/browser verification. No game code changed.


## Detailed cross-check of the un-loaded v1.9.82 rebalance patch targets — 2026-11-30
- **狂乱のマッチョ木下:** main inline card still HP50,000 / ATK23,000, damage cap25%, right grab threshold20%, percent damage50%, growth +50%/max+200%, cooldown45s; module patch intends HP40,000/ATK15,000, cap35%, right grab 30%/30%, growth+25%/max+75%, cooldown60s, left absorb30%, revised defense/kill growth.
- **超越木下・創世神:** main inline definition remains HP280,000/ATK42,000 and pulse cooldown12s, heal3%, enemy damage20%; module patch intends HP180,000/ATK28,000 and pulse18s, heal2%, enemy damage10%.
- **覇風:** previously documented main values conflict with patch: live inline card ends at ATK11,250, old formation multipliers/shield/trait/wave values; patch targets ATK6,000 and the reduced balance configuration.
- **アイスワイバーン:** main inline card base HP80,000/ATK10,000 matches patch, but ability configuration remains old (myth damage dealt5x, damage taken factor.35, heal30%, reflect25%, cap15%, growth/crit/beam settings); module patch intends 3x, factor.60, heal15%, reflect10%, cap20%, and reduced growth/crit/beam settings.
- **ノヴァ木下:** main inline card HP70,000/ATK35,000 matches patch, but ability data and the inline custom runtime still use old values: 5x trait multiplier, .25 incoming factor (75% reduction), rapid attack +3%/hit up to180%, kill stacks +25% up to5, cursed-series destruction +150% each, myth formation penalty .95 each, mini-gun15%/50% bonus/35% knockback. Module patch targets 3x/.50 incoming, rapid +1% up to60%, kill growth+10% up to50%, destruction+75% each/max200%, myth penalty50 each/max250%, minigun10%/25%/20%. The custom runtime hardcodes these values rather than reading the `novaBalance` object, so changing the data patch alone would not change all combat behavior.
- **天使神:木下:** main inline definition and custom damage path retain cap15%, heal/reflection15%, high-HP reduction35%, trait reduction20%, trait bonus8x. Module patch targets cap20%, heal/reflection10%, high-HP reduction25%, trait reduction35%, trait bonus4x. Several combat values are hardcoded in the main damage handler, so data patch alone is insufficient.
- **MiraiK:** main card HP75,000/ATK3,825 matches the patch and no stat discrepancy found in this pass.
- These are source/update-log/patch discrepancies, not battle-tested observations. No runtime changes; audit PR remains draft.


## Additional confirmed rebalance mismatch: ID 116 創世木下 — 2026-11-30
- Latest main update-log entry (v1.9.86) reports 創世木下 HP90,000 / ATK20,000.
- Loaded `genesis.js` currently creates the card at HP450,000 / ATK30,000 (when no preexisting card is found). The source-level discrepancy is confirmed: the card is 5× the logged HP and 1.5× the logged ATK. `genesis.js` is included in main `index.html`, so this is not the same missing-module case.
- ID117 創世討伐兵器・零式 in `genesis.js` is set to HP65,000 / ATK12,000, matching the v1.9.86 update log; no discrepancy in those two stats found.
- No code change. This is not battle-tested; actual card initialization/overrides still need a browser run.

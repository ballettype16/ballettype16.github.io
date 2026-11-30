assets フォルダの使い方（バレエタイプ診断16 ver.1.5）
==================================================

assets/
├─ characters/   キャラクター画像（16タイプ）
│    TEPS.png TEPC.png IEPS.png IEPC.png
│    TEGS.png TEGC.png IEGS.png IEGC.png
│    TDPS.png TDPC.png IDPS.png IDPC.png
│    TDGS.png TDGC.png IDGS.png IDGC.png
│    ※ ver.1.4 の images フォルダにある 16 枚をそのまま移動してください
│
├─ icons/        SNSアイコン
│    instagram.svg  x.svg  line.svg  link.svg
│    ※ ver.1.4 の images フォルダにある 4 つをそのまま移動してください
│
├─ logo/         タイトルロゴ（任意）
│    title-logo.png
│    ※ 置くとタイトル画面に画像ロゴが表示されます。
│      置かない場合は「バレエタイプ診断16」の文字が表示されます。
│
└─ background/   背景画像（任意・診断画面以外に表示）
     background.png
     ※ 置くとタイトル・結果・結果一覧・タイプ一覧の背景に表示されます。

キャラクター画像は「英字４文字.png」（例：TEPS.png）で、次の順に自動で探します。
  1. assets/characters/   2. assets/   3. images/（ver.1.4 の場所）
どこに置いても表示されますが、assets/characters/ にまとめるのがおすすめです。
※ ファイル名は大文字・小文字も区別されます（GitHub Pages では teps.png は TEPS.png と別物扱い）。

ファイル名や拡張子を変えたい場合は、script.js 冒頭の
TITLE_LOGO_IMAGE / BACKGROUND_IMAGE / CHARACTER_IMAGE_DIRS / CHARACTER_IMAGE_EXT を書き換えてください。

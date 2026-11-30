/* =========================================================
   バレエタイプ診断16  ver.1.5
   ========================================================= */

/* ---------- 画像素材の設定（assets フォルダ） ---------- */
// タイトルロゴ画像：ファイルを置くと自動で表示。無い場合は「バレエタイプ診断16」の文字を表示
const TITLE_LOGO_IMAGE = "./assets/logo/title-logo.png";
// 背景画像（診断画面以外）：ファイルを置くと自動で反映。無い場合は背景色のみ
const BACKGROUND_IMAGE = "./assets/background/background.png";
// キャラクター画像（「英字４文字.png」例：TEPS.png）を探すフォルダ
// 先頭から順に探し、見つからなければ次のフォルダを試します
const CHARACTER_IMAGE_DIRS = [
    "./assets/characters/",
    "./assets/",
    "./images/"
];
const CHARACTER_IMAGE_EXT = ".png";

/* ---------- 結果一覧（診断履歴）の保存設定 ---------- */
const HISTORY_STORAGE_KEY = "balletTypeDiagnosis16_history";
const HISTORY_MAX = 100;

// 16タイプごとの「考案済みワード」の定義
const typeNames = {
    "TEPS": "ドン・キホーテ タイプ",
    "TEPC": "サタネラ タイプ",
    "IEPS": "ピーターパン タイプ",
    "IEPC": "タリスマン タイプ",
    "TEGS": "くるみ割り人形 タイプ",
    "TEGC": "ゼンツァーノ タイプ",
    "IEGS": "シンデレラ タイプ",
    "IEGC": "エチュード タイプ",
    "TDPS": "パリの炎 タイプ",
    "TDPC": "シェヘラザード タイプ",
    "IDPS": "ザ・カブキ タイプ",
    "IDPC": "カルメン タイプ",
    "TDGS": "ジゼル タイプ",
    "TDGC": "ラ・シルフィード タイプ",
    "IDGS": "マノン タイプ",
    "IDGC": "セレナーデ タイプ"
};

// 16パターンごとの「解説テキスト」
const typeDescriptions = {
    "TEPS": `あなたにオススメのバレエ作品は“ドン・キホーテ タイプ”です。<br>
古くから上演されてきた王道作品であり、パワフルで情熱的な舞台は、まさにあなたにピッタリ！<br>
喜劇系の作品なので、見終わった後も明るい気分で過ごせることでしょう。<br>
世界観に長い時間浸れるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・ドン・キホーテ<br>
・海賊（プティパ版）<br>
・エスメラルダ（ペロー版）<br>
・ナポリ<br>
・せむしの仔馬`,
    "TEPC": `あなたにオススメのバレエ作品は“サタネラ タイプ”です。<br>
古くから上演されてきた王道作品であり、パワフルで情熱的な舞台は、まさにあなたにピッタリ！<br>
喜劇系の作品なので、見終わった後も明るい気分で過ごせることでしょう。<br>
比較的短い時間で、さっと簡単に楽しめるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・サタネラ（グラン・パ・ド・ドゥ）<br>
・アルレキナーダ（グラン・パ・ド・ドゥ）<br>
・人形の精<br>
・薔薇の精`,
    "IEPS": `あなたにオススメのバレエ作品は“ピーターパン タイプ”です。<br>
100年以内に作られた新しめの作品であり、パワフルで情熱的な舞台は、まさにあなたにピッタリ！<br>
喜劇系の作品なので、見終わった後も明るい気分で過ごせることでしょう。<br>
世界観に長い時間浸れるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・ピーターパン<br>
・アラジン<br>
・ドラゴン・クエスト<br>
・こうもり`,
    "IEPC": `あなたにオススメのバレエ作品は“タリスマン タイプ”です。<br>
100年以内に作られた新しめの作品であり、パワフルで情熱的な舞台は、まさにあなたにピッタリ！<br>
喜劇系の作品なので、見終わった後も明るい気分で過ごせることでしょう。<br>
比較的短い時間で、さっと簡単に楽しめるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・タリスマン（グラン・パ・ド・ドゥ）<br>
・ボレロ<br>
・ダイアナとアクテオン（グラン・パ・ド・ドゥ from エスメラルダ）`,
    "TEGS": `あなたにオススメのバレエ作品は“くるみ割り人形 タイプ”です。<br>
古くから上演されてきた王道作品であり、流麗でエレガンスな舞台は、まさにあなたにピッタリ！<br>
喜劇系の作品なので、見終わった後も明るい気分で過ごせることでしょう。<br>
世界観に長い時間浸れるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・くるみ割り人形<br>
・眠れる森の美女<br>
・白鳥の湖<br>
・パキータ<br>
・ライモンダ<br>
・ラ・フィーユ・マル・ガルデ<br>
・コッペリア`,
    "TEGC": `あなたにオススメのバレエ作品は“ゼンツァーノ タイプ”です。<br>
古くから上演されてきた王道作品であり、流麗でエレガンスな舞台は、まさにあなたにピッタリ！<br>
喜劇系の作品なので、見終わった後も明るい気分で過ごせることでしょう。<br>
比較的短い時間で、さっと簡単に楽しめるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・ゼンツァーノの花祭り（グラン・パ・ド・ドゥ）<br>
・騎兵隊の休息<br>
・レ・シルフィード<br>
・マルキタンカ`,
    "IEGS": `あなたにオススメのバレエ作品は“シンデレラ タイプ”です。<br>
100年以内に作られた新しめの作品であり、流麗でエレガンスな舞台は、まさにあなたにピッタリ！<br>
喜劇系の作品なので、見終わった後も明るい気分で過ごせることでしょう。<br>
世界観に長い時間浸れるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・シンデレラ<br>
・ジュエルズ<br>
・シルヴィア（アシュトン版）<br>
・真夏の夜の夢（バランシン版）`,
    "IEGC": `あなたにオススメのバレエ作品は“エチュード タイプ”です。<br>
100年以内に作られた新しめの作品であり、流麗でエレガンスな舞台は、まさにあなたにピッタリ！<br>
喜劇系の作品なので、見終わった後も明るい気分で過ごせることでしょう。<br>
比較的短い時間で、さっと簡単に楽しめるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・エチュード<br>
・真夏の夜の夢（アシュトン版）<br>
・バレエの情景`,
    "TDPS": `あなたにオススメのバレエ作品は“パリの炎 タイプ”です。<br>
古くから上演されてきた王道作品であり、パワフルで情熱的な舞台は、まさにあなたにピッタリ！<br>
悲劇・教訓系の作品なので、見終わった後も深く余韻を楽しめるでしょう。<br>
世界観に長い時間浸れるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・パリの炎<br>
・ラ・バヤデール<br>
・エスメラルダ（プティパ版）<br>
・ファラオの娘`,
    "TDPC": `あなたにオススメのバレエ作品は“シェヘラザード タイプ”です。<br>
古くから上演されてきた王道作品であり、パワフルで情熱的な舞台は、まさにあなたにピッタリ！<br>
悲劇・教訓系の作品なので、見終わった後も深く余韻を楽しめるでしょう。<br>
比較的短い時間で、さっと簡単に楽しめるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・シェヘラザード<br>
・春の祭典（ニジンスキー版）<br>
・火の鳥<br>
・ペトルーシュカ`,
    "IDPS": `あなたにオススメのバレエ作品は“ザ・カブキ タイプ”です。<br>
100年以内に作られた新しめの作品であり、パワフルで情熱的な舞台は、まさにあなたにピッタリ！<br>
悲劇・教訓系の作品なので、見終わった後も深く余韻を楽しめるでしょう。<br>
世界観に長い時間浸れるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・ザ・カブキ<br>
・海賊（熊川版）<br>
・スパルタクス<br>
・ノートルダムドパリ（プティ版エスメラルダ）<br>
・愛の伝説<br>
・バフチサライの泉<br>
・レ・ミゼラブル<br>
・イワン雷帝<br>
・スペードの女王`,
    "IDPC": `あなたにオススメのバレエ作品は“カルメン タイプ”です。<br>
100年以内に作られた新しめの作品であり、パワフルで情熱的な舞台は、まさにあなたにピッタリ！<br>
悲劇・教訓系の作品なので、見終わった後も深く余韻を楽しめるでしょう。<br>
比較的短い時間で、さっと簡単に楽しめるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・カルメン<br>
・若者と死<br>
・春の祭典（ベジャール版）`,
    "TDGS": `あなたにオススメのバレエ作品は“ジゼル タイプ”です。<br>
古くから上演されてきた王道作品であり、流麗でエレガンスな舞台は、まさにあなたにピッタリ！<br>
悲劇・教訓系の作品なので、見終わった後も深く余韻を楽しめるでしょう。<br>
世界観に長い時間浸れるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・ジゼル<br>
・ロミオとジュリエット<br>
・白鳥の湖（ヌレエフ版）`,
    "TDGC": `あなたにオススメのバレエ作品は“ラ・シルフィード タイプ”です。<br>
古くから上演されてきた王道作品であり、流麗でエレガンスな舞台は、まさにあなたにピッタリ！<br>
悲劇・教訓系の作品なので、見終わった後も深く余韻を楽しめるでしょう。<br>
比較的短い時間で、さっと簡単に楽しめるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・ラ・シルフィード<br>
・瀕死の白鳥<br>
・レ・シルフィード<br>
・ジゼル（第２幕）`,
    "IDGS": `あなたにオススメのバレエ作品は“マノン タイプ”です。<br>
100年以内に作られた新しめの作品であり、流麗でエレガンスな舞台は、まさにあなたにピッタリ！<br>
悲劇・教訓系の作品なので、見終わった後も深く余韻を楽しめるでしょう。<br>
世界観に長い時間浸れるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・マノン<br>
・オネーギン<br>
・椿姫（ノイマイヤー版）`,
    "IDGC": `あなたにオススメのバレエ作品は“セレナーデ タイプ”です。<br>
100年以内に作られた新しめの作品であり、流麗でエレガンスな舞台は、まさにあなたにピッタリ！<br>
悲劇・教訓系の作品なので、見終わった後も深く余韻を楽しめるでしょう。<br>
比較的短い時間で、さっと簡単に楽しめるのもポイント！<br><br>
<div class="recommend-title">【おすすめ作品一覧】</div>
・セレナーデ<br>
・大地の歌<br>
・マルグリットとアルマン（アシュトン版椿姫）`
};

/* ---------- タイプごとのカラー（4グループ） ---------- */
const COLOR_GROUPS = {
    group1: { types: ["TEPS", "TEPC", "IEPS", "IEPC"], main: "#e2b33c", light: "#fff2cc", dot: "#d4a373", shadow: "rgba(226, 179, 60, 0.45)" },
    group2: { types: ["TEGS", "TEGC", "IEGS", "IEGC"], main: "#6fa8dc", light: "#cfe2f3", dot: "#4a90e2", shadow: "rgba(111, 168, 220, 0.45)" },
    group3: { types: ["TDPS", "TDPC", "IDPS", "IDPC"], main: "#e06666", light: "#f4cccc", dot: "#e76f51", shadow: "rgba(224, 102, 102, 0.45)" },
    group4: { types: ["TDGS", "TDGC", "IDGS", "IDGC"], main: "#8e7cc3", light: "#d9d2e9", dot: "#9b51e0", shadow: "rgba(142, 124, 195, 0.45)" }
};

function getColorGroup(type) {
    for (const [group, info] of Object.entries(COLOR_GROUPS)) {
        if (info.types.includes(type)) return group;
    }
    return "";
}

function getTypeTheme(type) {
    return COLOR_GROUPS[getColorGroup(type)] ||
        { main: "#999999", light: "#eeeeee", dot: "#333333", shadow: "rgba(0, 0, 0, 0.2)" };
}

function getCharacterImageSrc(type, dirIndex = 0) {
    return `${CHARACTER_IMAGE_DIRS[dirIndex]}${type}${CHARACTER_IMAGE_EXT}`;
}

// キャラクター画像の <img> 属性（読み込み失敗時は次のフォルダを自動で試す）
function characterImgAttrs(type) {
    return `src="${getCharacterImageSrc(type)}" data-type="${type}" data-dir-index="0" onerror="characterImageFallback(this)"`;
}

function characterImageFallback(img) {
    const type = img.dataset.type;
    const next = Number(img.dataset.dirIndex || 0) + 1;
    if (!type || next >= CHARACTER_IMAGE_DIRS.length) {
        img.onerror = null;
        img.classList.add("image-missing");
        console.warn(`キャラクター画像が見つかりません: ${type}${CHARACTER_IMAGE_EXT}`);
        return;
    }
    img.dataset.dirIndex = String(next);
    img.src = getCharacterImageSrc(type, next);
}

// 解説テキストの【おすすめ作品一覧】以下から作品名を取り出す
function getRecommendedWorks(type) {
    const html = typeDescriptions[type] || "";
    const marker = html.indexOf("</div>");
    if (marker === -1) return [];
    return html
        .slice(marker + "</div>".length)
        .split(/<br\s*\/?>/i)
        .map(line => line.replace(/<[^>]*>/g, "").trim())
        .filter(line => line.length > 0);
}

function typeCardStyle(type) {
    const theme = getTypeTheme(type);
    return `--type-color:${theme.main};--type-light:${theme.light};--type-shadow:${theme.shadow};`;
}

/* =========================================================
   画面切り替え
   ========================================================= */
const SCREENS = {
    title: "title-screen",
    quiz: "quiz-section",
    result: "result-section",
    history: "history-section",
    types: "types-section"
};

function showScreen(name) {
    Object.entries(SCREENS).forEach(([key, id]) => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle("hidden", key !== name);
    });

    document.body.dataset.screen = name;

    if (name === "history") renderHistoryList();
    if (name === "types") renderTypeList();

    window.scrollTo(0, 0);

    // レイアウト確定後に文字サイズを調整
    requestAnimationFrame(fitVisibleCardTexts);
}

function startDiagnosis() {
    showScreen("quiz");
    updateQuizProgress();
}

/* =========================================================
   回答の進捗ゲージ
   ========================================================= */
const TOTAL_QUESTIONS = 28;

function updateQuizProgress() {
    const answered = document.querySelectorAll(
        '.mbti-options input[type="radio"]:checked'
    ).length;
    const fill = document.getElementById("quiz-progress-fill");
    const count = document.getElementById("quiz-progress-count");
    if (fill) fill.style.width = `${(answered / TOTAL_QUESTIONS) * 100}%`;
    if (count) count.textContent = `${answered}/${TOTAL_QUESTIONS}`;
}

document.addEventListener("change", (e) => {
    if (e.target.matches('.mbti-options input[type="radio"]')) {
        updateQuizProgress();
    }
});

/* =========================================================
   スライダー用の管理変数
   ========================================================= */
let currentSlide = 0;
let activeDotColor = "#333333";
let swipeEventsBound = false;
let savedResultImageBlob = null;
window.currentResultType = null;
window.currentDiagnosisScores = null;

/* =========================================================
   診断する
   ========================================================= */
function calculateResult() {

    // 1. 未回答チェック
    const totalQuestions = TOTAL_QUESTIONS;
    const checkedAnswers = document.querySelectorAll(
        '.mbti-options input[type="radio"]:checked'
    );

    if (checkedAnswers.length < totalQuestions) {
        alert("未回答の質問があります。");
        return;
    }

    // 2. スコア計算
    const scores = { T: 0, I: 0, E: 0, D: 0, P: 0, G: 0, S: 0, C: 0 };

    checkedAnswers.forEach((ans) => {
        const [targetCharacter, level] = ans.value.split("_");
        scores[targetCharacter] += parseInt(level, 10);
    });

    // 3. タイプ判定
    let type = "";
    type += scores.T > scores.I ? "T" : "I";
    type += scores.E > scores.D ? "E" : "D";
    type += scores.P > scores.G ? "P" : "G";
    type += scores.S > scores.C ? "S" : "C";

    const JapaneseTypeName = typeNames[type];
    if (!JapaneseTypeName) {
        console.error("未知の診断タイプ:", type);
        return;
    }

    // 4. Google Analytics
    if (typeof gtag === "function") {
        gtag("event", "diagnosis_complete", {
            result_type_name: JapaneseTypeName,
            result_type_code: type
        });
    }

    // 5. 結果一覧に保存
    saveHistoryEntry(type, scores);

    // 6. 回答をリセット（次回の診断に備える）
    document
        .querySelectorAll('.mbti-options input[type="radio"]:checked')
        .forEach(input => { input.checked = false; });
    updateQuizProgress();

    // 7. 結果を表示
    renderResult(type, scores, { fromHistory: false });
    showScreen("result");
}

/* =========================================================
   結果画面の描画（診断直後・結果一覧・共有URL 共通）
   ========================================================= */
function renderResult(type, scores, options = {}) {
    const JapaneseTypeName = typeNames[type];
    if (!JapaneseTypeName) return false;

    window.currentDiagnosisScores = { ...scores };
    window.currentResultType = type;
    savedResultImageBlob = null; // 別の結果の画像が共有されないようにリセット

    const colorGroup = getColorGroup(type);
    activeDotColor = getTypeTheme(type).dot;

    // タイプ表示
    document.getElementById("result").innerHTML = `
        <div class="result-label">
            あなたのタイプは…
        </div>

        <div class="result-type-name bg-${colorGroup}">
            ${JapaneseTypeName}
        </div>

        <div class="result-type-code color-${colorGroup}">
            （${type}）
        </div>
    `;

    // 画像
    const resultImg = document.getElementById("result-image");
    if (resultImg) {
        resultImg.classList.remove("image-missing");
        resultImg.dataset.type = type;
        resultImg.dataset.dirIndex = "0";
        resultImg.onerror = () => characterImageFallback(resultImg);
        resultImg.src = getCharacterImageSrc(type);
        resultImg.style.display = "block";
    }

    // グラフ
    renderResultCharts(scores);

    // 解説
    const descriptionBox = document.getElementById("result-description-box");
    if (descriptionBox) {
        descriptionBox.innerHTML = typeDescriptions[type];
        descriptionBox.className = "";
        descriptionBox.classList.add(`border-${colorGroup}`);
        descriptionBox.scrollTop = 0;
    }

    // 「←一覧へ戻る」は結果一覧から開いたときだけ表示
    const backBtn = document.getElementById("result-back-btn");
    if (backBtn) {
        backBtn.classList.toggle("hidden", !options.fromHistory);
    }

    initResultSlider();
    return true;
}

/* =========================================================
   スライダー制御
   ========================================================= */
function initResultSlider() {
    currentSlide = 0;
    updateSliderPosition();
    if (!swipeEventsBound) {
        setupSwipeEvents();
        swipeEventsBound = true;
    }
}

function goToSlide(index) {
    if (index < 0) index = 0;
    if (index > 2) index = 2;
    currentSlide = index;
    updateSliderPosition();
}

function updateSliderPosition() {
    const track = document.getElementById("sliderTrack");
    if (track) {
        track.style.transform = `translateX(-${currentSlide * 33.333}%)`;
    }

    const dots = document.querySelectorAll(".dot");
    dots.forEach((dot, idx) => {
        if (idx === currentSlide) {
            dot.classList.add("active");
            dot.style.backgroundColor = activeDotColor;
        } else {
            dot.classList.remove("active");
            dot.style.backgroundColor = "#b1b1b1";
        }
    });
}

function setupSwipeEvents() {
    const container = document.getElementById("sliderContainer");
    if (!container) return;

    let startX = 0;
    let startY = 0;
    let isDragging = false;
    let didSwipe = false;

    container.style.touchAction = "pan-y";

    container.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;

        startX = e.clientX;
        startY = e.clientY;
        isDragging = true;
        didSwipe = false;

        if (container.setPointerCapture) {
            container.setPointerCapture(e.pointerId);
        }
    });

    container.addEventListener("pointerup", (e) => {
        if (!isDragging) return;

        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;

        isDragging = false;

        // 縦方向の移動が大きい場合はフリックと判定しない
        if (Math.abs(deltaY) > Math.abs(deltaX)) {
            return;
        }

        const threshold = 50;

        if (Math.abs(deltaX) >= threshold) {
            didSwipe = true;
            if (deltaX < 0) {
                goToSlide(currentSlide + 1);
            } else {
                goToSlide(currentSlide - 1);
            }
        }
    });

    container.addEventListener("pointercancel", () => {
        isDragging = false;
        didSwipe = false;
    });

    // PCでのクリック操作
    container.addEventListener("click", (e) => {
        if (didSwipe) {
            didSwipe = false;
            return;
        }

        const rect = container.getBoundingClientRect();
        const clickX = e.clientX - rect.left;

        if (clickX < rect.width / 3) {
            goToSlide(currentSlide - 1);
        } else {
            goToSlide(currentSlide + 1);
        }
    });
}

/* =========================================================
   グラフ
   ========================================================= */
function renderResultCharts(scores) {

    function calcPercent(leftScore, rightScore) {
        const total = leftScore + rightScore;
        if (total === 0) {
            return 50;
        }
        return Math.round((rightScore / total) * 100);
    }

    const chartData = [
        { title: "原動力", left: "保守型(T)", right: "変革型(I)", percent: calcPercent(scores.T, scores.I), groupClass: "bar-group1" },
        { title: "価値観", left: "エンタメ型(E)", right: "教訓・哲学型(D)", percent: calcPercent(scores.E, scores.D), groupClass: "bar-group2" },
        { title: "感情", left: "情熱型(P)", right: "流麗型(G)", percent: calcPercent(scores.P, scores.G), groupClass: "bar-group3" },
        { title: "楽しみ方", left: "堪能・咀嚼型(S)", right: "勢い・刺激型(C)", percent: calcPercent(scores.S, scores.C), groupClass: "bar-group4" }
    ];

    let chartsHtml = "";

    chartData.forEach(item => {
        const colorClass = item.groupClass.replace("bar-", "color-");
        const displayTitle = item.percent >= 50
            ? `<span class="${colorClass}">${item.percent}% ${item.right.split("(")[0]}</span>`
            : `<span class="${colorClass}">${100 - item.percent}% ${item.left.split("(")[0]}</span>`;

        chartsHtml += `
            <div class="chart-row">
                <div class="chart-title">
                    ${item.title} : ${displayTitle}
                </div>

                <div class="chart-bar-area">
                    <span class="element-label left">${item.left}</span>

                    <div class="chart-track">
                        <div class="chart-fill ${item.groupClass}" style="width:${item.percent}%;"></div>
                        <div class="chart-dot" style="left:${item.percent}%;"></div>
                    </div>

                    <span class="element-label right">${item.right}</span>
                </div>
            </div>
        `;
    });

    document.getElementById("result-charts-container").innerHTML = chartsHtml;
}

/* =========================================================
   結果一覧（診断履歴）
   ========================================================= */
function loadHistory() {
    try {
        const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
        const list = raw ? JSON.parse(raw) : [];
        return Array.isArray(list) ? list : [];
    } catch (error) {
        console.warn("結果一覧を読み込めませんでした:", error);
        return [];
    }
}

function saveHistoryEntry(type, scores) {
    const list = loadHistory();
    list.unshift({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        type: type,
        scores: { ...scores },
        createdAt: new Date().toISOString()
    });

    try {
        localStorage.setItem(
            HISTORY_STORAGE_KEY,
            JSON.stringify(list.slice(0, HISTORY_MAX))
        );
    } catch (error) {
        console.warn("結果一覧に保存できませんでした:", error);
    }
}

function formatDateTime(isoString) {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return "";
    const pad = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function renderHistoryList() {
    const container = document.getElementById("history-list");
    if (!container) return;

    // 新しい順（保存時に先頭へ追加しているが、念のため日時でも並べ替え）
    const list = loadHistory()
        .filter(entry => entry && typeNames[entry.type] && entry.scores)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    if (list.length === 0) {
        container.innerHTML = `
            <div class="history-empty">
                まだ診断結果がありません。<br>
                タイトル画面の「診断する」から診断してみましょう！
            </div>`;
        return;
    }

    container.innerHTML = list.map(entry => `
        <button type="button" class="history-card"
            style="${typeCardStyle(entry.type)}"
            onclick="openHistoryResult('${entry.id}')">
            <span class="card-thumb">
                <img ${characterImgAttrs(entry.type)} alt="${typeNames[entry.type]}">
            </span>
            <span class="history-card-body">
                <span class="history-title">${typeNames[entry.type]}（${entry.type}）</span>
            </span>
            <span class="history-date">${formatDateTime(entry.createdAt)}</span>
        </button>
    `).join("");
}

function openHistoryResult(id) {
    const entry = loadHistory().find(item => item.id === id);
    if (!entry) return;
    if (renderResult(entry.type, entry.scores, { fromHistory: true })) {
        showScreen("result");
    }
}

/* =========================================================
   タイプ一覧
   ========================================================= */
let typeListRendered = false;

function renderTypeList() {
    if (typeListRendered) return;
    const container = document.getElementById("types-list");
    if (!container) return;

    container.innerHTML = Object.keys(typeNames).map(type => {
        const works = getRecommendedWorks(type);
        return `
        <div class="type-card" style="${typeCardStyle(type)}">
            <div class="type-card-left">
                <span class="card-thumb">
                    <img ${characterImgAttrs(type)} alt="${typeNames[type]}">
                </span>
                <div class="type-card-names">
                    <span class="type-card-name">${typeNames[type]}</span>
                    <span class="type-card-code">${type}</span>
                </div>
            </div>
            <div class="type-card-right">
                <div class="type-card-works-title">【おすすめ作品一覧】</div>
                <ul class="type-card-works">
                    ${works.map(w => `<li>${w}</li>`).join("")}
                </ul>
            </div>
        </div>`;
    }).join("");

    typeListRendered = true;
}

/* =========================================================
   カード内の文字サイズ自動調整
   ・結果一覧：タイプ名（英字４文字）を横一列に収める
   （一覧内の全カードで同じ文字サイズに統一）
   ・タイプ一覧：カードごとに、タイプ名と英字４文字を同じサイズでカード左半分に収める
   ========================================================= */
// 文字そのものの幅（小数点以下まで）を測る
function measureTextWidth(el) {
    const range = document.createRange();
    range.selectNodeContents(el);
    return range.getBoundingClientRect().width;
}

function fitTextsUniform(elements, maxPx, minPx) {
    if (!elements.length) return;

    elements.forEach(el => { el.style.fontSize = `${maxPx}px`; });

    let size = maxPx;
    elements.forEach(el => {
        const available = el.clientWidth;
        const needed = measureTextWidth(el);
        if (available > 0 && needed > available) {
            size = Math.min(size, maxPx * available / needed);
        }
    });

    size = Math.max(minPx, Math.floor(size * 10) / 10);
    const apply = () => elements.forEach(el => { el.style.fontSize = `${size}px`; });
    apply();

    // 文字の描画誤差で収まりきらない場合は少しずつ縮める
    const overflowing = () => elements.some(el => measureTextWidth(el) > el.clientWidth);
    while (size > minPx && overflowing()) {
        size = Math.max(minPx, size - 0.5);
        apply();
    }
}

function fitVisibleCardTexts() {
    const screen = document.body.dataset.screen;
    if (screen === "history") {
        fitTextsUniform(
            Array.from(document.querySelectorAll(".history-title")),
            18, 11
        );
    }
    if (screen === "types") {
        // タイプ一覧はカードごとに、タイプ名と英字４文字を同じサイズで左半分に収める
        document.querySelectorAll(".type-card-names").forEach(names => {
            fitTextsUniform(
                Array.from(names.querySelectorAll(".type-card-name, .type-card-code")),
                17, 9
            );
        });
    }
}

let resizeTimer = null;
window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(fitVisibleCardTexts, 150);
});

/* =========================================================
   診断結果カードを画像として保存
   ========================================================= */
async function saveResultCardImage() {
    const originalCard = document.querySelector(".result-card");

    if (!originalCard) {
        alert("診断結果カードを取得できませんでした。");
        return;
    }

    if (typeof html2canvas === "undefined") {
        alert("画像保存機能の読み込みに失敗しました。");
        return;
    }

    const saveButton = document.querySelector(".image-save-main-btn");

    if (saveButton) {
        saveButton.disabled = true;
        saveButton.style.opacity = "0.6";
        saveButton.textContent = "画像を作成中…";
    }

    let clone = null;

    try {
        // 1．結果カードを複製
        clone = originalCard.cloneNode(true);
        clone.id = "result-card-capture";

        // 2．キャプチャ用位置・サイズ
        clone.style.position = "fixed";
        clone.style.left = "-10000px";
        clone.style.top = "0";
        clone.style.width = `${originalCard.offsetWidth}px`;
        clone.style.height = `${originalCard.offsetHeight}px`;
        clone.style.maxHeight = "none";
        clone.style.overflow = "hidden";
        clone.style.transform = "none";

        // 3．2ページ目・3ページ目を非表示
        const page2 = clone.querySelector(".slide-page-2");
        const page3 = clone.querySelector(".slide-page-3");
        if (page2) page2.style.display = "none";
        if (page3) page3.style.display = "none";

        // 4．1ページ目だけを表示
        const track = clone.querySelector(".slider-track");
        if (track) {
            track.style.width = "100%";
            track.style.transform = "none";
            track.style.transition = "none";
        }
        const page1 = clone.querySelector(".slide-page-1");
        if (page1) {
            page1.style.width = "100%";
            page1.style.flex = "0 0 100%";
        }

        // ドットは表示（1ページ目をアクティブに）
        const dots = clone.querySelector(".dots-container");
        if (dots) {
            dots.style.display = "flex";
            dots.querySelectorAll(".dot").forEach((dot, idx) => {
                dot.classList.toggle("active", idx === 0);
                dot.style.backgroundColor = idx === 0 ? activeDotColor : "#b1b1b1";
            });
        }

        // 5．DOMに追加
        document.body.appendChild(clone);

        await new Promise(resolve => {
            requestAnimationFrame(resolve);
        });

        // 6．html2canvasで画像化
        const canvas = await html2canvas(clone, {
            backgroundColor: "#ffffff",
            scale: 2,
            useCORS: true,
            logging: false,
            imageTimeout: 15000,
            width: originalCard.offsetWidth,
            height: originalCard.offsetHeight
        });

        // 7．PNG化
        const blob = await new Promise(resolve => {
            canvas.toBlob(resolve, "image/png");
        });
        if (!blob) {
            throw new Error("画像データの生成に失敗しました。");
        }

        savedResultImageBlob = blob;

        // 8．ダウンロード
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = createResultImageFileName();
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 1000);

        // 9．保存完了メッセージ
        showTemporaryMessage("保存が完了しました");

    } catch (error) {
        console.error("診断結果画像の保存に失敗しました:", error);
        alert(
            "画像の保存中にエラーが発生しました。\n" +
            "もう一度お試しください。"
        );

    } finally {
        // 10．複製したカードを必ず削除
        if (clone) {
            clone.remove();
        }

        // 11．保存ボタンをもとに戻す
        if (saveButton) {
            saveButton.disabled = false;
            saveButton.style.opacity = "1";
            saveButton.textContent = "画像を保存";
        }
    }
}

function createResultImageFileName() {
    const resultName = typeNames[window.currentResultType] || "診断結果";
    return `バレエタイプ診断_${resultName}.png`;
}

/* =========================================================
   一時メッセージ
   ========================================================= */
function showTemporaryMessage(message) {
    const existing = document.getElementById("temporary-share-message");
    if (existing) {
        existing.remove();
    }

    const messageBox = document.createElement("div");
    messageBox.id = "temporary-share-message";
    messageBox.textContent = message;
    document.body.appendChild(messageBox);
    setTimeout(() => {
        messageBox.remove();
    }, 1800);
}

/* =========================================================
   結果URLを生成
   ========================================================= */
function createResultShareUrl() {
    const scores = window.currentDiagnosisScores;
    const resultType = window.currentResultType;

    if (!scores || !resultType) {
        return window.location.origin + window.location.pathname;
    }

    const params = new URLSearchParams();
    params.set("result", resultType);
    params.set("t", scores.T);
    params.set("i", scores.I);
    params.set("e", scores.E);
    params.set("d", scores.D);
    params.set("p", scores.P);
    params.set("g", scores.G);
    params.set("s", scores.S);
    params.set("c", scores.C);

    return window.location.origin + window.location.pathname + "?" + params.toString();
}

/* ===結果URLをコピー=== */
async function copyDiagnosisUrl() {
    const diagnosisUrl = createResultShareUrl();

    try {
        await navigator.clipboard.writeText(diagnosisUrl);
        showTemporaryMessage("URLをコピーしました");

    } catch (error) {
        const textarea = document.createElement("textarea");
        textarea.value = diagnosisUrl;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();

        try {
            document.execCommand("copy");
            showTemporaryMessage("URLをコピーしました");
        } catch (fallbackError) {
            alert("URLをコピーできませんでした。\n\n" + diagnosisUrl);
        }

        document.body.removeChild(textarea);
    }
}

/* ===Xでシェア=== */
function shareResultToX() {
    const resultName = typeNames[window.currentResultType] || "診断結果";
    const resultCode = window.currentResultType || "";
    const diagnosisUrl = createResultShareUrl();

    const postText =
        `私のバレエタイプは「${resultName}」でした！\n` +
        `（${resultCode}）\n\n` +
        `みんなは何タイプ？\n` +
        `#バレエタイプ診断`;

    const xWebIntent = "https://x.com/intent/post?" +
        new URLSearchParams({ text: postText, url: diagnosisUrl }).toString();

    const xAppUrl = "twitter://post?" +
        new URLSearchParams({ text: postText, url: diagnosisUrl }).toString();

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
        let appOpened = false;

        const onVisibilityChange = () => {
            if (document.hidden) {
                appOpened = true;
                document.removeEventListener("visibilitychange", onVisibilityChange);
            }
        };

        document.addEventListener("visibilitychange", onVisibilityChange);

        window.location.href = xAppUrl;

        setTimeout(() => {
            document.removeEventListener("visibilitychange", onVisibilityChange);
            if (!appOpened) {
                window.location.href = xWebIntent;
            }
        }, 1200);

    } else {
        window.open(xWebIntent, "_blank", "noopener,noreferrer");
    }
}

/* ===LINEでシェア=== */
function shareResultToLINE() {
    const resultName = typeNames[window.currentResultType] || "診断結果";
    const diagnosisUrl = window.location.origin + window.location.pathname;
    const shareText =
        `私のバレエタイプは「${resultName}」でした！\n` +
        `#バレエタイプ診断\n` +
        diagnosisUrl;
    const lineUrl = "https://line.me/R/msg/text/?" + encodeURIComponent(shareText);
    window.location.href = lineUrl;
}

/* ===Instagramでシェア=== */
async function shareSavedImageToInstagram() {
    if (!savedResultImageBlob) {
        alert(
            "共有する画像がありません。\n" +
            "先に「画像を保存」を実行してください。"
        );
        return;
    }

    const isAndroid = /Android/i.test(navigator.userAgent);
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isIOS) {
        const instagramAppUrl = "instagram://app";
        let appOpened = false;

        const onVisibilityChange = () => {
            if (document.hidden) {
                appOpened = true;
                document.removeEventListener("visibilitychange", onVisibilityChange);
            }
        };

        document.addEventListener("visibilitychange", onVisibilityChange);

        window.location.href = instagramAppUrl;

        setTimeout(() => {
            document.removeEventListener("visibilitychange", onVisibilityChange);
            if (!appOpened) {
                alert(
                    "Instagramアプリを起動できませんでした。\n\n" +
                    "先ほど保存した画像をInstagramから選択して投稿してください。"
                );
            }
        }, 1200);

        return;
    }

    if (isAndroid) {
        window.location.href =
            "intent://instagram.com/#Intent;" +
            "package=com.instagram.android;" +
            "scheme=https;" +
            "end";
        return;
    }

    window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
}

/* =========================================================
   URLから結果復元（共有リンクから開いた場合）
   ========================================================= */
function loadShareResultFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const resultType = params.get("result");
    if (!resultType || !typeNames[resultType]) {
        return false;
    }

    const scores = {
        T: Number(params.get("t")),
        I: Number(params.get("i")),
        E: Number(params.get("e")),
        D: Number(params.get("d")),
        P: Number(params.get("p")),
        G: Number(params.get("g")),
        S: Number(params.get("s")),
        C: Number(params.get("c"))
    };

    if (Object.values(scores).some(value => !Number.isFinite(value) || value < 0)) {
        return false;
    }

    // 共有URLは他人の結果の可能性があるため、結果一覧には保存しない
    if (!renderResult(resultType, scores, { fromHistory: false })) {
        return false;
    }
    showScreen("result");
    return true;
}

/* =========================================================
   画像素材の読み込み（ファイルがある場合のみ反映）
   ========================================================= */
function applyOptionalImage(src, onLoad) {
    if (!src) return;
    const img = new Image();
    img.onload = () => onLoad(src);
    img.src = src;
}

function initOptionalImages() {
    // タイトルロゴ
    applyOptionalImage(TITLE_LOGO_IMAGE, (src) => {
        const logoImg = document.getElementById("title-logo-img");
        const logoText = document.getElementById("title-logo-text");
        if (!logoImg || !logoText) return;
        logoImg.src = src;
        logoImg.classList.remove("hidden");
        logoText.classList.add("hidden");
    });

    // 背景画像（診断画面以外）
    applyOptionalImage(BACKGROUND_IMAGE, (src) => {
        document.documentElement.style.setProperty("--app-bg-image", `url("${src}")`);
    });
}

/* =========================================================
   初期化
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    initOptionalImages();

    if (!loadShareResultFromUrl()) {
        showScreen("title");
    }
});

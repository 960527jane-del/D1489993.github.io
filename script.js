// 占卜結果資料集中整理，方便後續修改
const divinationData = [
    {
        title: "大吉🌟",
        work: "貴人相助，計畫順利推展，是展現才華的好時機。",
        study: "思維清晰，記憶力極佳，考試或學習都能事半功倍。",
        love: "魅力四射！單身者有艷遇，有伴侶者感情升溫。",
        money: "財運亨通，投資有眼光，可能會有意外之財。",
        quote: "星光為你指路，好運正向你奔奔而來！"
    },
    {
        title: "中吉☀️",
        work: "按部就班就能獲得肯定，努力會被上司看見。",
        study: "保持專注，克服先前的瓶頸，進步顯著。",
        love: "平穩之中見真情，適合與心儀對象深入交流。",
        money: "收支平衡，適合做長遠的財務規劃。",
        quote: "穩紮穩打，時間會給你最好的答案。"
    },
    {
        title: "小吉🌤️",
        work: "偶有小挑戰，但都能順利解決，當作是磨練吧。",
        study: "進度有些緩慢，但不積跬步無以至千里，繼續堅持。",
        love: "需要多一點主動與包容，溝通是今天的關鍵。",
        money: "小有進帳，但容易有衝動消費，要注意控制預算。",
        quote: "即使是微小的一步，也是朝著光明前進。"
    },
    {
        title: "平流⛅",
        work: "日常任務繁多，保持耐心，避免粗心出錯。",
        study: "適合溫故知新，不要急於學習新進度。",
        love: "感情平淡是福，可以安排個小約會增加生活情趣。",
        money: "財運平平，不宜進行高風險投資。",
        quote: "平靜的水面下，孕育著未來的力量。"
    },
    {
        title: "轉機🔄",
        work: "面臨變動或選擇，勇敢跳出舒適圈會有意外收穫。",
        study: "換個學習方法或環境，會讓你茅塞頓開。",
        love: "關係可能出現變化，坦誠相對是最好的策略。",
        money: "財富重新分配的時機，審視你的理財策略。",
        quote: "每一個轉彎，都可能遇見更美的風景。"
    },
    {
        title: "潛伏🌑",
        work: "時機未到，不宜強出頭，適合默默準備實力。",
        study: "遇到難題不要氣餒，適合獨自沉澱思考。",
        love: "順其自然，不要急於求成，給彼此一點空間。",
        money: "守財為主，避免借貸或與人有金錢糾紛。",
        quote: "種子在發芽前，總要在黑暗的泥土裡等待。"
    },
    {
        title: "靈感✨",
        work: "創意爆發，你的獨特見解將解決團隊的難題。",
        study: "聯想力豐富，適合進行藝術或創作類的學習。",
        love: "製造一點小驚喜，會讓約會充滿浪漫氣息。",
        money: "直覺敏銳，可能在不經意間發現商機。",
        quote: "相信你的直覺，它是宇宙給你的悄悄話。"
    },
    {
        title: "挑戰⚡",
        work: "壓力較大，需要扛起責任，但度過後能力會大增。",
        study: "考驗意志力的時候到了，千萬不要半途而廢。",
        love: "容易因小事發生摩擦，記得深呼吸，退一步海闊天空。",
        money: "可能會有預期外的支出，要預留緊急預備金。",
        quote: "風箏逆風才能飛得更高，迎接挑戰吧！"
    },
    {
        title: "豐收🌾",
        work: "過去的努力終於結出果實，準備接受讚賞。",
        study: "成績亮眼，可以適當犒賞自己一下。",
        love: "感情開花結果，是告白或承諾的好時機。",
        money: "正財偏財皆旺，之前種下的投資開始回收。",
        quote: "你灑下的汗水，都化作了今日的點點星光。"
    },
    {
        title: "治癒🌿",
        work: "工作效率不佳時，不需要勉強，勞逸結合更重要。",
        study: "大腦需要休息，讓自己放空一下再來面對書本。",
        love: "過去的傷痕正在癒合，準備好迎接新的可能。",
        money: "花點錢買快樂或是投資健康，是非常值得的。",
        quote: "照顧好自己，你就是這世界上最珍貴的寶藏。"
    }
];

// DOM 元素
const divinationArea = document.getElementById('divination-area');
const resultArea = document.getElementById('result-area');
const crystalBall = document.getElementById('crystal-ball');
const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');

// 結果 DOM 元素
const resultTitle = document.getElementById('result-title');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultMoney = document.getElementById('result-money');
const resultQuote = document.getElementById('result-quote');

// 執行占卜
function performDivination() {
    // 按鈕與球的特效
    crystalBall.classList.add('shaking');
    drawBtn.disabled = true;
    drawBtn.textContent = '讀取星象中...';

    // 模擬計算延遲
    setTimeout(() => {
        // 隨機選取一個結果
        const randomIndex = Math.floor(Math.random() * divinationData.length);
        const result = divinationData[randomIndex];

        // 填入資料
        resultTitle.textContent = result.title;
        resultWork.textContent = result.work;
        resultStudy.textContent = result.study;
        resultLove.textContent = result.love;
        resultMoney.textContent = result.money;
        resultQuote.textContent = result.quote;

        // 切換畫面
        crystalBall.classList.remove('shaking');
        divinationArea.classList.remove('active');
        resultArea.classList.add('active');
        
        drawBtn.disabled = false;
        drawBtn.textContent = '抽取今日運勢';
    }, 1500); // 1.5秒動畫
}

// 重置占卜
function resetDivination() {
    resultArea.classList.remove('active');
    divinationArea.classList.add('active');
}

// 綁定事件
drawBtn.addEventListener('click', performDivination);
crystalBall.addEventListener('click', () => {
    if(!drawBtn.disabled) performDivination();
});
retryBtn.addEventListener('click', resetDivination);

// --- 背景星空 Canvas 特效 ---
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let width, height;
let stars = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

// 初始化星星
function initStars() {
    stars = [];
    const numStars = Math.floor((width * height) / 1000); // 根據螢幕大小決定星星數量
    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5 + 0.5,
            vx: Math.random() * 0.2 - 0.1,
            vy: Math.random() * 0.2 - 0.1,
            alpha: Math.random(),
            alphaChange: (Math.random() * 0.02) - 0.01
        });
    }
}

// 繪製與更新
function animateStars() {
    ctx.clearRect(0, 0, width, height);
    
    for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        
        // 更新位置
        s.x += s.vx;
        s.y += s.vy;
        
        // 邊界檢查
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;
        
        // 更新閃爍
        s.alpha += s.alphaChange;
        if (s.alpha <= 0.1 || s.alpha >= 1) {
            s.alphaChange = -s.alphaChange;
        }
        
        // 繪製星星
        ctx.beginPath();
        // 稍微帶點紫色或藍色的星星
        const color = Math.random() > 0.8 ? `rgba(177, 156, 217, ${s.alpha})` : `rgba(255, 255, 255, ${s.alpha})`;
        ctx.fillStyle = color;
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
    }
    
    requestAnimationFrame(animateStars);
}

// 啟動 Canvas
window.addEventListener('resize', () => {
    resize();
    initStars();
});

resize();
initStars();
animateStars();

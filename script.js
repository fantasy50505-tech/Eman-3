// 1. الموسيقى
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let musicActive = false;

function toggleMusic() {
    if (!bgMusic) return;
    if (bgMusic.paused) {
        bgMusic.play().then(() => {
            musicActive = true;
            musicBtn.innerText = '🎵';
        }).catch(() => {});
    } else {
        bgMusic.pause();
        musicBtn.innerText = '🔇';
    }
}

// 2. همسة تفاعلية في الافتتاحية
const whispers = [
    "دوسي هنا وشوفي همسة صغيرة.. ✨",
    "في ناس وجودهم بيطمن القلب من أول ثانية 🌹",
    "إيمان.. حكاية حلوة تستاهل تتعاش كل يوم ✨"
];
let whisperIndex = 0;

function cycleWhisper() {
    whisperIndex = (whisperIndex + 1) % whispers.length;
    const textEl = document.getElementById('whisperText');
    if (textEl) {
        textEl.textContent = whispers[whisperIndex];
    }
    scatterPetals();
}

// 3. التنقل بين الصفحات
let letterStarted = false;

function goToPanel(panelNumber) {
    if (bgMusic && !musicActive && bgMusic.paused) {
        bgMusic.play().then(() => {
            musicActive = true;
            musicBtn.innerText = '🎵';
        }).catch(() => {});
    }

    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    const nextPanel = document.getElementById(`panel${panelNumber}`);
    if (nextPanel) {
        nextPanel.classList.add('active');
    }

    if (panelNumber === 4 && !letterStarted) {
        letterStarted = true;
        writeLetterByHand();
    }
}

// 4. رسمة متحركة أنعم لشخص يهديها وردة + وردات إضافية عند اللمس
const roseCanvas = document.getElementById('roseGiftCanvas');
const fallingPetals = [];
const plantedRoses = [];
const rosePalettes = [
    { outer: '#b81d3a', mid: '#df4562', core: '#7c0c22', petal: 'rgba(214, 62, 92, 0.5)' },
    { outer: '#c94c6e', mid: '#eb7a98', core: '#8f2442', petal: 'rgba(235, 118, 150, 0.52)' },
    { outer: '#a31630', mid: '#cf3653', core: '#690719', petal: 'rgba(196, 42, 72, 0.48)' }
];
let paletteIdx = 0;

if (roseCanvas) {
    const ctx = roseCanvas.getContext('2d');
    let t = 0;

    for (let i = 0; i < 18; i++) {
        fallingPetals.push({
            x: Math.random() * roseCanvas.width,
            y: Math.random() * roseCanvas.height,
            r: 4 + Math.random() * 3.5,
            vy: 0.45 + Math.random() * 0.65,
            vx: (Math.random() - 0.5) * 0.75,
            phase: Math.random() * Math.PI * 2
        });
    }

    function drawRoseFlower(x, y, scale, tilt, palette) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(tilt);
        ctx.scale(scale, scale);

        // ساق وورقتان خضراوان
        ctx.strokeStyle = '#4e8a62';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 34);
        ctx.stroke();

        ctx.fillStyle = '#5da374';
        ctx.beginPath();
        ctx.ellipse(8, 17, 8, 3.8, 0.45, 0, Math.PI * 2);
        ctx.ellipse(-8, 24, 7.5, 3.6, -0.45, 0, Math.PI * 2);
        ctx.fill();

        // بتلات خارجية ناعمة
        ctx.fillStyle = palette.outer;
        ctx.beginPath();
        ctx.arc(0, -4, 13.5, 0, Math.PI * 2);
        ctx.fill();

        // طبقات داخلية
        ctx.fillStyle = palette.mid;
        ctx.beginPath();
        ctx.arc(-6, -6, 8, 0, Math.PI * 2);
        ctx.arc(6, -6, 8, 0, Math.PI * 2);
        ctx.arc(0, -9, 7.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = palette.core;
        ctx.beginPath();
        ctx.arc(0, -5, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    function drawPersonOffering(bob) {
        ctx.save();
        ctx.translate(115, 152 + bob);

        // رقبة ناعمة
        ctx.fillStyle = '#f7d9c8';
        ctx.fillRect(-6, 4, 12, 12);

        // الجسم والياقة
        ctx.fillStyle = '#8b2942';
        ctx.beginPath();
        ctx.roundRect(-24, 14, 48, 56, 18);
        ctx.fill();

        // الرأس
        ctx.fillStyle = '#f7d9c8';
        ctx.strokeStyle = '#d9a7b2';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, -15, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // شعر ناعم منسدل بخفة
        ctx.fillStyle = '#3a222c';
        ctx.beginPath();
        ctx.arc(0, -21, 24.5, Math.PI, Math.PI * 2);
        ctx.fill();

        // عيون ورموش لطيفة وابتسامة دافئة
        ctx.fillStyle = '#2b1920';
        ctx.beginPath();
        ctx.arc(-8, -14, 2.5, 0, Math.PI * 2);
        ctx.arc(8, -14, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#8f1d35';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, -7, 6.5, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        // خدود وردية خفيفة
        ctx.fillStyle = 'rgba(235, 110, 138, 0.32)';
        ctx.beginPath();
        ctx.arc(-13, -8, 4.5, 0, Math.PI * 2);
        ctx.arc(13, -8, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // اليد الممدودة بتقديم الوردة
        ctx.strokeStyle = '#f7d9c8';
        ctx.lineWidth = 7.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(16, 26);
        ctx.lineTo(68, 12);
        ctx.stroke();

        ctx.restore();
    }

    function renderRoseCanvas() {
        t += 0.04;
        ctx.clearRect(0, 0, roseCanvas.width, roseCanvas.height);

        const activePalette = rosePalettes[paletteIdx];

        fallingPetals.forEach(p => {
            p.y += p.vy;
            p.x += Math.sin(t + p.phase) * 0.65 + p.vx;
            if (p.y > roseCanvas.height + 12) {
                p.y = -12;
                p.x = Math.random() * roseCanvas.width;
            }
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(Math.sin(t + p.phase) * 0.7);
            ctx.fillStyle = activePalette.petal;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });

        // وردات إضافية تفاعلية أضافها المستخدم باللمس
        plantedRoses.forEach(r => {
            drawRoseFlower(r.x, r.y, r.scale, Math.sin(t * 1.3 + r.phase) * 0.08, activePalette);
        });

        const bob = Math.sin(t * 1.4) * 3;
        drawPersonOffering(bob);
        drawRoseFlower(198, 134 + bob, 1.28, Math.sin(t * 1.1) * 0.08, activePalette);

        requestAnimationFrame(renderRoseCanvas);
    }

    renderRoseCanvas();
}

function handleCanvasTap(event) {
    if (roseCanvas) {
        const rect = roseCanvas.getBoundingClientRect();
        const scaleX = roseCanvas.width / rect.width;
        const scaleY = roseCanvas.height / rect.height;
        const cx = (event.clientX - rect.left) * scaleX;
        const cy = (event.clientY - rect.top) * scaleY;

        if (plantedRoses.length > 7) plantedRoses.shift();
        plantedRoses.push({
            x: cx,
            y: cy,
            scale: 0.78 + Math.random() * 0.28,
            phase: Math.random() * Math.PI * 2
        });
    }
    scatterPetals(event);
}

function toggleRoseTint() {
    paletteIdx = (paletteIdx + 1) % rosePalettes.length;
    scatterPetals();
}

function showerAllPetals() {
    for (let i = 0; i < 18; i++) {
        setTimeout(() => {
            scatterPetals({
                clientX: Math.random() * window.innerWidth,
                clientY: Math.random() * window.innerHeight
            });
        }, i * 55);
    }
}

// 5. تفاعل الصورة الأولى
const photoLines = [
    '"الورد يأخذ من اوصافك جمال، ولو الورد لمح جمالك ذبل"',
    '"في تفاصيلك رقة تخلي الورد يقف قدامك محتار"'
];
let photoLineIdx = 0;

function handlePhotoTap(event) {
    photoLineIdx = (photoLineIdx + 1) % photoLines.length;
    const lineEl = document.getElementById('photoLine');
    if (lineEl) {
        lineEl.textContent = photoLines[photoLineIdx];
    }
    scatterPetals(event);
}

// 6. الخطاب النهائي بالنص المطلوب بالكامل
const exactLetter = `عارفة، أنا كنت فاكر إن الشعر اتكتب علشان يوصف الجمال، لحد ما عرفتك واكتشفت إن الجمال اتخلق علشان انتي تتوصفي بيه، وإن كل اللي اتكتب عن العيون والنجوم والقمر، كان مجرد محاولات لوصف حاجة شبهك.

انتي مش بس جميلة، انتي عندك قدرة غريبة تخلي أبسط اللحظات مميزة، وتخلي الثانية معاكي أحلي من العمر كله من غيرك، وتخلي قلبي يبتسم لمجرد إن اسمك ظهر، وتخلي اليوم العادي اللي مفهوش أي حاجة، يبقي يوم مميز لمجرد إنك كنتي فيه.

أنا كنت فاكر إن قلبي فاقد الإحساس، وأنه مش هيحس تاني، لحد ما ظهرتي انتي، واكتشفت إنك أول بنت قلبي يحس بيها بجد، وأول مرة قلبي يدق بالشكل دة، وإن كل اللي فات من عمري كان ضياع، وإن الحب مبدأش غير لما عرفتك.

ولو خيروني بين إني أعيش ألف سنة، وبين إني أشوفك ثانية واحدة، هختار الثانية، علشان ثانية معاكي أجمل من ألف سنة من غيرك، فالعمر من غيرك سراب، والعمر معاكي جنة.

انتي مش بنت عادية يا إيمان، انتي الدليل علي إن ربنا لسة بيخلق معجزات، فبعض المعجزات مش محتاجة سما، بعضها بيكون علي هيئة بنت، خلقها الرحمن وسماها إيمان، وبعتها ليا علشان أعرف إن لسة الخالق بيخلق المعجزات، فبانت في تكوينك يا ملاك.

أنا مش عايز من حاجة غير إنك تفضلي موجودة، تفضلي زي ما انتي، بضحكتك اللي بتخلي الدنيا كلها تنور، وبوجودك اللي بيخلي أي مكان أحلي، وأي وقت أجمل

بحبك، مش عشان انتي أجمل بنت في الدنيا بس،
بحبك عشان انتي الدنيا كلها بقت أجمل بيكي.`;

function writeLetterByHand() {
    const textEl = document.getElementById('letterTypedText');
    const penEl = document.getElementById('activePen');
    const heartEl = document.getElementById('darkCrimsonHeart');

    if (!textEl) return;
    textEl.textContent = '';
    let i = 0;

    function nextChar() {
        if (i < exactLetter.length) {
            textEl.textContent += exactLetter.charAt(i);
            i++;
            setTimeout(nextChar, 24);
        } else {
            if (penEl) penEl.style.display = 'none';
            if (heartEl) heartEl.classList.add('show');
        }
    }

    nextChar();
}

// 7. بتلات الخلفية والتفاعل عند اللمس
function initAmbientPetals() {
    const bg = document.getElementById('ambient-petals');
    if (!bg) return;
    const icons = ['🌹', '🌸', '✨'];

    for (let i = 0; i < 12; i++) {
        const div = document.createElement('div');
        div.className = 'ambient-petal';
        div.innerText = icons[i % icons.length];
        div.style.left = (Math.random() * 94) + 'vw';
        div.style.top = (Math.random() * 94) + 'vh';
        div.style.animationDelay = (Math.random() * 5) + 's';
        bg.appendChild(div);
    }
}
initAmbientPetals();

function scatterPetals(event) {
    const x = event && event.clientX ? event.clientX : window.innerWidth / 2;
    const y = event && event.clientY ? event.clientY : window.innerHeight / 2;
    const icons = ['🌹', '🌸', '✨', '❤️'];

    for (let i = 0; i < 10; i++) {
        const el = document.createElement('div');
        el.className = 'pop-petal';
        el.innerText = icons[i % icons.length];
        el.style.left = (x + (Math.random() * 70 - 35)) + 'px';
        el.style.top = (y + (Math.random() * 50 - 25)) + 'px';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1150);
    }
}
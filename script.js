// --- KONFIGURASI GAME ---
const boardSize = 100;
const boardDiv = document.getElementById('board');
const logDiv = document.getElementById('game-log'); 

const questionSpots = [2, 7, 10, 15, 18, 24, 29, 36, 44, 50, 58, 65, 74, 82, 89, 95];

const iconBug = `<svg viewBox="0 0 24 24" class="grid-icon icon-bug"><path d="M20,11H23V13H20V11M1,11H4V13H1V11M13,1V4H11V1M4.92,3.5L7.05,5.64L5.63,7.05L3.5,4.93L4.92,3.5M16.95,5.63L19.07,3.5L20.5,4.93L18.37,7.05L16.95,5.63M12,6A6,6 0 0,1 18,12C18,14.22 16.79,16.16 15,17.2V19A1,1 0 0,1 14,20H10A1,1 0 0,1 9,19V17.2C7.21,16.16 6,14.22 6,12A6,6 0 0,1 12,6M14,21V22A1,1 0 0,1 13,23H11A1,1 0 0,1 10,22V21H14M11,13H13V8H11V13Z" /></svg>`;
const iconRocket = `<svg viewBox="0 0 24 24" class="grid-icon icon-rocket"><path d="M2.81,14.12L5.64,11.29L8.17,13.82C6.72,14.79 5.5,16 4.5,17.5C5.8,17.2 7.11,17.34 8.35,17.9L10.59,15.65L13.12,18.18L8.71,22.59H8.7C7.62,22.58 6.63,22.09 6,21.24L2.81,14.12M13.12,2.81L21.19,10.88C22.04,11.5 22.53,12.5 22.59,13.56V13.56L18.18,17.97L15.65,15.44C16.24,14.2 16.38,12.9 16.08,11.6L18.61,9.07L16.08,6.54L13.55,9.07L11.03,6.54C11.62,5.25 11.47,3.95 10.88,2.71L13.12,2.81M20,20.5V18C20.33,18 20.67,18.06 21,18.18L20.82,21L18,20.82C18.11,20.5 18.17,20.17 18.17,19.83C18.17,20.06 18.81,20.5 20,20.5Z" /></svg>`;
const iconQuest = `<svg viewBox="0 0 24 24" class="grid-icon icon-question"><path d="M10,19H13V22H10V19M12,2C17.35,2 22,6.49 22,12C22,17.51 17.35,22 12,22C6.65,22 2,17.51 2,12C2,6.49 6.65,2 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,6A3,3 0 0,1 15,9C15,9.85 14.6,10.9 13.5,11.95C12.45,13 12,13.85 12,15H11C11,13.1 11.85,12 12.55,11.3C13.25,10.6 14,10.15 14,9A2,2 0 0,0 12,7A2,2 0 0,0 10,9H9A3,3 0 0,1 12,6Z" /></svg>`;

const teamColors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
const defaultNames = ['Tim Python', 'Tim Java', 'Tim C++', 'Tim PHP', 'Tim HTML', 'Tim SQL'];

let players = [];
let turn = 0;
let isMoving = false;
let pendingAction = null; 
let currentQuestionData = null;
let activeQuestions = []; 

const snakesLadders = {
    3: 22, 15: 35, 31: 53, 42: 63, 66: 86, 75: 94, 81: 97, // Tangga
    98: 60, 93: 73, 71: 41, 85: 55, 62: 19, 48: 9, 25: 5 // Ular
};

// --- DATABASE SOAL BARU ---
const questionDatabase = {
    security: [
        { q: "Phishing adalah upaya pencurian data lewat link palsu.", a: true, expl: "Waspada email/web mencurigakan." },
        { q: "Firewall berguna untuk mempercepat koneksi internet.", a: false, expl: "Firewall untuk menyaring lalu lintas data." },
        { q: "HTTPS lebih aman daripada HTTP karena terenkripsi.", a: true, expl: "S = Secure (SSL/TLS)." },
        { q: "Password 'admin123' termasuk password yang kuat.", a: false, expl: "Password kuat harus kombinasi karakter unik." },
        { q: "VPN berfungsi menyembunyikan alamat IP asli.", a: true, expl: "Koneksi jadi lebih privat." },
        { q: "Malware adalah perangkat keras yang rusak.", a: false, expl: "Malware adalah Malicious Software (Virus, dll)." },
        { q: "2FA (Two-Factor Auth) menambah lapisan keamanan.", a: true, expl: "Verifikasi ganda lebih aman." },
        { q: "Update software bertujuan menambal celah keamanan.", a: true, expl: "Selalu update OS/Aplikasi." },
        { q: "DDoS adalah serangan membanjiri lalu lintas server.", a: true, expl: "Membuat server down/lambat." },
        { q: "Incognito Mode membuat Anda 100% tidak terlacak.", a: false, expl: "ISP/Admin jaringan masih bisa melihat." },
        { q: "Ransomware adalah virus yang meminta tebusan.", a: true, expl: "Data dienkripsi sampai dibayar." },
        { q: "WiFi publik tanpa password aman untuk e-banking.", a: false, expl: "Sangat rawan penyadapan data." }
    ],
    python: [
        { q: "Perintah 'print()' digunakan untuk input data.", a: false, expl: "print() untuk output/menampilkan data." },
        { q: "Simbol '#' digunakan untuk komentar di Python.", a: true, expl: "Komentar tidak dieksekusi program." },
        { q: "Index list dalam Python dimulai dari angka 1.", a: false, expl: "Index selalu dimulai dari 0." },
        { q: "Tipe data 'Integer' digunakan untuk bilangan bulat.", a: true, expl: "Contoh: 1, 5, 100." },
        { q: "Looping 'while' berjalan selama kondisi True.", a: true, expl: "Berhenti jika kondisi False." },
        { q: "String harus diapit oleh tanda kurung kurawal {}.", a: false, expl: "String pakai kutip ' ' atau \" \"." },
        { q: "Operator '**' digunakan untuk perpangkatan.", a: true, expl: "2**3 = 8." },
        { q: "Variabel di Python boleh diawali dengan angka.", a: false, expl: "Harus huruf atau underscore." },
        { q: "Perintah 'len()' menghitung panjang data.", a: true, expl: "Length of string/list." },
        { q: "Boolean hanya memiliki nilai True atau False.", a: true, expl: "Tipe data logika." },
        { q: "Statement 'if' digunakan untuk perulangan.", a: false, expl: "'if' untuk percabangan (kondisi)." },
        { q: "Python adalah bahasa pemrograman Case Sensitive.", a: true, expl: "Besar kecil huruf berpengaruh." }
    ],
    multimedia: [
        { q: "CMYK adalah mode warna untuk kebutuhan cetak.", a: true, expl: "Cyan, Magenta, Yellow, Key (Black)." },
        { q: "Format .PNG tidak mendukung transparansi.", a: false, expl: "PNG mendukung background transparan." },
        { q: "Gambar Vektor akan pecah jika diperbesar.", a: false, expl: "Vektor (SVG/EPS) scalable, Bitmap pecah." },
        { q: "FPS singkatan dari Frame Per Second.", a: true, expl: "Menentukan kehalusan video." },
        { q: "Rule of Thirds adalah aturan komposisi gambar.", a: true, expl: "Membagi gambar jadi 9 bagian." },
        { q: "Resolusi 1920x1080 disebut 4K.", a: false, expl: "Itu Full HD. 4K sekitar 3840x2160." },
        { q: "Software Adobe Illustrator berbasis Vektor.", a: true, expl: "Photoshop berbasis Bitmap." },
        { q: "MP3 adalah format file video.", a: false, expl: "MP3 adalah format Audio." },
        { q: "Timeline adalah tempat menyusun klip video.", a: true, expl: "Fitur utama video editing." },
        { q: "Logo yang baik harus rumit dan detail.", a: false, expl: "Logo baik itu simpel & memorable." },
        { q: "Typography adalah seni menata huruf.", a: true, expl: "Penting dalam desain grafis." },
        { q: "Contrast mengatur perbedaan terang gelap.", a: true, expl: "Membuat objek terlihat jelas." }
    ]
};

// --- AUDIO ---
const bgMusic = new Audio('sound/bg.mp3'); bgMusic.loop = true; bgMusic.volume = 0.3;
const audioWin = new Audio('sound/win.mp3');
const audioCorrect = new Audio('sound/benar.mp3');
const audioWrong = new Audio('sound/salah.mp3');
const audioDice = new Audio('sound/dice.mp3');

function playSound(type) {
    try {
        const sound = { 'win':audioWin, 'correct':audioCorrect, 'wrong':audioWrong }[type];
        if(sound) { sound.currentTime = 0; sound.play(); }
    } catch(e) { console.log('Audio Error', e); }
}

function toggleMusic() {
    const btn = document.getElementById('btn-music');
    const text = document.getElementById('text-music');
    
    if (bgMusic.paused) {
        bgMusic.play().then(() => {
            text.innerText = "MUSIK: ON";
            btn.classList.remove('muted');
        }).catch(e => alert("File music.mp3 tidak ditemukan!"));
    } else {
        bgMusic.pause();
        text.innerText = "MUSIK: OFF";
        btn.classList.add('muted');
    }
}

function addLog(msg) {
    if(!logDiv) return;
    const time = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    logDiv.innerHTML = `<div style="margin-bottom:5px; border-bottom:1px dashed #e2e8f0; padding-bottom:3px;">
        <span style="font-size:0.65rem; color:#94a3b8;">${time}</span><br>${msg}
    </div>` + logDiv.innerHTML;
}

function generateTeamInputs() {
    const count = parseInt(document.getElementById('team-count').value);
    const container = document.getElementById('input-grid');
    if(container){
        container.innerHTML = ''; 
        for(let i=0; i<count; i++) {
            const input = document.createElement('input');
            input.type = 'text'; input.id = `p${i}-input`;
            input.value = defaultNames[i];
            container.appendChild(input);
        }
    }
}
window.onload = generateTeamInputs;

// --- START GAME ---
function startGame() {
    players = [];
    const count = parseInt(document.getElementById('team-count').value);
    
    for(let i=0; i<count; i++) {
        const name = document.getElementById(`p${i}-input`).value || `Tim ${i+1}`;
        players.push({ id: i, name: name, color: teamColors[i], pos: 1, score: 0 });
    }

    // LOAD MATERI & CLONE ARRAY (AGAR BISA DIHAPUS SAAT SUDAH MUNCUL)
    const selectedTopic = document.getElementById('topic-select').value;
    // Gunakan spread operator [...] untuk membuat copy array baru
    activeQuestions = [...questionDatabase[selectedTopic]];
    
    const topicLabels = { 
        'security': "Keamanan Jaringan Dasar", 
        'python': "Pemrograman Dasar (Python)", 
        'multimedia': "Multimedia Dasar" 
    };
    document.getElementById('topic-display-text').innerText = "Materi: " + topicLabels[selectedTopic];

    try { bgMusic.play(); } catch(e) {} 

    document.getElementById('setup-screen').style.display = 'none';
    document.getElementById('game-layout').style.display = 'flex';
    
    createBoard();
    updateUI();
    addLog(`🎮 Dimulai! Topik: ${topicLabels[selectedTopic]}`);
}

function exitGame() {
    if(confirm("Keluar dari permainan?")) { location.reload(); }
}

function createBoard() {
    boardDiv.innerHTML = '';
    let renderOrder = [];
    for(let r=9; r>=0; r--) {
        let start = r*10 + 1;
        let rowArr = [];
        for(let c=0; c<10; c++) rowArr.push(start+c);
        if(r%2 !== 0) rowArr.reverse();
        renderOrder.push(...rowArr);
    }

    renderOrder.forEach(num => {
        const div = document.createElement('div');
        div.className = 'box'; div.id = `box-${num}`;
        div.innerHTML = `<span class="num">${num}</span>`;
        
        if (snakesLadders[num]) {
            const dest = snakesLadders[num];
            const isLadder = dest > num;
            div.classList.add(isLadder ? 'ladder-bg' : 'snake-bg');
            div.innerHTML += isLadder ? iconRocket : iconBug;
            const badge = document.createElement('span');
            badge.className = `indicator ${isLadder ? 'text-ladder':'text-snake'}`;
            badge.innerHTML = isLadder ? `NAIK ${dest}` : `TURUN ${dest}`;
            div.appendChild(badge);
        } 
        else if (questionSpots.includes(num)) {
            div.classList.add('question-bg');
            div.innerHTML += iconQuest;
        }
        boardDiv.appendChild(div);
    });
    renderPlayers();
}

function renderPlayers() {
    document.querySelectorAll('.player-token').forEach(e => e.remove());
    players.forEach((p, idx) => {
        const box = document.getElementById(`box-${p.pos}`);
        if(box) {
            const token = document.createElement('div');
            token.className = 'player-token';
            token.style.backgroundColor = p.color;
            token.style.transform = `translate(${(idx%3)*5}px, ${(Math.floor(idx/3))*5}px)`;
            box.appendChild(token);
        }
    });
}

function rollDice() {
    if(isMoving) return;
    isMoving = true;
    try { audioDice.currentTime = 0; audioDice.play(); } catch(e){}
    
    const btn = document.getElementById('roll-btn');
    const diceDisplay = document.getElementById('dice-display');
    btn.disabled = true;
    diceDisplay.classList.add('rolling-anim');
    
    let rollCount = 0;
    const interval = setInterval(() => {
        diceDisplay.innerText = Math.floor(Math.random()*6)+1;
        rollCount++;
        if(rollCount > 10) {
            clearInterval(interval);
            diceDisplay.classList.remove('rolling-anim');
            finalizeRoll();
        }
    }, 80);
}

function finalizeRoll() {
    const diceVal = parseInt(document.getElementById('dice-display').innerText);
    const player = players[turn];
    addLog(`🎲 <b>${player.name}</b> dapat angka ${diceVal}`);
    movePlayer(player, diceVal);
}

function movePlayer(player, steps) {
    let next = player.pos + steps;
    if(next > 100) next = 100;
    player.pos = next;
    renderPlayers();
    setTimeout(() => checkTileEffect(player), 600);
}

function checkTileEffect(player) {
    const pos = player.pos;
    if(pos === 100) { showWinner(player); return; }
    
    if (snakesLadders[pos]) {
        const dest = snakesLadders[pos];
        const isLadder = dest > pos;
        pendingAction = { type: isLadder?'ladder':'snake', target: dest, current: pos };
        showQuestion(isLadder ? "🚀 PELUANG OPTIMASI" : "🐞 PERINGATAN BUG");
        return;
    }
    else if (questionSpots.includes(pos)) {
        pendingAction = { type: 'bonus', target: pos, current: pos };
        showQuestion("❓ KUIS BONUS (+XP)");
        return;
    }
    nextTurn();
}

function showQuestion(title) {
    const modal = document.getElementById('question-modal');
    document.querySelector('.modal-header h3').innerText = title;
    
    // CEK APAKAH SOAL MASIH ADA
    if(activeQuestions.length === 0) {
        alert("Semua soal untuk materi ini sudah habis! Bonus otomatis diberikan.");
        // Auto True kalau soal habis (atau bisa direset logic-nya)
        if(pendingAction.type === 'ladder' || pendingAction.type === 'bonus') {
            answer(true, true); // true answer, skip modal
        } else {
            answer(true, true); // Safe from bug
        }
        return;
    }

    // PILIH SOAL ACAK & HAPUS DARI LIST AGAR TIDAK MUNCUL LAGI
    const randIndex = Math.floor(Math.random() * activeQuestions.length);
    const q = activeQuestions[randIndex];
    
    // HAPUS SOAL TERPILIH DARI ARRAY
    activeQuestions.splice(randIndex, 1);

    currentQuestionData = q;
    document.getElementById('q-text').innerText = q.q;
    
    modal.classList.remove('hidden');
}

function answer(choice, skipUI = false) {
    if(!skipUI) document.getElementById('question-modal').classList.add('hidden');
    
    const player = players[turn];
    // Jika skipUI (soal habis), anggap benar. Jika tidak, cek jawaban.
    const isCorrect = skipUI ? true : (choice === currentQuestionData.a);
    const expl = skipUI ? "Soal Habis (Bonus)" : currentQuestionData.expl;
    
    if(isCorrect) {
        if(!skipUI) playSound('correct');
        addLog(`<span style="color:#10b981">✅ Benar: ${expl}</span>`);
    } else {
        if(!skipUI) playSound('wrong');
        addLog(`<span style="color:#ef4444">❌ Salah: ${expl}</span>`);
    }
    
    if(pendingAction.type === 'ladder') {
        if(isCorrect) {
            player.pos = pendingAction.target; player.score += 50;
            addLog(`${player.name} Naik Tangga!`);
        } else addLog(`${player.name} Gagal Naik.`);
    }
    else if(pendingAction.type === 'snake') {
        if(isCorrect) {
            player.score += 50; addLog(`${player.name} Bertahan dari Bug.`);
        } else {
            player.pos = pendingAction.target; player.score = Math.max(0, player.score-20);
            addLog(`${player.name} Turun karena Bug.`);
        }
    }
    else if(pendingAction.type === 'bonus') {
        if(isCorrect) { player.score += 100; addLog(`${player.name} +100 XP`); }
        else { player.score = Math.max(0, player.score-50); addLog(`${player.name} -50 XP`); }
    }
    
    renderPlayers();
    nextTurn();
}

function nextTurn() {
    turn = (turn + 1) % players.length;
    updateUI();
    document.getElementById('roll-btn').disabled = false;
    isMoving = false;
}

function updateUI() {
    const p = players[turn];
    document.getElementById('current-player-name').innerText = p.name;
    document.getElementById('current-player-name').style.color = p.color;
    document.getElementById('turn-color-indicator').style.backgroundColor = p.color;
    
    const list = document.getElementById('leaderboard-list');
    list.innerHTML = '';
    
    [...players].sort((a,b) => b.score - a.score).forEach(pl => {
        const item = document.createElement('div');
        item.className = `score-item ${pl.id === p.id ? 'active' : ''}`;
        item.innerHTML = `
            <div style="display:flex; align-items:center; gap:8px">
                <div style="width:10px; height:10px; border-radius:50%; background:${pl.color}"></div>
                <span>${pl.name}</span>
            </div>
            <span class="points">${pl.score} XP</span>
        `;
        list.appendChild(item);
    });
}

function showWinner(winner) {
    playSound('win');
    if(typeof confetti === 'function') confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    
    const modal = document.getElementById('winner-modal');
    const podium = document.getElementById('podium-list');
    podium.innerHTML = '';
    
    [...players].sort((a,b) => b.score - a.score).slice(0,3).forEach((p, i) => {
        podium.innerHTML += `
            <div class="podium-item">
                <span>${i===0?'🥇':i===1?'🥈':'🥉'} ${p.name}</span>
                <span>${p.score} XP</span>
            </div>
        `;
    });
    
    modal.classList.remove('hidden');
}
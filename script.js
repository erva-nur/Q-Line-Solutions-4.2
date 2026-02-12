/**
 * Q-Line HR Assessment - Quiz Engine
 * Yazılım Bilgini Test Et!
 */

// 1. Veri Yapısı: Soruları bir dizi içerisinde nesne olarak tutuyoruz
const sorular = [
    {
        soruMetni: "JavaScript'te bir değişkeni değiştiremez (constant) yapmak için hangi anahtar kelime kullanılır?",
        secenekler: ["var", "let", "const", "static"],
        dogruCevap: "const"
    },
    {
        soruMetni: "HTML'de bir bağlantı (link) oluşturmak için kullanılan etiket hangisidir?",
        secenekler: ["<link>", "<a>", "<href>", "<nav>"],
        dogruCevap: "<a>"
    },
    {
        soruMetni: "CSS'de bir elemanı esnek (flexible) kutu haline getirmek için 'display' özelliğine ne yazılır?",
        secenekler: ["grid", "block", "inline", "flex"],
        dogruCevap: "flex"
    },
    {
        soruMetni: "DOM'un açılımı nedir?",
        secenekler: ["Document Object Model", "Data Object Mode", "Digital Output Manager", "Desktop Object Main"],
        dogruCevap: "Document Object Model"
    }
];

// 2. Değişkenler (camelCase)
let mevcutSoruIndeksi = 0;
let toplamPuan = 0;
const soruBasinaPuan = 25;

// 3. HTML Elementlerini Seçme
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionNumberText = document.getElementById('question-number');
const scoreBoard = document.getElementById('score-board');
const finalScoreText = document.getElementById('final-score');

// 4. Fonksiyonlar

// Sınavı başlatan fonksiyon
function sinaviBaslat() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    soruGoster();
}

// Soruyu ekrana getiren fonksiyon (Dinamik İçerik Yönetimi)
function soruGoster() {
    const suankiSoru = sorular[mevcutSoruIndeksi];
    
    // Header bilgilerini güncelle
    questionNumberText.innerText = `Soru ${mevcutSoruIndeksi + 1}/${sorular.length}`;
    questionText.innerText = suankiSoru.soruMetni;
    
    // Seçenekleri temizle ve yeniden oluştur
    optionsContainer.innerHTML = "";
    
    suankiSoru.secenekler.forEach(secenek => {
        const buton = document.createElement('button');
        buton.innerText = secenek;
        buton.classList.add('option-btn');
        buton.addEventListener('click', () => cevapKontrolEt(secenek));
        optionsContainer.appendChild(buton);
    });
}

// Cevabı kontrol eden ve akışı yöneten fonksiyon
function cevapKontrolEt(secilenCevap) {
    const dogruCevap = sorular[mevcutSoruIndeksi].dogruCevap;
    
    if (secilenCevap === dogruCevap) {
        toplamPuan += soruBasinaPuan;
        scoreBoard.innerText = `Puan: ${toplamPuan}`;
    }

    mevcutSoruIndeksi++;

    if (mevcutSoruIndeksi < sorular.length) {
        soruGoster();
    } else {
        sonucEkraniniGoster();
    }
}

// Sınav bittiğinde sonuçları gösteren fonksiyon
function sonucEkraniniGoster() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    finalScoreText.innerText = toplamPuan;
}

// 5. Event Listeners
startBtn.addEventListener('click', sinaviBaslat);

// Mengambil elemen HTML
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Membuka dan menutup menu
hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");

});

// Menutup menu ketika link diklik
navLinks.forEach(link => {

    link.addEventListener("click", () => {

        hamburger.classList.remove("active");
        navMenu.classList.remove("active");

        // Mengatur menu aktif
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

// ID CARD 3D ANIMATION

const card = document.querySelector(".id-card");

card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (centerY - y) / 15;
    const rotateY = (x - centerX) / 15;

    card.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

});

card.addEventListener("mouseleave", () => {

    card.style.transform = "rotateX(0) rotateY(0)";

});


// ABOUT ME & MY SKILLS ANIMATION

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }

    });

}, {
    threshold: 0.2
});


// Mengambil semua elemen animasi
const animatedElements = document.querySelectorAll(
    ".slide-left, .slide-right, .slide-up, .slide-down"
);


// Menjalankan observer
animatedElements.forEach(element => {
    observer.observe(element);
});



// DATA MODAL
const modalData = {
    programming: {
        title: "Programming",
        image: "img/programing.jpeg",
        description: "Saya memiliki ketertarikan dalam dunia programming dan terus belajar mengembangkan kemampuan dalam membuat website.",
        info: ["HTML", "CSS", "JavaScript"]
    },

    mountaineering: {
        title: "Mountaineering",
        image: "img/mount.jpeg",
        description: "Mountaineering merupakan salah satu hobi saya. Kegiatan ini mengajarkan kedisiplinan, kerja sama, dan ketahanan diri.",
        info: ["Hiking", "Camping", "Teamwork"]
    },

    skills: {
        title: "Special Skills",
        image: "img/skill.jpeg",
        description: "Saya memiliki beberapa kemampuan yang terus dikembangkan untuk mendukung kegiatan belajar dan pengembangan diri.",
        info: ["Communication", "Problem Solving", "Teamwork"]
    }
};

// MEMBUKA MODAL
function openModal(type) {
    const data = modalData[type];

    if (!data) return;

    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalImage").src = data.image;
    document.getElementById("modalDescription").textContent = data.description;

    document.getElementById("modalInfo").innerHTML =
        data.info.map(item => `<p>${item}</p>`).join("");

    document.getElementById("modalOverlay").classList.add("active");

    document.body.style.overflow = "hidden";
}

// MENUTUP MODAL
function closeModal() {
    document.getElementById("modalOverlay").classList.remove("active");
    document.body.style.overflow = "auto";
}

// KLIK DI LUAR MODAL
document.getElementById("modalOverlay").addEventListener("click", function(event) {
    if (event.target === this) {
        closeModal();
    }
});

// TOMBOL ESCAPE
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeModal();
    }
});

const songs = {
    song1: {
        title: 'Fix You',
        artist: 'Coldplay',
        src: 'music/Coldplay - Fix You.mp3',
        cover: 'Img/fxy.jpeg'
    },
    song2: {
        title: 'Someone to Stay',
        artist: 'Vancouver Sleep Clinic',
        src: 'music/Someone to Stay - Vancouver Sleep Clinic - US-UK.mp3',
        cover: 'Img/sts.jpeg'
    },
    song3: {
        title: 'About You',
        artist: 'The 1975',
        src: 'music/The 1975 - About You (Official).mp3',
        cover: 'Img/aboutyou.jpeg'
    }
};

const musicModal  = document.getElementById('musicModal');
const seekBar     = document.getElementById('seekBar');
const playBtn     = document.getElementById('playBtn');
const musicCover  = document.getElementById('musicCover');
const currentTime = document.getElementById('currentTime');
const totalTime   = document.getElementById('totalTime');

const audio = new Audio();
audio.preload = 'metadata';
seekBar.step = 'any';          // supaya bar bergerak halus

let isSeeking = false;

function formatTime(sec) {
    if (!isFinite(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

function updateSeekUI() {
    const max = Number(seekBar.max) || 1;
    const percent = (seekBar.value / max) * 100;
    seekBar.style.setProperty('--progress', percent + '%');
    currentTime.textContent = formatTime(seekBar.value);
}

function openMusic(id) {
    const song = songs[id];

    document.getElementById('songTitle').textContent  = song.title;
    document.getElementById('songArtist').textContent = song.artist;

    // ganti foto sesuai lagu
    const coverImg = document.getElementById('coverImg');
    coverImg.src = song.cover;
    coverImg.alt = song.title;

    // reset seek bar
    seekBar.max = 100;
    seekBar.value = 0;
    totalTime.textContent = '0:00';
    updateSeekUI();

    audio.src = song.src;
    audio.load();

    musicModal.classList.add('active');
}

function closeMusic() {
    audio.pause();
    musicModal.classList.remove('active');
}

function togglePlay() {
    if (audio.paused) {
        audio.play().catch(err => console.error('Gagal memutar:', err));
    } else {
        audio.pause();
    }
}

/* ===== Event dari audio ===== */

// Durasi asli lagu sudah diketahui -> sesuaikan seek bar
audio.addEventListener('loadedmetadata', () => {
    seekBar.max = audio.duration;
    totalTime.textContent = formatTime(audio.duration);
    updateSeekUI();
});

// Seek bar ikut bergerak saat lagu berjalan
audio.addEventListener('timeupdate', () => {
    if (isSeeking) return;
    seekBar.value = audio.currentTime;
    updateSeekUI();
});

audio.addEventListener('play', () => {
    playBtn.textContent = '❚❚';
    musicCover.classList.add('playing');
});

audio.addEventListener('pause', () => {
    playBtn.textContent = '▶';
    musicCover.classList.remove('playing');
});

audio.addEventListener('ended', () => {
    audio.currentTime = 0;
    seekBar.value = 0;
    updateSeekUI();
});

/* ===== Event dari seek bar ===== */

seekBar.addEventListener('input', () => {
    isSeeking = true;
    updateSeekUI();
});

seekBar.addEventListener('change', () => {
    audio.currentTime = seekBar.value;
    isSeeking = false;
});

/* ===== Tutup modal ===== */

musicModal.addEventListener('click', (e) => {
    if (e.target === musicModal) closeMusic();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMusic();
});



const music = new Audio("./assets/decorations/music/so-easy.mp3");

music.loop = true;
music.volume = 0.45;

const STORAGE_KEY = "ourLittleUniverseMusicTime";
const PLAY_KEY = "ourLittleUniverseMusicPlaying";
const STOP_KEY = "ourLittleUniverseMusicStopped";

const musicButton = document.getElementById("musicButton");

let musicPermanentlyStopped = false;
let shouldResume = sessionStorage.getItem(PLAY_KEY) === "true";

// Mengambil posisi musik terakhir
const savedTime = sessionStorage.getItem(STORAGE_KEY);

if (savedTime !== null) {
    music.addEventListener("loadedmetadata", function () {
        const position = Number(savedTime);

        if (
            Number.isFinite(position) &&
            position >= 0 &&
            position < music.duration
        ) {
            music.currentTime = position;
        }
    }, { once: true });
}

// Memperbarui tombol musik
function updateMusicButton() {
    if (!musicButton) return;

    musicButton.disabled = false;

    musicButton.textContent = music.paused
        ? "▶ Putar Musik 🎵"
        : "⏸ Jeda Musik 🎵";
}

// Memulai atau melanjutkan musik
function startMusic() {
    if (musicPermanentlyStopped) return;

    music.play()
        .then(() => {
            sessionStorage.setItem(PLAY_KEY, "true");
            updateMusicButton();
        })
        .catch(error => {
            console.log("Musik belum bisa diputar:", error);
            updateMusicButton();
        });
}

// Berhenti sementara ketika video dimulai
window.stopBackgroundMusic = function () {
    musicPermanentlyStopped = true;

    music.pause();

    // Simpan posisi terakhir, jangan reset ke awal
    sessionStorage.setItem(STORAGE_KEY, music.currentTime);
    sessionStorage.setItem(PLAY_KEY, "false");
    sessionStorage.setItem(STOP_KEY, "true");

    updateMusicButton();
};

// Melanjutkan musik setelah video selesai
window.resumeBackgroundMusic = function () {
    musicPermanentlyStopped = false;

    sessionStorage.removeItem(STOP_KEY);
    sessionStorage.setItem(PLAY_KEY, "true");

    startMusic();
};

// Tombol putar dan jeda musik
if (musicButton) {
    musicButton.addEventListener("click", function () {
        if (musicPermanentlyStopped) return;

        if (music.paused) {
            startMusic();
        } else {
            music.pause();

            sessionStorage.setItem(STORAGE_KEY, music.currentTime);
            sessionStorage.setItem(PLAY_KEY, "false");

            updateMusicButton();
        }
    });
}

// Simpan posisi musik ketika berpindah halaman
window.addEventListener("pagehide", function () {
    if (musicPermanentlyStopped) return;

    sessionStorage.setItem(STORAGE_KEY, music.currentTime);

    sessionStorage.setItem(
        PLAY_KEY,
        music.paused ? "false" : "true"
    );
});

// Perbarui tombol ketika musik berubah
music.addEventListener("play", updateMusicButton);
music.addEventListener("pause", updateMusicButton);

updateMusicButton();

// Lanjutkan musik ketika halaman baru dibuka
if (shouldResume) {
    music.addEventListener("canplay", function resumeMusic() {
        music.removeEventListener("canplay", resumeMusic);
        startMusic();
    }, { once: true });
}

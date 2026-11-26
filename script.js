const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");

// BUKA UNDANGAN
function openInvitation() {
    document.getElementById("cover").style.display = "none";
    document.getElementById("invitation").style.display = "block";
    btn.style.display = "block";

    // Diputar setelah klik user, jadi tidak diblokir browser
    music.volume = 1;
    music.play().then(() => {
        btn.classList.add("playing");
        btn.innerHTML = "♪";
    }).catch(err => console.log("Musik gagal diputar:", err));

    window.scrollTo(0, 0);
}

// TOMBOL MUSIK
function toggleMusic() {
    if (music.paused) {
        music.play();
        btn.classList.add("playing");
        btn.innerHTML = "♪";
    } else {
        music.pause();
        btn.classList.remove("playing");
        btn.innerHTML = "♫";
    }
}
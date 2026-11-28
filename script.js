const pages = document.getElementById("pages");
const surpriseBtn = document.getElementById("surpriseBtn");
const music = document.getElementById("birthdayMusic");
const stars = document.getElementById("stars");
const wishLines = Array.from(document.querySelectorAll(".wish-lines p"));
let visibleWishLineCount = 0;
let playbackSyncTimer;
document.documentElement.classList.add("js");

function revealWishLinesForPlayback() {
    const duration = music.duration;
    if (wishLines.length === 0) {
        return;
    }

    if (!Number.isFinite(duration) || duration <= 0) {
        revealAllWishLines();
        return;
    }

    const lineDuration = duration / wishLines.length;
    const targetCount = Math.min(
        wishLines.length,
        Math.floor(music.currentTime / lineDuration) + 1
    );

    while (visibleWishLineCount < targetCount) {
        revealNextWishLine();
    }
}

function revealNextWishLine() {
    if (visibleWishLineCount >= wishLines.length) {
        return;
    }

    wishLines[visibleWishLineCount].classList.add("is-visible");
    visibleWishLineCount++;
}

function revealAllWishLines() {
    clearInterval(playbackSyncTimer);
    while (visibleWishLineCount < wishLines.length) {
        revealNextWishLine();
    }
}

function syncWishLinesWithPlayback() {
    revealWishLinesForPlayback();
    clearInterval(playbackSyncTimer);
    if (visibleWishLineCount < wishLines.length && Number.isFinite(music.duration)) {
        playbackSyncTimer = setInterval(revealWishLinesForPlayback, 250);
    }
}

music.addEventListener("playing", syncWishLinesWithPlayback);
music.addEventListener("timeupdate", revealWishLinesForPlayback);
music.addEventListener("ended", revealAllWishLines);
music.addEventListener("error", revealAllWishLines);
music.addEventListener("pause", function () {
    clearInterval(playbackSyncTimer);
});

for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    stars.appendChild(star);
}

surpriseBtn.addEventListener("click", function () {
    const playPromise = music.play();
    revealNextWishLine();
    if (playPromise !== undefined) {
        playPromise.catch(function (error) {
            console.error("Music could not start:", error);
            revealAllWishLines();
        });
    } else {
        revealWishLinesForPlayback();
    }
    pages.classList.add("next");
});

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "💗";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";
    stars.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 500);

const heartStyle = document.createElement("style");
heartStyle.textContent = `
    .heart {
        position: absolute;
        pointer-events: none;
        animation: floatHeart 6s linear forwards;
        z-index: 2;
    }

    @keyframes floatHeart {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }

        15% {
            opacity: 1;
        }

        100% {
            transform: translateY(-110vh) rotate(360deg);
            opacity: 0;
        }
    }
`;

document.head.appendChild(heartStyle);

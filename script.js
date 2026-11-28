const pages = document.getElementById("pages");
const surpriseBtn = document.getElementById("surpriseBtn");
const music = document.getElementById("birthdayMusic");
const stars = document.getElementById("stars");
const wishLines = Array.from(document.querySelectorAll(".wish-lines p"));
const songDurationSeconds = 110;
const wishLineStartTimes = wishLines.map(
    function (_, index) {
        return index * songDurationSeconds / wishLines.length;
    }
);
let visibleWishLineCount = 0;
let playbackSyncTimer;
document.documentElement.classList.add("js");

function revealWishLinesForPlayback() {
    const currentTime = music.currentTime;
    if (!Number.isFinite(currentTime)) {
        return;
    }

    while (
        visibleWishLineCount < wishLines.length &&
        currentTime >= wishLineStartTimes[visibleWishLineCount]
    ) {
        revealNextWishLine();
    }
}

function revealNextWishLine(shouldScroll) {
    if (visibleWishLineCount >= wishLines.length) {
        return;
    }

    wishLines[visibleWishLineCount].classList.add("is-visible");
    visibleWishLineCount++;
    if (shouldScroll !== false) {
        scrollToLatestWishLine();
    }
}

function scrollToLatestWishLine() {
    if (!pages.classList.contains("next") || visibleWishLineCount === 0) {
        return;
    }

    const latestWishLine = wishLines[visibleWishLineCount - 1];
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";
    latestWishLine.scrollIntoView({ behavior: behavior, block: "nearest" });
}

function revealAllWishLines() {
    clearInterval(playbackSyncTimer);
    while (visibleWishLineCount < wishLines.length) {
        revealNextWishLine(false);
    }
    scrollToLatestWishLine();
}

function syncWishLinesWithPlayback() {
    revealWishLinesForPlayback();
    clearInterval(playbackSyncTimer);
    if (visibleWishLineCount < wishLines.length) {
        playbackSyncTimer = setInterval(revealWishLinesForPlayback, 250);
    }
}

music.addEventListener("playing", syncWishLinesWithPlayback);
music.addEventListener("timeupdate", function () {
    if (music.currentTime >= songDurationSeconds) {
        music.pause();
        revealAllWishLines();
        return;
    }
    revealWishLinesForPlayback();
});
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
    syncWishLinesWithPlayback();
    pages.addEventListener("transitionend", scrollToLatestWishLine, { once: true });
    pages.classList.add("next");

    if (playPromise !== undefined) {
        playPromise
            .then(syncWishLinesWithPlayback)
            .catch(function (error) {
                console.error("Music could not start:", error);
                revealAllWishLines();
            });
    } else {
        syncWishLinesWithPlayback();
    }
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

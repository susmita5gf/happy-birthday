<<<<<<< HEAD

const pages = document.getElementById("pages");

const surpriseBtn = document.getElementById("surpriseBtn");
const backBtn = document.getElementById("backBtn");

const music = document.getElementById("birthdayMusic");
const stars = document.getElementById("stars");

// BACKGROUND STARS

for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");

    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";

    stars.appendChild(star);
}

// OPEN SECOND SCREEN

surpriseBtn.addEventListener("click", function () {

    // Start birthday song
    music.play().catch(function (error) {
        console.log("Music could not start:", error);
    });

    // Slide to second screen
    pages.classList.add("next");

});

// BACK TO FIRST SCREEN

backBtn.addEventListener("click", function () {

    pages.classList.remove("next");

});

// FLOATING HEARTS

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.textContent = "💗";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    stars.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 8000);

}

// CREATE HEART EVERY 500 MILLISECONDS

setInterval(createHeart, 500);

// HEART ANIMATION CSS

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
=======

const pages = document.getElementById("pages");

const surpriseBtn = document.getElementById("surpriseBtn");
const backBtn = document.getElementById("backBtn");

const music = document.getElementById("birthdayMusic");
const stars = document.getElementById("stars");

// BACKGROUND STARS

for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");

    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";

    stars.appendChild(star);
}

// OPEN SECOND SCREEN

surpriseBtn.addEventListener("click", function () {

    // Start birthday song
    music.play().catch(function (error) {
        console.log("Music could not start:", error);
    });

    // Slide to second screen
    pages.classList.add("next");

});

// BACK TO FIRST SCREEN

backBtn.addEventListener("click", function () {

    pages.classList.remove("next");

});

// FLOATING HEARTS

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.textContent = "💗";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    stars.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 8000);

}

// CREATE HEART EVERY 500 MILLISECONDS

setInterval(createHeart, 500);

// HEART ANIMATION CSS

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
>>>>>>> 2c256367c2b36900830504533f518b0cee01a1b0

/* =========================
   ANIMATED STARS
========================= */

const container = document.getElementById("starsContainer");

if (container) {

    for (let i = 0; i < 80; i++) {

        const star = document.createElement("div");

        star.classList.add("star");

        const size = Math.random() * 3 + 1;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;

        star.style.animationDelay = `${Math.random() * 4}s`;

        star.style.animationDuration =
            `${2 + Math.random() * 3}s`;

        container.appendChild(star);
    }
}

/* =========================
   SMOOTH SCROLL
========================= */

document
.querySelectorAll('a[href^="#"]')
.forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(
                this.getAttribute("href")
            );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});

/* =========================
   NAVBAR SCROLL EFFECT
========================= */

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(26,10,46,0.98)";

        navbar.style.boxShadow =
            "0 5px 20px rgba(0,0,0,0.25)";

    } else {

        navbar.style.background =
            "rgba(26,10,46,0.95)";

        navbar.style.boxShadow = "none";

    }

});

/* =========================
   REVEAL ANIMATION
========================= */

const revealElements =
    document.querySelectorAll(
        ".service-card, .event-item, .sermon-card, .contact-card, .value-card"
    );

function revealOnScroll() {

    revealElements.forEach(el => {

        const elementTop =
            el.getBoundingClientRect().top;

        const windowHeight =
            window.innerHeight;

        if (elementTop < windowHeight - 100) {

            el.style.opacity = "1";
            el.style.transform =
                "translateY(0)";

        }

    });

}

revealElements.forEach(el => {

    el.style.opacity = "0";

    el.style.transform =
        "translateY(40px)";

    el.style.transition =
        "all 0.8s ease";

});

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();



/* =========================
   PRAYER FORM
========================= */

const prayerFormButton =
    document.querySelector(".btn-submit");

if (prayerFormButton) {

    prayerFormButton.addEventListener(
        "click",
        function () {

            alert(
                "Thank you! Your prayer request has been submitted."
            );

        }
    );

}

/* =========================
   HERO BUTTON ANIMATION
========================= */

const heroButtons =
    document.querySelectorAll(
        ".btn-primary, .btn-outline"
    );

heroButtons.forEach(btn => {

    btn.addEventListener(
        "mouseenter",
        () => {

            btn.style.transform =
                "translateY(-3px)";
        }
    );

    btn.addEventListener(
        "mouseleave",
        () => {

            btn.style.transform =
                "translateY(0)";
        }
    );

});

/* =========================
   PAGE LOADED
========================= */

window.addEventListener(
    "load",
    () => {

        document.body.style.opacity = "1";

        console.log(
            "Grace Fellowship Church Loaded Successfully"
        );

    }
);
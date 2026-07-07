/* ==========================================
   म'LANG by MalangVerse
   Luxury Landing Page Script
========================================== */

// ---------------------------
// CUSTOM CURSOR
// ---------------------------

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

document.querySelectorAll("a, button, .card, .collection-card").forEach((el) => {
    el.addEventListener("mouseenter", () => {
        cursor.classList.add("active");
    });

    el.addEventListener("mouseleave", () => {
        cursor.classList.remove("active");
    });
});

// ---------------------------
// SCROLL PROGRESS BAR
// ---------------------------

const progress = document.querySelector(".progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percent = (scrollTop / scrollHeight) * 100;

    progress.style.width = percent + "%";
});

// ---------------------------
// SCROLL REVEAL
// ---------------------------

const reveals = document.querySelectorAll(
    ".section,.card,.collection-card,.contact-box"
);

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });
    },
    {
        threshold: 0.15,
    }
);

reveals.forEach((item) => {

    item.classList.add("reveal");

    revealObserver.observe(item);

});

// ---------------------------
// DARK MODE
// ---------------------------

const toggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("malang-theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    toggle.innerHTML = "☀";

}

toggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        toggle.innerHTML = "☀";

        localStorage.setItem("malang-theme", "dark");

    } else {

        toggle.innerHTML = "☾";

        localStorage.setItem("malang-theme", "light");

    }

});

// ---------------------------
// BUTTON RIPPLE
// ---------------------------

document.querySelectorAll(".btn").forEach((button) => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(
            this.clientWidth,
            this.clientHeight
        );

        circle.style.width = diameter + "px";
        circle.style.height = diameter + "px";

        circle.style.position = "absolute";
        circle.style.borderRadius = "50%";
        circle.style.background = "rgba(255,255,255,.4)";
        circle.style.transform = "scale(0)";
        circle.style.animation = "ripple .6s linear";
        circle.style.left =
            e.offsetX - diameter / 2 + "px";
        circle.style.top =
            e.offsetY - diameter / 2 + "px";

        this.appendChild(circle);

        setTimeout(() => {

            circle.remove();

        }, 600);

    });

});

// ---------------------------
// RIPPLE KEYFRAME
// ---------------------------

const rippleStyle = document.createElement("style");

rippleStyle.innerHTML = `

.btn{

overflow:hidden;

position:relative;

}

@keyframes ripple{

to{

transform:scale(4);

opacity:0;

}

}

`;

document.head.appendChild(rippleStyle);

// ---------------------------
// MAGNETIC BUTTON
// ---------------------------

document.querySelectorAll(".btn").forEach((button) => {

    button.addEventListener("mousemove", (e) => {

        const rect = button.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const moveX =
            (x - rect.width / 2) / 8;

        const moveY =
            (y - rect.height / 2) / 8;

        button.style.transform =
            `translate(${moveX}px,${moveY}px)`;

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform =
            "translate(0,0)";

    });

});

// ---------------------------
// HERO TEXT ANIMATION
// ---------------------------

const heroTitle =
    document.querySelector(".hero h1");

heroTitle.animate(

    [

        {
            opacity: 0,
            transform: "translateY(50px)",
        },

        {
            opacity: 1,
            transform: "translateY(0)",
        },

    ],

    {

        duration: 1500,

        easing: "ease",

        fill: "forwards",

    }

);

// ---------------------------
// PARALLAX BLOBS
// ---------------------------

const blobs = document.querySelectorAll(".blob");

window.addEventListener("mousemove", (e) => {

    const x = e.clientX / window.innerWidth;

    const y = e.clientY / window.innerHeight;

    blobs.forEach((blob, index) => {

        const speed = (index + 1) * 20;

        blob.style.transform = `translate(${x * speed}px,${
            y * speed
        }px)`;

    });

});

// ---------------------------
// NAV SHADOW
// ---------------------------

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.style.boxShadow =
            "0 15px 40px rgba(0,0,0,.08)";

    } else {

        header.style.boxShadow = "none";

    }

});

// ---------------------------
// FADE LOGO
// ---------------------------

window.addEventListener("load", () => {

    document.querySelector(".logo").animate(

        [

            {
                opacity: 0,
                transform: "scale(.9)",
            },

            {
                opacity: 1,
                transform: "scale(1)",
            },

        ],

        {

            duration: 1800,

            fill: "forwards",

        }

    );

});

// ---------------------------
// SMOOTH SCROLL LINKS
// ---------------------------

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target =
        document.querySelector(
            this.getAttribute("href")
        );

        target.scrollIntoView({

            behavior:"smooth"

        });

    });

});

// ---------------------------
// FLOATING PARTICLES
// ---------------------------

for(let i=0;i<18;i++){

    const particle =
    document.createElement("div");

    particle.className="particle";

    particle.style.left=
    Math.random()*100+"vw";

    particle.style.top=
    Math.random()*100+"vh";

    particle.style.animationDelay=
    Math.random()*8+"s";

    particle.style.animationDuration=
    12+Math.random()*12+"s";

    document.body.appendChild(particle);

}

const particleStyle=
document.createElement("style");

particleStyle.innerHTML=`

.particle{

position:fixed;

width:5px;

height:5px;

background:rgba(107,84,69,.18);

border-radius:50%;

pointer-events:none;

animation:floatParticle linear infinite;

z-index:-1;

}

@keyframes floatParticle{

0%{

transform:translateY(0);

opacity:0;

}

20%{

opacity:1;

}

100%{

transform:translateY(-120vh);

opacity:0;

}

}

`;

document.head.appendChild(particleStyle);

// ---------------------------
// END
// ---------------------------

console.log("म'LANG Luxury Experience Loaded");
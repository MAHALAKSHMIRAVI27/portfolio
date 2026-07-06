// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ==========================================
// ACTIVE NAVIGATION LINK
// ==========================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    if (link.href === window.location.href) {
        link.classList.add("active");
    }

});

// ==========================================
// REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(
    ".about-preview, .skills, .stats, .projects-preview, .testimonial, .contact-cta"
);

const revealOnScroll = () => {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 120) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

};

revealElements.forEach((element) => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all 0.8s ease";

});

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ==========================================
// TYPING EFFECT
// ==========================================

const typingText = [
    "Full Stack Web Developer",
    "AI Enthusiast",
    "React Developer",
    "Node.js Developer"
];

const typingElement = document.querySelector(".hero-text h3");

if (typingElement) {

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = typingText[wordIndex];

        if (!deleting) {

            typingElement.textContent = currentWord.substring(0, charIndex++);
        } else {

            typingElement.textContent = currentWord.substring(0, charIndex--);
        }

        let speed = deleting ? 50 : 100;

        if (!deleting && charIndex === currentWord.length + 1) {

            deleting = true;
            speed = 1500;

        }

        if (deleting && charIndex === 0) {

            deleting = false;
            wordIndex = (wordIndex + 1) % typingText.length;

        }

        setTimeout(typeEffect, speed);

    }

    typeEffect();

}

// ==========================================
// DARK MODE
// ==========================================

const darkModeBtn = document.createElement("button");

darkModeBtn.innerHTML = "🌙";

darkModeBtn.setAttribute("aria-label", "Toggle Dark Mode");

darkModeBtn.style.position = "fixed";
darkModeBtn.style.bottom = "95px";
darkModeBtn.style.right = "25px";
darkModeBtn.style.width = "55px";
darkModeBtn.style.height = "55px";
darkModeBtn.style.borderRadius = "50%";
darkModeBtn.style.border = "none";
darkModeBtn.style.cursor = "pointer";
darkModeBtn.style.fontSize = "20px";
darkModeBtn.style.background = "#2563eb";
darkModeBtn.style.color = "white";
darkModeBtn.style.zIndex = "999";

document.body.appendChild(darkModeBtn);

darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

});

// ==========================================
// YEAR IN FOOTER
// ==========================================

const footer = document.querySelector("footer p");

if (footer) {

    footer.innerHTML =
        `© ${new Date().getFullYear()} Mahalakshmi R. All Rights Reserved.`;

}

// ==========================================
// PRELOADER (OPTIONAL)
// ==========================================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log("Welcome to Mahalakshmi's Portfolio 🚀");
/* ========================================
   1. MOBILE NAVIGATION
======================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const navLinks = document.querySelectorAll(".nav-link");

function closeMenu() {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

navLinks.forEach(link => {

    link.addEventListener("click", () => {
        closeMenu();
    });

});


/* ========================================
   2. CURRENT YEAR
======================================== */

const yearElement = document.getElementById("current-year");

yearElement.textContent = new Date().getFullYear();


/* ========================================
   3. ACTIVE NAVIGATION
======================================== */

const sections = document.querySelectorAll("main section[id]");

function updateActiveLink() {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.id;
        }

    });

    navLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === "#" + currentSection;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}

window.addEventListener("scroll", updateActiveLink, {
    passive: true
});

updateActiveLink();


/* ========================================
   4. CLOSE MENU WITH ESCAPE
======================================== */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
        menuToggle.focus();
    }

});


/* ========================================
   5. CLOSE MENU WHEN CLICKING OUTSIDE
======================================== */

document.addEventListener("click", event => {

    const clickedInsideMenu =
        navigation.contains(event.target);

    const clickedToggle =
        menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
        closeMenu();
    }

});
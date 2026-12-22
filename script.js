const navbar = document.querySelector(".navbar");
const logo = document.querySelector(".logo");
const navLinks = document.querySelector(".nav-links");

const scrollDistance = 250;

let ticking = false;

function updateNavbar() {
    if (!navbar || !logo || !navLinks) return;

    // Keep the mobile navigation expanded.
    if (window.innerWidth <= 768) {
        navbar.style.removeProperty("--nav-width");
        navbar.style.removeProperty("--logo-width");
        navbar.style.setProperty("--scroll-progress", 0);
        return;
    }

    // Calculate scroll progress between 0 and 1.
    const progress = Math.min(
        Math.max(window.scrollY / scrollDistance, 0),
        1
    );

    // Measure the available desktop width.
    const expandedWidth = Math.min(
        window.innerWidth - 80,
        1200
    );

    // Measure the space needed for navigation links.
    const compactWidth = navLinks.scrollWidth + 50;

    // Interpolate between expanded and compact widths.
    const currentWidth =
        expandedWidth -
        (expandedWidth - compactWidth) * progress;

    // Measure the full name without clipping.
  const fullLogoWidth = Math.max(
    logo.scrollWidth,
    logo.scrollWidth + 0
);

    // Gradually compress the logo.
    const currentLogoWidth =
        fullLogoWidth * (1 - progress);

    // Apply the calculated values.
    navbar.style.setProperty(
        "--nav-width",
        `${currentWidth}px`
    );

    navbar.style.setProperty(
        "--logo-width",
        `${currentLogoWidth}px`
    );

    navbar.style.setProperty(
        "--scroll-progress",
        progress
    );
}

function requestNavbarUpdate() {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateNavbar();
            ticking = false;
        });

        ticking = true;
    }
}

window.addEventListener(
    "scroll",
    requestNavbarUpdate,
    { passive: true }
);

window.addEventListener(
    "resize",
    requestNavbarUpdate
);

updateNavbar();
/* ==================================
   EXPANDABLE CONTACT FORM
================================== */

const contactExpandable = document.getElementById("contactExpandable");
const contactToggle = document.getElementById("contactToggle");
const contactFormPanel = document.getElementById("contactFormPanel");

if (contactExpandable && contactToggle && contactFormPanel) {

    contactToggle.addEventListener("click", () => {

        const isOpen = contactExpandable.classList.toggle("open");

        contactToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        contactFormPanel.inert = !isOpen;

    });

}
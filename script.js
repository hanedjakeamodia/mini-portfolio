
// Hide the opening screen after the page loads.
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  window.setTimeout(() => loader.classList.add("hidden"), 450);
});

// Rotating role text in the hero section.
const typedRole = document.getElementById("typedRole");
const roles = ["BSIT Student", "Aspiring Developer", "Creative Learner"];
let roleIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeRole() {
  if (!typedRole) return;

  const currentRole = roles[roleIndex];

  if (deleting) {
    letterIndex--;
  } else {
    letterIndex++;
  }

  typedRole.textContent = currentRole.slice(0, letterIndex);

  let delay = deleting ? 55 : 95;

  if (!deleting && letterIndex === currentRole.length) {
    deleting = true;
    delay = 1250;
  } else if (deleting && letterIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }

  window.setTimeout(typeRole, delay);
}

typeRole();

// Reveal sections when they enter the screen.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

// Animate skill bars.
const skillsSection = document.querySelector("#skills");
let skillsAnimated = false;

if (skillsSection) {
  const skillsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !skillsAnimated) {
        document.querySelectorAll(".skill-track span").forEach((bar) => {
          bar.style.width = `${bar.dataset.level || 0}%`;
        });

        skillsAnimated = true;
        observer.disconnect();
      }
    });
  }, { threshold: 0.25 });

  skillsObserver.observe(skillsSection);
}

// Mobile navigation menu.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Highlight the active navigation link.
const pageSections = document.querySelectorAll("main section[id]");
const pageNavLinks = document.querySelectorAll(".nav-link");

const activeSectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      pageNavLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

pageSections.forEach((section) => {
  activeSectionObserver.observe(section);
});

// Mouse-following glow effect.
const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

// Automatically update the footer year.
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

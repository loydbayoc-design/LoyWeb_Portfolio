const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const backToTop = document.querySelector(".back-to-top");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector(".form-status");

navToggle?.addEventListener("click", () => {
    const isOpen = navToggle.classList.toggle("open");
    navLinks?.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navToggle?.classList.remove("open");
        navLinks?.classList.remove("open");
        navToggle?.setAttribute("aria-expanded", "false");
        navToggle?.setAttribute("aria-label", "Open navigation");
    });
});

const sections = [...document.querySelectorAll("main section[id]")];
const observedLinks = [...document.querySelectorAll(".nav-links a")];

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        observedLinks.forEach((link) => {
            link.classList.toggle("active", link.hash === `#${entry.target.id}`);
        });
    });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });

sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
    });
}, { threshold: 0.12 });

document.querySelectorAll("#about, #skills, #education, #leadership, #projects, #links, #contact")
    .forEach((section) => {
        section.classList.add("reveal");
        revealObserver.observe(section);
    });

window.addEventListener("scroll", () => {
    backToTop?.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });

backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        if (formStatus) {
            formStatus.textContent = "Please complete all required fields.";
            formStatus.style.color = "#ffb4b4";
        }
        return;
    }

    const data = new FormData(contactForm);
    const message = {
        name: String(data.get("name")).trim(),
        email: String(data.get("email")).trim(),
        subject: String(data.get("subject")).trim(),
        message: String(data.get("message")).trim(),
        savedAt: new Date().toISOString()
    };

    try {
        localStorage.setItem("portfolioContactDraft", JSON.stringify(message));
        if (formStatus) {
            formStatus.textContent = "Your message draft is saved on this device.";
            formStatus.style.color = "";
        }
        contactForm.reset();
    } catch {
        if (formStatus) {
            formStatus.textContent = "The draft could not be saved in this browser.";
            formStatus.style.color = "#ffb4b4";
        }
    }
});

const backToTopButton = document.querySelector(".back-to-top");

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("is-open");
        menuToggle.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("is-open");
            menuToggle.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            navigation.classList.remove("is-open");
            menuToggle.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        }
    });
}

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const filter = button.dataset.filter;

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });
        button.classList.add("active");

        projectCards.forEach(function (card) {
            const categories = card.dataset.category || "";
            const shouldShow = filter === "all" || categories.includes(filter);
            card.classList.toggle("is-hidden", !shouldShow);
        });
    });
});

const currentFile = window.location.pathname.split("/").pop() || "index.html";
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {
    if (link.getAttribute("href") === currentFile) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});

const yearElement = document.querySelector("#current-year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

if (backToTopButton) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTopButton.classList.add("is-visible");
        } else {
            backToTopButton.classList.remove("is-visible");
        }
    });

    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

const revealElements = document.querySelectorAll(
    ".hero-text, .hero-image, .overview-card"
);

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {
    question.addEventListener("click", function () {
        const faqItem = question.closest(".faq-item");
        const isOpen = faqItem.classList.toggle("is-open");

        question.setAttribute("aria-expanded", String(isOpen));
        faqItem.querySelector(".faq-icon").textContent = isOpen ? "−" : "+";
    });
});

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = contactForm.querySelector("#name");
        const email = contactForm.querySelector("#email");
        const subject = contactForm.querySelector("#subject");
        const message = contactForm.querySelector("#message");
        const company = contactForm.querySelector("#company");
        const formStatus = contactForm.querySelector(".form-status");
        let isValid = true;

        const fields = [
            { element: name, emptyText: "Please enter your name.", length: 2 },
            { element: email, emptyText: "Please enter your email.", length: 3 },
            { element: subject, emptyText: "Please enter a subject.", length: 3 },
            { element: message, emptyText: "Please enter a message.", length: 10 }
        ];

        fields.forEach(function (field) {
            const group = field.element.closest(".form-group");
            const error = group.querySelector(".field-error");
            const value = field.element.value.trim();

            group.classList.remove("is-invalid");
            error.textContent = "";

            if (!value) {
                error.textContent = field.emptyText;
                group.classList.add("is-invalid");
                isValid = false;
            } else if (value.length < field.length) {
                error.textContent = "Please enter at least " + field.length + " characters.";
                group.classList.add("is-invalid");
                isValid = false;
            }
        });

        if (email.value.trim() && !email.checkValidity()) {
            const emailGroup = email.closest(".form-group");
            emailGroup.classList.add("is-invalid");
            emailGroup.querySelector(".field-error").textContent =
                "Please enter a valid email address.";
            isValid = false;
        }

        if (company.value.trim()) {
            formStatus.className = "form-status error";
            formStatus.textContent = "The form could not be submitted.";
            return;
        }

        if (!isValid) {
            formStatus.className = "form-status error";
            formStatus.textContent = "Please correct the highlighted fields.";
            return;
        }

        formStatus.className = "form-status success";
        formStatus.textContent =
            "Thank you. Your message passed validation. Connect a form service before using this live.";
        contactForm.reset();
    });
}

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
}
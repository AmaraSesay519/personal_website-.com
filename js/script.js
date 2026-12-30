// This script handles the website's navigation, project filters, FAQ, contact
// form submission, back-to-top button, and reveal-on-scroll animations.

// Find the button that scrolls the visitor back to the top of the page.
const backToTopButton = document.querySelector(".back-to-top");

// Find the mobile navigation button and the navigation menu.
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

// Run mobile navigation behavior only when both navigation elements exist.
if (menuToggle && navigation) {
    // Toggle the menu open or closed when the menu button is clicked.
    menuToggle.addEventListener("click", function () {
        // Add or remove the open class on the menu and remember the resulting state.
        const isOpen = navigation.classList.toggle("is-open");
        // Apply the open state styling to the menu button.
        menuToggle.classList.toggle("is-open", isOpen);
        // Update the button state for screen readers.
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        // Change the accessible label to match the action available next.
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    // Close the mobile menu after a visitor chooses a navigation link.
    navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            // Remove the open state from the menu.
            navigation.classList.remove("is-open");
            // Remove the open state from the menu button.
            menuToggle.classList.remove("is-open");
            // Reset the button's accessibility state.
            menuToggle.setAttribute("aria-expanded", "false");
            // Reset the button's accessible label.
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
    });

    // Close the mobile navigation when the Escape key is pressed.
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            // Hide the navigation menu.
            navigation.classList.remove("is-open");
            // Reset the menu button styling.
            menuToggle.classList.remove("is-open");
            // Report that the menu is closed to assistive technology.
            menuToggle.setAttribute("aria-expanded", "false");
            // Restore the label for opening the menu.
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        }
    });
}

// Find all project filter buttons and all project cards.
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

// Add a click handler to each project filter button.
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        // Read the category selected by the clicked button.
        const filter = button.dataset.filter;

        // Remove the active styling from every filter button.
        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });
        // Apply active styling to the button that was selected.
        button.classList.add("active");

        // Check each project card against the selected category.
        projectCards.forEach(function (card) {
            // Use an empty category value if the card has no category attribute.
            const categories = card.dataset.category || "";
            // Show the card for "all" or when its categories include the filter.
            const shouldShow = filter === "all" || categories.includes(filter);
            // Hide or show the card using the is-hidden CSS class.
            card.classList.toggle("is-hidden", !shouldShow);
        });
    });
});

// Get the current HTML file name, or use the index page as a fallback.
const currentFile = window.location.pathname.split("/").pop() || "index.html";
// Find every navigation link that should receive an active state.
const navLinks = document.querySelectorAll(".nav-link");

// Compare each navigation link with the current page.
navLinks.forEach(function (link) {
    if (link.getAttribute("href") === currentFile) {
        // Style the link as the active navigation item.
        link.classList.add("active");
        // Tell assistive technology that this link represents the current page.
        link.setAttribute("aria-current", "page");
    }
});

// Find the element reserved for displaying the current year.
const yearElement = document.querySelector("#current-year");
if (yearElement) {
    // Replace the placeholder text with the browser's current year.
    yearElement.textContent = new Date().getFullYear();
}

// Run back-to-top behavior only when the button exists on the page.
if (backToTopButton) {
    // Show or hide the back-to-top button based on the scroll position.
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            // Display the button after the visitor scrolls down 300 pixels.
            backToTopButton.classList.add("is-visible");
        } else {
            // Hide the button near the top of the page.
            backToTopButton.classList.remove("is-visible");
        }
    });

    // Scroll smoothly to the top when the button is clicked.
    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// Select the page sections that will use reveal-on-scroll animation.
const revealElements = document.querySelectorAll(
    ".hero-text, .hero-image, .overview-card"
);

// Find every FAQ question button.
const faqQuestions = document.querySelectorAll(".faq-question");

// Add an expand and collapse handler to each FAQ question.
faqQuestions.forEach(function (question) {
    question.addEventListener("click", function () {
        // Find the FAQ item that contains the clicked question.
        const faqItem = question.closest(".faq-item");
        // Toggle the item open state and store whether it is now open.
        const isOpen = faqItem.classList.toggle("is-open");

        // Update the screen-reader expanded state.
        question.setAttribute("aria-expanded", String(isOpen));
        // Change the visible FAQ icon to a minus or plus.
        faqItem.querySelector(".faq-icon").textContent = isOpen ? "−" : "+";
    });
});

// Find the contact form, if this page contains one.
const contactForm = document.querySelector(".contact-form");

// Run contact form validation only when the form exists.
if (contactForm) {
    // Intercept submission so JavaScript can validate the form locally.
    contactForm.addEventListener("submit", function (event) {
        // Prevent the browser from performing a normal form submission.
        event.preventDefault();

        // Collect the form fields and status message used for validation.
        const name = contactForm.querySelector("#name");
        const email = contactForm.querySelector("#email");
        const subject = contactForm.querySelector("#subject");
        const message = contactForm.querySelector("#message");
        const company = contactForm.querySelector("#company");
        const formStatus = contactForm.querySelector(".form-status");
        // Start with the assumption that all required fields are valid.
        let isValid = true;

        // Define the fields that require a non-empty value and minimum length.
        const fields = [
            { element: name, emptyText: "Please enter your name.", length: 2 },
            { element: email, emptyText: "Please enter your email.", length: 3 },
            { element: subject, emptyText: "Please enter a subject.", length: 3 },
            { element: message, emptyText: "Please enter a message.", length: 10 }
        ];

        // Validate each required text field in turn.
        fields.forEach(function (field) {
            // Find the wrapper used to display validation styling.
            const group = field.element.closest(".form-group");
            // Find the element reserved for this field's error message.
            const error = group.querySelector(".field-error");
            // Remove surrounding whitespace before checking the value.
            const value = field.element.value.trim();

            // Clear any previous invalid styling and error message.
            group.classList.remove("is-invalid");
            error.textContent = "";

            if (!value) {
                // Display the field-specific message when it is empty.
                error.textContent = field.emptyText;
                // Mark the form group as invalid.
                group.classList.add("is-invalid");
                isValid = false;
            } else if (value.length < field.length) {
                // Display a minimum-length error for a short value.
                error.textContent = "Please enter at least " + field.length + " characters.";
                // Mark the form group as invalid.
                group.classList.add("is-invalid");
                isValid = false;
            }
        });

        // Check email syntax separately when an email value is present.
        if (email.value.trim() && !email.checkValidity()) {
            // Find the email field's form group.
            const emailGroup = email.closest(".form-group");
            // Mark the email field as invalid.
            emailGroup.classList.add("is-invalid");
            // Display an email-format error message.
            emailGroup.querySelector(".field-error").textContent =
                "Please enter a valid email address.";
            isValid = false;
        }

        // Treat a filled hidden honeypot field as a likely automated submission.
        if (company.value.trim()) {
            // Set an error status and explain that submission was blocked.
            formStatus.className = "form-status error";
            formStatus.textContent = "The form could not be submitted.";
            return;
        }

        // Stop submission if any field failed validation.
        if (!isValid) {
            // Set and display a general validation error.
            formStatus.className = "form-status error";
            formStatus.textContent = "Please correct the highlighted fields.";
            return;
        }

        // Display a success message after all validation checks pass.
        
        // Send the validated message to Web3Forms, which emails it to you.
        const sendButton = contactForm.querySelector('button[type="submit"]');
        sendButton.disabled = true;
        formStatus.className = "form-status success";
        formStatus.textContent = "Sending...";

        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: new FormData(contactForm)
        })
            .then(function (response) {
                return response.json();
            })
            .then(function (result) {
                if (!result.success) {
                    throw new Error(result.message);
                }
                formStatus.textContent = "Thank you. Your message has been sent.";
                contactForm.reset();
            })
            .catch(function () {
                formStatus.className = "form-status error";
                formStatus.textContent = "Message not sent. Please try again.";
            })
            .finally(function () {
                sendButton.disabled = false;
            });
    });
}

// Use IntersectionObserver when the browser supports reveal animations.
if ("IntersectionObserver" in window) {
    // Create an observer that reveals each element as it enters the viewport.
    const revealObserver = new IntersectionObserver(function (entries, observer) {
        // Inspect each element currently reported by the observer.
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                // Make the visible element's CSS reveal animation active.
                entry.target.classList.add("is-visible");
                // Stop observing the element after it has been revealed.
                observer.unobserve(entry.target);
            }
        });
    }, {
        // Require at least 15 percent of an element to be visible before revealing it.
        threshold: 0.15
    });

    // Prepare every reveal element and begin observing it.
    revealElements.forEach(function (element) {
        // Add the hidden reveal state before the observer detects visibility.
        element.classList.add("reveal");
        // Start watching the element for viewport entry.
        revealObserver.observe(element);
    });
}
document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".contact-card");
    const forms = document.querySelectorAll(".contact-form");

    // Switch between inquiry forms
    cards.forEach(card => {

        card.addEventListener("click", () => {

            // Remove the selected appearance from all cards
            cards.forEach(item => {
                item.classList.remove("selected");
            });

            // Highlight the clicked card
            card.classList.add("selected");

            // Hide all forms
            forms.forEach(form => {
                form.classList.remove("visible");
            });

            // Show the corresponding form
            const formName = card.dataset.form;
            const selectedForm = document.getElementById(formName + "-form");

            selectedForm.classList.add("visible");

        });

    });


    // Handle form submissions
    const inquiryForms = document.querySelectorAll(".inquiry-form");
    const successMessage = document.getElementById("submission-success");

    inquiryForms.forEach(form => {

        form.addEventListener("submit", async (event) => {

            // Stop the normal form submission
            event.preventDefault();

            const submitButton = form.querySelector('button[type="submit"]');

            // Temporarily disable the button
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";

            try {

                // Send the inquiry to Formspree
                const response = await fetch(form.action, {
                    method: "POST",
                    body: new FormData(form),
                    headers: {
                        "Accept": "application/json"
                    }
                });

                if (response.ok) {

                    // Hide the contact page sections
                    document.querySelector(".contact-options").style.display = "none";
                    document.querySelector(".contact-divider").style.display = "none";
                    document.querySelector(".contact-form-section").style.display = "none";

                    // Show the thank-you message immediately
                    successMessage.style.animation = "none";
                    successMessage.offsetHeight;
                    successMessage.style.animation = "successFadeIn 1.2s ease forwards";
                    successMessage.style.display = "block";

                } else {

                    throw new Error("Form submission failed.");

                }

            } catch (error) {

                alert("Sorry! Your message couldn't be sent. Please try again.");

                submitButton.disabled = false;
                submitButton.textContent = "Send Inquiry";

            }

        });

    });

});
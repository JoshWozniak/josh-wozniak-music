document.addEventListener("DOMContentLoaded", () => {

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {

        const question = item.querySelector(".faq-question");
        const symbol = question.querySelector("span");

        question.addEventListener("click", () => {

            item.classList.toggle("active");

            if (item.classList.contains("active")) {
                symbol.textContent = "−";
            } else {
                symbol.textContent = "+";
            }

        });

    });

});
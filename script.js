document.addEventListener("DOMContentLoaded", function() {
    const elements = document.querySelectorAll(".h-p"); // FIX: tadinya ".fade-in"

    function checkPosition() {
        const triggerBottom = window.innerHeight * 0.85;

        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < triggerBottom) {
                el.classList.add("show");
            }
        });
    }

    window.addEventListener("scroll", checkPosition);
    checkPosition();
});


// Display current year in footer
document.addEventListener("DOMContentLoaded", function () {
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.innerHTML = `© ${new Date().getFullYear()} Kalyan | Data Analyst Portfolio`;
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });
});

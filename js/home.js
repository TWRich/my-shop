const menuButton = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function() {
        navLinks.classList.toggle("show");
    });
}

const shopButtons = document.querySelectorAll(".shop-btn");

shopButtons.forEach(button => {
    button.addEventListener("click", function() {
        window.location.href = "shop.html";
    });
});
document.querySelectorAll("#open-popup").forEach(function (button) {
    button.addEventListener("click", function () {
        const popup = document.querySelector("#contactPopup");
        popup.classList.remove("contact-popup-hide");
        popup.classList.add("contact-popup-show");
    });
});

document.querySelector(".closing.mark").addEventListener("click", function () {
    const popup = document.querySelector("#contactPopup");
    popup.classList.remove("contact-popup-show");
    popup.classList.add("contact-popup-hide");
});

const burgerMenu = document.querySelector('.burger-menu');
const mobileMenu = document.querySelector('.mobile-menu');

burgerMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

document.addEventListener("click", function (event) {
    const popup = document.querySelector("#contactPopup");
    if (popup.classList.contains("contact-popup-show") && !popup.contains(event.target) && event.target.id !== "open-popup") {
        popup.classList.remove("contact-popup-show");
        popup.classList.add("contact-popup-hide");
    }
});













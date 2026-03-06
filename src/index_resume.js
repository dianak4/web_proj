const burgerMenu = document.querySelector('.burger-menu');
const mobileMenu = document.querySelector('.mobile-menu');

burgerMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

const textarea = document.getElementById("finished-resume");
textarea.addEventListener("input", function () {
    this.style.height = "auto";
    this.style.height = `${this.scrollHeight}px`;
});

textarea.style.height = `${textarea.scrollHeight}px`;


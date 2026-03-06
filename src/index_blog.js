const burgerMenu = document.querySelector('.burger-menu');
const mobileMenu = document.querySelector('.mobile-menu');

burgerMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

document.getElementById('category').addEventListener('change', () => {
    const selectedCategory = document.getElementById('category').value; // Get selected category
    const blogItems = document.querySelectorAll('.blog-item');

    // Loop through each blog item and show or hide based on the category
    blogItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');

        // Show or hide the blog items based on the selected category
        if (selectedCategory === itemCategory || selectedCategory === '') {
            item.style.display = 'block'; // Show the item
        } else {
            item.style.display = 'none'; // Hide the item
        }
    });
});


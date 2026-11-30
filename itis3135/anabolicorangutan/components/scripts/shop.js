// Retrieve the category buttons and product cards.
const filterButtons = document.querySelectorAll("[data-filter]");
const products = document.querySelectorAll("[data-category]");

// Display products that match the selected category.
function filterProducts(category) {
    products.forEach(function (product) {
        const matchesCategory =
            category === "all" ||
            product.dataset.category === category;

        product.hidden = !matchesCategory;
    });

    // Update the accessibility state of each filter button.
    filterButtons.forEach(function (button) {
        button.setAttribute(
            "aria-pressed",
            button.dataset.filter === category
        );
    });
}

// Listen for clicks on each category button.
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        filterProducts(button.dataset.filter);
    });
});

// Display all products when the page initially loads.
filterProducts("all");
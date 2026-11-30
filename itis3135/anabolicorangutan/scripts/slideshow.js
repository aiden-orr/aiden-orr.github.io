// Featured products displayed in the home page slideshow.
const slides = [
    {
        image: "images/hoodie.jpeg",
        caption: "Anabolic Training Hoodie"
    },
    {
        image: "images/shirt.jpeg",
        caption: "Anabolic Training Shirt"
    },
    {
        image: "images/shorts.jpeg",
        caption: "Anabolic Training Shorts"
    },
    {
        image: "images/gymbag.jpeg",
        caption: "Anabolic Gym Bag"
    },
    {
        image: "images/belt.jpeg",
        caption: "Anabolic Lifting Belt"
    },
    {
        image: "images/straps.jpeg",
        caption: "Anabolic Lifting Straps"
    }
];

let currentSlide = 0;

const slideImage = document.getElementById("slide-image");
const slideCaption = document.getElementById("slide-caption");
const previousButton = document.getElementById("previous-slide");
const nextButton = document.getElementById("next-slide");

// Update the displayed product image and caption.
function showSlide() {
    slideImage.src = slides[currentSlide].image;
    slideImage.alt = slides[currentSlide].caption;
    slideCaption.textContent = slides[currentSlide].caption;
}

// Move backward through the slideshow.
previousButton.addEventListener("click", function () {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide();
});

// Move forward through the slideshow.
nextButton.addEventListener("click", function () {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide();
});

showSlide();
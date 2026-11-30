// Featured products displayed in the home page slideshow.
const slides = [
    {
        image: "images/jungle-hoodie.svg",
        caption: "Anabolic Training Hoodie"
    },
    {
        image: "images/performance-shirt.svg",
        caption: "Anabolic Training Shirt"
    },
    {
        image: "images/training-shorts.svg",
        caption: "Anabolic Training Shorts"
    },
    {
        image: "images/gym-bag.svg",
        caption: "Anabolic Gym Bag"
    },
    {
        image: "images/lifting-belt.svg",
        caption: "Anabolic Lifting Belt"
    },
    {
        image: "images/lifting-straps.svg",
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
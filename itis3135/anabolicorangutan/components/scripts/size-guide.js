const sizeForm = document.getElementById("size-form");
const clothingType = document.getElementById("clothing-type");
const measurementInput = document.getElementById("measurement");
const sizeResult = document.getElementById("size-result");

// Maximum measurements for each available clothing size.
const sizeChart = {
    chest: [
        { size: "Small", max: 36 },
        { size: "Medium", max: 40 },
        { size: "Large", max: 44 },
        { size: "Extra Large", max: 48 },
        { size: "XXL", max: 52 }
    ],
    waist: [
        { size: "Small", max: 30 },
        { size: "Medium", max: 33 },
        { size: "Large", max: 36 },
        { size: "Extra Large", max: 40 },
        { size: "XXL", max: 44 }
    ]
};

// Calculate the recommended clothing size.
function recommendSize(type, measurement) {
    const minimum = type === "chest" ? 34 : 28;

    if (measurement < minimum) {
        return null;
    }

    const recommendation = sizeChart[type].find(function (entry) {
        return measurement <= entry.max;
    });

    return recommendation ? recommendation.size : null;
}

// Display a recommendation without refreshing the page.
sizeForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const type = clothingType.value;
    const measurement = Number(measurementInput.value);

    if (!Number.isFinite(measurement) || measurement <= 0) {
        sizeResult.textContent = "Please enter a valid measurement.";
        return;
    }

    const recommendedSize = recommendSize(type, measurement);

    if (recommendedSize) {
        sizeResult.textContent =
            "Your recommended size is: " + recommendedSize;
    } else {
        sizeResult.textContent =
            "Your measurement is outside our available size range.";
    }
});

// Clear the recommendation when the form is reset.
sizeForm.addEventListener("reset", function () {
    sizeResult.textContent = "";
});
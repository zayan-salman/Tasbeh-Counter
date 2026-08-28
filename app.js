// Starting count
let count = 0;

// Goal
let goal = 33;


// HTML elements
const countText = document.getElementById("count");
const countButton = document.getElementById("countButton");
const resetButton = document.getElementById("resetButton");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");


// Progress update karne ka function
function updateProgress() {

    let percentage = (count / goal) * 100;

    // Progress 100% se zyada na ho
    if (percentage > 100) {
        percentage = 100;
    }

    // Progress bar ki width change karo
    progressFill.style.width = percentage + "%";

    // Percentage screen par show karo
    progressText.textContent = Math.floor(percentage) + "%";
}


// TAP button
countButton.addEventListener("click", function () {

    count = count + 1;

    countText.textContent = count;

    updateProgress();

});


// Reset button
resetButton.addEventListener("click", function () {

    count = 0;

    countText.textContent = count;

    updateProgress();

});
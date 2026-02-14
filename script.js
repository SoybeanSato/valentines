// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");
const finalText = document.getElementById("final-text");

// Open letter on envelope click
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";
});

// NO button moves randomly on hover
noBtn.addEventListener("mouseover", () => {
    // reset transform so movement is always from center
    noBtn.style.transform = "translate(0, 0)";

    const distance = 120; // max pixels to move
    const angle = Math.random() * 2 * Math.PI;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// YES button click shows final text
yesBtn.addEventListener("click", () => {
    finalText.style.display = "block";
});

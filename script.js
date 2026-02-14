const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");

const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

const title = document.getElementById("letter-title");
const cat = document.getElementById("letter-cat");
const finalText = document.getElementById("final-text");

// Show the letter when envelope is clicked
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";
    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);
});

// Move NO button away
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 300 - 150;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// YES clicked
yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee!";
    cat.src = "cat_dance.gif"; // must be correct filename
    document.querySelector(".buttons").style.display = "none";
    finalText.style.display = "block";
});


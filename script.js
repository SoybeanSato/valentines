const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");
const finalMessage = document.getElementById("finalMessage");
const buttons = document.querySelector(".buttons");

envelope.addEventListener("click", () => {
  envelope.style.display = "none";
  letter.classList.add("active");
});

yesBtn.addEventListener("click", () => {
  buttons.style.display = "none";
  finalMessage.style.display = "block";
});

/* Optional fun runaway NO button */
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 300 - 150;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});


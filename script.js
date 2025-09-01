// Select the "No" button
const noBtn = document.getElementById("move-random");

// Function to move button randomly
function moveButton() {
  const x = Math.floor(Math.random() * (window.innerWidth - noBtn.offsetWidth));
  const y = Math.floor(Math.random() * (window.innerHeight - noBtn.offsetHeight));

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

// Event listener for mouseover (jese hi cursor layega to bhagega 😆)
noBtn.addEventListener("mouseover", moveButton);

// Agar click ho jaye to bhi bhaga do
noBtn.addEventListener("click", (e) => {
  e.preventDefault(); // link ka default action roka
  moveButton();
});
function createGrid(size) {
    const container = document.getElementById("container");
  
    container.innerHTML = "";
  
    for (let i = 0; i < size * size; i++) {
      const square = document.createElement("div");
      square.classList.add("square");
  
      // Adjust size dynamically
      square.style.width = `calc(100% / ${size})`;
      square.style.height = `calc(100% / ${size})`;
  
      // Hover effect
      square.addEventListener("mouseover", () => {
        square.style.backgroundColor = "black";
      });
  
      container.appendChild(square);
    }
}

const button = document.getElementById("resizeBtn");

button.addEventListener("click", () => {
  let size = prompt("Enter number of squares per side (max 100):");

  size = parseInt(size);

  // Validation
  if (isNaN(size) || size <= 0 || size > 100) {
    alert("Please enter a valid number between 1 and 100.");
    return;
  }

  createGrid(size);
});

createGrid(16);
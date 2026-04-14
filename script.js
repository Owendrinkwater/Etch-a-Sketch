function createGrid(size) {
    const container = document.getElementById("container");
  
    container.innerHTML = "";
  
    for (let i = 0; i < size * size; i++) {
      const square = document.createElement("div");
      square.classList.add("square");
  
      // Adjust size dynamically
      square.style.width = `calc(100% / ${size})`;
      square.style.height = `calc(100% / ${size})`;

      //click and drag effect
      let isDrawing = false;

      document.addEventListener("mousedown", () => {
        isDrawing = true;
      });

      document.addEventListener("mouseup", () => {
        isDrawing = false
      });
  
      // Hover effect

      square.addEventListener("mousedown", () => {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);

        square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      });
      square.addEventListener("mouseover", () => {
        if (!isDrawing) return
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);

        square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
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
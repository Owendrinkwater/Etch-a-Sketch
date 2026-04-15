function createGrid(size) {
    const container = document.getElementById("container");
  
    container.innerHTML = "";

    //click and drag effect
    let isDrawing = false;
    document.addEventListener("mousedown", () => isDrawing = true);
    document.addEventListener("mouseup", () => isDrawing = false);

    //Draw mode, erase mode toggle
    let mode = "draw";
    const modeBtn = document.getElementById("modeBtn");
    modeBtn.addEventListener("click", () => {
      mode = (mode === "draw") ? "erase" : "draw";
      modeBtn.textContent = `Mode: ${mode}`;

      modeBtn.style.backgroundColor = (mode === "draw") ? "black" : "red";
      modeBtn.style.color = "white";
    });

    //clear grid
    const clearBtn = document.getElementById("clearBtn");
    clearBtn.addEventListener("click", () => {
      const squares = document.querySelectorAll(".square");
      squares.forEach(square => {
        square.style.backgroundColor = "";
      });
    });

  
  
    for (let i = 0; i < size * size; i++) {
      const square = document.createElement("div");
      square.classList.add("square");
  
      // Adjust size dynamically
      square.style.width = `calc(100% / ${size})`;
      square.style.height = `calc(100% / ${size})`;

      //helper for getting a random color
      const getRandomColor = () => {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
      };

      // Hover effect
      square.addEventListener("mousedown", () => {
        if (mode === "draw") {
          square.style.backgroundColor = getRandomColor();
        } else if (mode === "erase") {
          square.style.backgroundColor = ""
        }
      });
      square.addEventListener("mouseover", () => {
        if (!isDrawing) return;
        if (mode === "draw") {
          square.style.backgroundColor = getRandomColor();
        } else if (mode === "erase") {
          square.style.backgroundColor = ""
        }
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
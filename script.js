
let container = document.querySelector(".container");

function getRandomRGBColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;
}
function setupBoard(numCells=16) {
    // generate grid
    for (let ii = 0; ii < numCells; ii++) {
        let row = document.createElement("div");
        row.classList.add("row");
        for (let jj = 0; jj < numCells; jj++) {
            let item = document.createElement("div");
            item.classList.add("item");
            // item.style.width = '${960/numCells}px';
            // item.style.height = '${960/numCells}px';
        row.appendChild(item);
        }
        container.appendChild(row);
    }
    // setup etch behaviour when entering cells
    const gridItems = document.querySelectorAll(".item");
    gridItems.forEach((gridItem) => {
        gridItem.addEventListener("mouseenter", function (e) {
            // console.log(e);
            e.target.style.backgroundColor = getRandomRGBColor();
            Math.p
        });
    })
}

// initial setup
setupBoard();


let button = document.querySelector("button");
button.addEventListener("click", () => {
    let editedCellCount = Number(prompt("Enter number of squares! (max 100)"));
    console.log(editedCellCount);
    if (Number.isInteger(editedCellCount) && editedCellCount > 0) {
        // check and limit count to 100
        if (editedCellCount > 100) {
            editedCellCount = 100;
        }
        // remove existing grid
        container.replaceChildren();
        // setup new grid
        setupBoard(editedCellCount);
    }

})
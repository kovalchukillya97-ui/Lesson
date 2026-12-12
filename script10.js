const storageKeys = {
    name: "localStorage-practice-name",
    pageColor: "localStorage-practice-page-color",
    counter: "localStorage-practice-counter",
    shoppingList: "localStorage-practice-shopping-list",
    colorGrid: "localStorage-practice-color-grid"
};

const nameInput = document.querySelector("#user-name");
const greeting = document.querySelector("#greeting");
const savedName = localStorage.getItem(storageKeys.name);

if (savedName !== null) {
    nameInput.value = savedName;
    greeting.textContent = `Вітаємо, ${savedName}!`;
} else {
    greeting.textContent = "Введіть ім’я та збережіть його.";
}

document.querySelector("#name-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (!name) {
        greeting.textContent = "Спочатку введіть ім’я.";
        return;
    }
    localStorage.setItem(storageKeys.name, name);
    nameInput.value = name;
    greeting.textContent = `Вітаємо, ${name}!`;
});

document.querySelector("#delete-name").addEventListener("click", () => {
    localStorage.removeItem(storageKeys.name);
    nameInput.value = "";
    greeting.textContent = "Збережене ім’я видалено.";
});

const pageColorInput = document.querySelector("#page-color");
const savedPageColor = localStorage.getItem(storageKeys.pageColor);
if (savedPageColor) {
    pageColorInput.value = savedPageColor;
    document.body.style.backgroundColor = savedPageColor;
}

document.querySelector("#apply-color").addEventListener("click", () => {
    const color = pageColorInput.value;
    document.body.style.backgroundColor = color;
    localStorage.setItem(storageKeys.pageColor, color);
});

const counterDisplay = document.querySelector("#counter");
const storedCounter = Number.parseInt(localStorage.getItem(storageKeys.counter), 10);
let counterValue = Number.isFinite(storedCounter) && storedCounter >= 0 ? storedCounter : 0;
counterDisplay.value = counterValue;

function saveCounter() {
    counterDisplay.value = counterValue;
    localStorage.setItem(storageKeys.counter, String(counterValue));
}

document.querySelector("#increase-counter").addEventListener("click", () => {
    counterValue += 1;
    saveCounter();
});

document.querySelector("#decrease-counter").addEventListener("click", () => {
    counterValue = Math.max(0, counterValue - 1);
    saveCounter();
});

document.querySelector("#reset-counter").addEventListener("click", () => {
    counterValue = 0;
    saveCounter();
});

const shoppingListElement = document.querySelector("#shopping-list");
let shoppingItems = JSON.parse(localStorage.getItem(storageKeys.shoppingList)) || [];

function renderShoppingList() {
    shoppingListElement.replaceChildren();
    shoppingItems.forEach((item) => {
        const listItem = document.createElement("p");
        listItem.textContent = item;
        shoppingListElement.append(listItem);
    });
}

renderShoppingList();

document.querySelector("#shopping-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const itemInput = document.querySelector("#item-name");
    const item = itemInput.value.trim();
    if (!item) {
        itemInput.focus();
        return;
    }
    shoppingItems.push(item);
    localStorage.setItem(storageKeys.shoppingList, JSON.stringify(shoppingItems));
    itemInput.value = "";
    renderShoppingList();
});

document.querySelector("#clear-shopping-list").addEventListener("click", () => {
    shoppingItems = [];
    localStorage.removeItem(storageKeys.shoppingList);
    renderShoppingList();
});

const gridElement = document.querySelector("#color-grid");
const colorGrid = [];
for (let row = 0; row < 5; row += 1) {
    const tableRow = document.createElement("tr");
    for (let column = 0; column < 5; column += 1) {
        const cellNumber = row * 5 + column;
        const cell = document.createElement("td");
        const cellButton = document.createElement("button");
        cellButton.type = "button";
        cellButton.textContent = String(cellNumber + 1);
        cellButton.setAttribute("aria-label", `Клітинка ${cellNumber + 1}`);
        cell.dataset.cellNumber = String(cellNumber);
        cell.append(cellButton);
        tableRow.append(cell);
    }
    gridElement.append(tableRow);
}

const savedGrid = JSON.parse(localStorage.getItem(storageKeys.colorGrid)) || [];
savedGrid.forEach((entry) => {
    colorGrid[entry.cell] = entry.color;
});

function saveColorGrid() {
    const savedColors = [];
    for (let i = 0; i < colorGrid.length; i += 1) {
        if (colorGrid[i]) {
            savedColors.push({ cell: i, color: colorGrid[i] });
        }
    }
    localStorage.setItem(storageKeys.colorGrid, JSON.stringify(savedColors));
}

function renderColorGrid() {
    gridElement.querySelectorAll("td").forEach((cell) => {
        const cellNumber = Number(cell.dataset.cellNumber);
        cell.style.backgroundColor = colorGrid[cellNumber] || "";
    });
}

renderColorGrid();

let selectedPaintColor = "#e74c3c";
document.querySelector("#paint-colors").addEventListener("click", (event) => {
    const colorButton = event.target.closest("button[data-color]");
    if (colorButton) {
        selectedPaintColor = colorButton.dataset.color;
    }
});

gridElement.addEventListener("click", (event) => {
    const cell = event.target.closest("td");
    if (!cell) {
        return;
    }
    const cellNumber = Number(cell.dataset.cellNumber);
    colorGrid[cellNumber] = selectedPaintColor;
    saveColorGrid();
    renderColorGrid();
});

document.querySelector("#clear-grid").addEventListener("click", () => {
    colorGrid.length = 0;
    localStorage.removeItem(storageKeys.colorGrid);
    renderColorGrid();
});

document.querySelectorAll("[data-message]").forEach((button) => {
    button.addEventListener("click", () => {
        alert(button.dataset.message);
    });
});

const userStatus = document.querySelector("#user-status");

document.querySelector("#online-button").addEventListener("click", () => {
    userStatus.textContent = "Онлайн";
    userStatus.classList.replace("status-offline", "status-online");
});

document.querySelector("#offline-button").addEventListener("click", () => {
    userStatus.textContent = "Офлайн";
    userStatus.classList.replace("status-online", "status-offline");
});

const lightPanel = document.querySelector("#light-panel");

document.querySelector("#light-on").addEventListener("click", () => {
    lightPanel.style.backgroundColor = "yellow";
    lightPanel.setAttribute("aria-label", "Освітлення увімкнено");
});

document.querySelector("#light-off").addEventListener("click", () => {
    lightPanel.style.backgroundColor = "gray";
    lightPanel.setAttribute("aria-label", "Освітлення вимкнено");
});

const mosaicGrid = document.querySelector("#mosaic-grid");

for (let row = 0; row < 6; row += 1) {
    const tableRow = document.createElement("tr");

    for (let column = 0; column < 6; column += 1) {
        const cell = document.createElement("td");
        const cellButton = document.createElement("button");

        cellButton.type = "button";
        cellButton.className = "mosaic-cell";
        cellButton.setAttribute("aria-pressed", "false");
        cellButton.setAttribute("aria-label", `Клітинка ${row + 1}, ${column + 1}`);
        cellButton.addEventListener("click", () => {
            cellButton.classList.toggle("is-painted");
            cellButton.setAttribute("aria-pressed", String(cellButton.classList.contains("is-painted")));
        });

        cell.append(cellButton);
        tableRow.append(cell);
    }

    mosaicGrid.append(tableRow);
}

document.querySelector("#area-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const width = Number(document.querySelector("#width").value);
    const length = Number(document.querySelector("#length").value);
    const area = width * length;

    document.querySelector("#area-result").textContent = String(area);
});

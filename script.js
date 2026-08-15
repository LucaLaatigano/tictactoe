const onePlayer = document.getElementById("one-player");
const twoPlayers = document.getElementById("two-player");
const initialDiv = document.getElementById("main-div");
const board = document.getElementById("tateti-board");
const returnDiv = document.getElementById("returnBtn");
let cells = document.querySelectorAll(".cell");
let currentPlayer = "X";
let xCounter = 0;
let oCounter = 0;
function changePlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    return currentPlayer;
}
function placePosition() {
    cells.forEach(cell => {
        cell.addEventListener("click", function () {
            if (cell.textContent === "") {
                cell.textContent = currentPlayer;
                cell.style.color = currentPlayer === "X" ? "#e74c3c" : "#3498db";
                if (!checkWin()) {
                    if (checkDraw()) {
                        showDrawMessage();
                    }
                    else {
                        changePlayer();
                    }
                }
            }
        });
    });
}
function checkDraw() {
    return Array.from(cells).every(cell => cell.textContent !== "");
}
function showDrawMessage() {
    const container = document.querySelector(".middle");
    const drawMsg = document.createElement("h3");
    drawMsg.textContent = "It's a draw!";
    drawMsg.style.color = "#f1c40f";
    drawMsg.id = "draw";
    container?.appendChild(drawMsg);
    setTimeout(() => {
        container?.removeChild(drawMsg);
        resetBoard();
    }, 1250);
}
function checkWin() {
    const winConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
    for (const [a, b, c] of winConditions) {
        const valueA = cells[a].textContent;
        const valueB = cells[b].textContent;
        const valueC = cells[c].textContent;
        if (valueA !== "" && valueA === valueB && valueA === valueC) {
            const winner = document.createElement("h3");
            const container = document.querySelector(".middle");
            winner.textContent = `The winner is ${valueA}`;
            winner.id = "winner";
            winner.style.color = valueA === "X" ? "#e74c3c" : "#3498db";
            cells.forEach(cell => {
                cell.textContent = "";
            });
            container?.appendChild(winner);
            setTimeout(() => {
                container?.removeChild(winner);
            }, 1250);
            return true;
        }
    }
    return false;
}
function computer() {
    const celdasVacias = Array.from(cells).filter(cell => cell.textContent === "");
    if (celdasVacias.length === 0)
        return;
    const randomIndex = Math.floor(Math.random() * celdasVacias.length);
    const cell = celdasVacias[randomIndex];
    cell.textContent = currentPlayer;
    cell.style.color = "#3498db";
    if (!checkWin()) {
        changePlayer();
    }
}
function playWithComputer() {
    cells.forEach(cell => {
        cell.addEventListener("click", function () {
            if (cell.textContent === "") {
                cell.textContent = currentPlayer;
                cell.style.color = currentPlayer === "X" ? "#e74c3c" : "#3498db";
                if (!checkWin()) {
                    changePlayer();
                    setTimeout(computer, 300);
                }
            }
        });
    });
}
function resetBoard() {
    const parent = document.getElementById("tateti-board");
    parent.innerHTML = `
        <div class="row">
            <div class="cell border-bottom border-right" data-index="0"></div>
            <div class="cell border-bottom border-right" data-index="1"></div>
            <div class="cell border-bottom" data-index="2"></div>
        </div>
        <div class="row">
            <div class="cell border-bottom border-right" data-index="3"></div>
            <div class="cell border-bottom border-right" data-index="4"></div>
            <div class="cell border-bottom" data-index="5"></div>
        </div>
        <div class="row">
            <div class="cell border-right" data-index="6"></div>
            <div class="cell border-right" data-index="7"></div>
            <div class="cell" data-index="8"></div>
        </div>
        <div class="middle"></div>
    `;
    cells = document.querySelectorAll(".cell");
}
onePlayer.addEventListener("click", () => {
    resetBoard();
    initialDiv.style.display = "none";
    returnDiv.style.display = "flex";
    board.style.display = "flex";
    playWithComputer();
    if (!document.getElementById("backBtn")) {
        const returnBtn = document.createElement("button");
        returnBtn.textContent = "Back";
        returnBtn.id = "backBtn";
        returnBtn.style.display = "flex";
        returnBtn.style.backgroundColor = "#3498db";
        returnDiv.appendChild(returnBtn);
        returnBtn.addEventListener("click", function () {
            initialDiv.style.display = "block";
            returnDiv.style.display = "none";
            board.style.display = "none";
            cells.forEach(cell => {
                cell.textContent = "";
            });
            currentPlayer = "X";
        });
    }
});
twoPlayers.addEventListener("click", function () {
    resetBoard();
    initialDiv.style.display = "none";
    returnDiv.style.display = "flex";
    board.style.display = "flex";
    placePosition();
    if (!document.getElementById("backBtn")) {
        const returnBtn = document.createElement("button");
        returnBtn.textContent = "Back";
        returnBtn.id = "backBtn";
        returnBtn.style.display = "flex";
        returnBtn.style.backgroundColor = "#3498db";
        returnDiv.appendChild(returnBtn);
        returnBtn.addEventListener("click", function () {
            initialDiv.style.display = "block";
            returnDiv.style.display = "none";
            board.style.display = "none";
            cells.forEach(cell => {
                cell.textContent = "";
            });
            currentPlayer = "X";
        });
    }
});
export {};
//# sourceMappingURL=script.js.map
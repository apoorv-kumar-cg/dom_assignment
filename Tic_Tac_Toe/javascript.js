const buttons = document.querySelectorAll(".btn");
const print = document.querySelector("#print");
const tern = document.querySelector("#tern");
const withXBtn = document.querySelector("#WithX");
const withOBtn = document.querySelector("#WithO");
console.log(buttons);
console.log(print);
console.log(tern);
console.log(withXBtn);
console.log(withOBtn);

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

let isXTurn = true;
let gameFinished = false;

function startGame(startWithX) {
    isXTurn = startWithX;
    gameFinished = false;
    print.textContent = "";
    tern.textContent = `${isXTurn ? "X" : "O"} Turn`;
    buttons.forEach((button) => {
        button.textContent = "";
    });
}

withXBtn.addEventListener("click", () => startGame(true));
withOBtn.addEventListener("click", () => startGame(false));

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        if (gameFinished || button.textContent !== "") {
            return;
        }

        button.textContent = isXTurn ? "X" : "O";
        isXTurn = !isXTurn;
        win();

        if (!gameFinished) {
            tern.textContent = `${isXTurn ? "X" : "O"} Turn`;
        } else {
            tern.textContent = "Game Over";
        }
    });
});

function win() {
    for (const condition of winConditions) {
        const [first, second, third] = condition;
        const firstValue = buttons[first].textContent;

        if (
            firstValue !== "" &&
            firstValue === buttons[second].textContent &&
            firstValue === buttons[third].textContent
        ) {
            gameFinished = true;
            print.textContent = `${firstValue} wins`;
            return; 
        }
    }

    if (Array.from(buttons).every((button) => button.textContent !== "")) {
        gameFinished = true;
        print.textContent = "Draw";
    }
}
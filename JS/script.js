let playerOneNameInput = document.getElementById("playerOneNameInput");
let playerOneName = document.getElementById("playerOneName");
let playerOneNumber = document.getElementById("playerOneNumber");
let playerOneNameBtn = document.getElementById("playerOneBtn");
let playerOneNameError = document.getElementById("playerOneNameError");
let playerOneNumHeading = document.getElementById("playerOneNumHeading");
let playerOneNumInput = document.getElementById("playerOneNumInput");
let playerOneNumBtn = document.getElementById("playerOneNumBtn");
let playerOneNumError = document.getElementById("playerOneNumError");
let result = document.getElementById("result");
let resultText = document.getElementById("resultText");
let playerOneNumberValue = playerOneNumInput.value;


// Player One Name Part

playerOneNameBtn.addEventListener("click", () => {

    let inputValue = playerOneNameInput.value;

    if (inputValue === "") {
        playerOneNameError.removeAttribute("hidden");
    } else {
        playerOneNameError.setAttribute("hidden", true);
        playerOneName.setAttribute("hidden", true);
        playerOneNumber.removeAttribute("hidden");
        playerOneNumHeading.innerText = playerOneNameInput.value;
    }

});


// Player One Number Part

playerOneNumBtn.addEventListener("click", () => {

    let inputValue = playerOneNumInput.value;

    if (inputValue === "") {
        playerOneNumError.removeAttribute("hidden");
    } 
    else {
        playerOneNumError.setAttribute("hidden", true);
        playerOneNumberValue = playerOneNumInput.value;
        playerOneNumber.setAttribute("hidden", true);
        playerTwoName.removeAttribute("hidden");
    }

});


// Player Two Name Part

playerTwoNameBtn.addEventListener("click", () => {

    let inputValue = playerTwoNameInput.value;

    if (inputValue === "") {
        playerTwoNameError.removeAttribute("hidden");
    } else {
        playerTwoNameError.setAttribute("hidden", true);
        playerTwoName.setAttribute("hidden", true);
        playerTwoNumber.removeAttribute("hidden");
        playerTwoNumHeading.innerText = playerTwoNameInput.value;
    }

});


// Player Two Number Part

playerTwoNumBtn.addEventListener("click", () => {

    let inputValue = playerTwoNumInput.value;

    if (inputValue === "") {
        playerTwoNumError.innerText = "Please give a number";
        playerTwoNumError.removeAttribute("hidden");
    } 
     else {
        playerTwoNumError.setAttribute("hidden", true);
        playerTwoNumber.setAttribute("hidden", true);
        result.removeAttribute("hidden");

        if (playerOneNumberValue == playerTwoNumInput.value) {
            resultText.innerText = `Congratulations ${playerTwoNameInput.value}, You Win!`;
        } else {
            resultText.innerText = `Sorry ${playerTwoNameInput.value}, You Lose!`;
        }
    }

});

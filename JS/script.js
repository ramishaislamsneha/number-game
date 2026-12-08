
let playerOneNameInput = document.getElementById("playerOneNumberInput");
let playerOneNameBtn = document.getElementById("playerOneBtn");
let playerOneNameError = document.getElementById("playerOneError");

let playerOneName = document.getElementById("playerOnen");
let playerOneNumber = document.getElementById("playerOneNumber");

let playerOneNumHeading = document.getElementById("playerOneNumHeading");

// Player One Name Part

playerOneNameBtn.addEventListener("click", function () {

    let inputValue = playerOneNameInput.value.trim();

    if (inputValue === "") {
        playerOneNameError.removeAttribute("hidden");
    } else {
        playerOneNameError.setAttribute("hidden", true);

        playerOneName.setAttribute("hidden", true);
        playerOneNumber.removeAttribute("hidden");

        playerOneNumHeading.innerText = inputValue;
    }

});

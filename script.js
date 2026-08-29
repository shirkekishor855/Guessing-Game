let userInput = document.getElementById("userInput");
let gameResult = document.getElementById("gameResult")
let randomNumber = Math.ceil(Math.random() * 100)

function checkGuess() {
    let guessNumber = parseInt(userInput.value)
    if (randomNumber < guessNumber) {
        gameResult.textContent = "Too High! Try Again!!"
        gameResult.style.backgroundColor = "Blue"
        console.log(gameResult)
    } else if (randomNumber > guessNumber) {
        gameResult.textContent = "Too Low! Try Again!!"
        gameResult.style.backgroundColor = "Blue"
        console.log(gameResult)
    } else if (guessNumber === randomNumber) {
        gameResult.textContent = "Congradulations! You Got it Right!!"
        gameResult.style.backgroundColor = "Green"
    } else {
        gameResult.textContent = "Please Provide a Valid Input!!"
        gameResult.style.backgroundColor = "red"
    }
}
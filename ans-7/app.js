var secretNumber = 7;

var guess = prompt("Guess the secret number (1 to 10):");

if (guess) {
    guess = parseInt(guess);

    if (guess === secretNumber) {
        alert("Bingo! Correct answer");
    } else if (guess + 1 === secretNumber || guess - 1 === secretNumber) {
        alert("Close enough to the correct answer");
    } else {
        alert("Wrong guess! Try again.");
    }
} else {
    alert("Please enter a number!");
}

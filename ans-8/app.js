// Prompt user to enter a number
var number = prompt("Enter a number to check if it is divisible by 3:");

if (number) {
    number = parseInt(number);

    if (number % 3 === 0) {
        alert(number + " is divisible by 3");
    } else {
        alert(number + " is not divisible by 3");
    }
} else {
    alert("Please enter a number!");
}

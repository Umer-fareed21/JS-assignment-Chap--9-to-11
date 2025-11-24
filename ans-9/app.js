// Prompt user to enter a number
var number = prompt("Enter a number to check if it is even or odd:");

if (number) {
    number = parseInt(number);

    if (number % 2 === 0) {
        alert(number + " is an even number");
    } else {
        alert(number + " is an odd number");
    }
} else {
    alert("Please enter a number!");
}

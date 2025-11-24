var num1 = prompt("Enter the first number:");
var num2 = prompt("Enter the second number:");
var operation = prompt("Enter the operation (+, -, *, /, %)");

num1 = parseFloat(num1);
num2 = parseFloat(num2);

if (operation === "+") {
    alert("Result: " + (num1 + num2));
} else if (operation === "-") {
    alert("Result: " + (num1 - num2));
} else if (operation === "*") {
    alert("Result: " + (num1 * num2));
} else if (operation === "/") {
    if (num2 !== 0) {
        alert("Result: " + (num1 / num2));
    } else {
        alert("Error: Division by zero!");
    }
} else if (operation === "%") {
    if (num2 !== 0) {
        alert("Result: " + (num1 % num2));
    } else {
        alert("Error: Division by zero!");
    }
} else {
    alert("Invalid operation! Please enter +, -, *, /, or %");
}

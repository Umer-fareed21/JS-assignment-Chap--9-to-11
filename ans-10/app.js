// Prompt user to enter temperature
var temp = prompt("Enter the temperature in °C:");

if (temp) {
    temp = parseFloat(temp);

    if (temp > 40) {
        alert("It is too hot outside.");
    } else if (temp > 30) {
        alert("The Weather today is Normal.");
    } else if (temp > 20) {
        alert("Today’s Weather is cool.");
    } else if (temp > 10) {
        alert("OMG! Today’s weather is so Cool.");
    } else {
        alert("It is really cold today!");
    }
} else {
    alert("Please enter a temperature!");
}

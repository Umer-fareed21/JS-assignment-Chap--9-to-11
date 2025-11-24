let color = prompt("Enter traffic signal color (Red, Yellow, Green):");

if (color) {
    color = color.toLowerCase();

    if (color === "red") {
        alert("Must Stop");
    } else if (color === "yellow") {
        alert("Ready to move");
    } else if (color === "green") {
        alert("Move now");
    } else {
        alert("Invalid color! Please enter Red, Yellow, or Green.");
    }
} else {
    alert("Please enter a color!");
}

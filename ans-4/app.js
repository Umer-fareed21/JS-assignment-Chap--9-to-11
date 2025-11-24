let fuel = prompt("Enter remaining fuel in litres:");

if (fuel) {
    fuel = parseFloat(fuel);

    if (fuel < 0.25) {
        alert("Please refill the fuel in your car");
    } else {
        alert("Fuel level is okay");
    }
} else {
    alert("Please enter fuel amount!");
}

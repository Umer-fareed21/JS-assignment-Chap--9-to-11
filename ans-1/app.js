let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

let userCity = prompt(
    "Write any one from the following citys:\n" +
    cities.join(", ")
);

if (userCity) {
    userCity = userCity.toLowerCase();

    if (userCity === "karachi") {
        alert("Welcome to city of lights");
    } else if (cities.map(c => c.toLowerCase()).includes(userCity)) {
        alert("Welcome to " + userCity.charAt(0).toUpperCase() + userCity.slice(1));
    } else {
        alert("This is not in list");
    }
} else {
    alert("Please enter a city name!");
}
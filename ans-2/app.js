let gender = prompt("Enter your gender (male / female):");

if (gender) {
    gender = gender.toLowerCase();

    if (gender === "male") {
        alert("Good Morning Sir");
    } else if (gender === "female") {
        alert("Good Morning Ma’am");
    } else {
        alert("Please enter a valid gender (male or female)");
    }
} else {
    alert("Please enter gender!");
}

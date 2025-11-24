// Part (a)
var a = 4;
if (++a === 5) {
    alert("Part (a): given condition for variable a is true"); // ✅ alert
} else {
    alert("Part (a): alert NOT shown");
}

// Part (b)
var b = 82;
if (b++ === 83) {
    alert("Part (b): given condition for variable b is true");
} else {
    alert("Part (b): alert NOT shown (b++ returns 82 first)");
}

// Part (c)
var c = 12;

if (c++ === 13) {
    alert("Part (c-1): condition 1 is true");
} else {
    alert("Part (c-1): alert NOT shown (12 !== 13)");
}

if (c === 13) {
    alert("Part (c-2): condition 2 is true"); // ✅ alert
}

if (++c < 14) {
    alert("Part (c-3): condition 3 is true");
} else {
    alert("Part (c-3): alert NOT shown (++c = 14, 14<14 false)");
}

if (c === 14) {
    alert("Part (c-4): condition 4 is true"); // ✅ alert
}

// Part (d)
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    alert("Part (d): The cost equals"); // ✅ alert
}

// Part (e)
if (true) {
    alert("Part (e-1): True"); // ✅ alert
}
if (false) {
    alert("Part (e-2): False");
} else {
    alert("Part (e-2): alert NOT shown (false condition)");
}

// Part (f)
if ("car" < "cat") {
    alert("Part (f): car is smaller than cat"); // ✅ alert
}

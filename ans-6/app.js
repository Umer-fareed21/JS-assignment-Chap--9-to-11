const totalMarks = 300;
const marksObtained = 219;

const percentage = (marksObtained / totalMarks) * 100;
const formattedPercentage = percentage.toFixed(2);

let grade = "";
let remarks = "";

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}

const outputMessage = "--- Marks Sheet ---\n" +
    "Total marks : " + totalMarks + "\n" +
    "Marks obtained : " + marksObtained + "\n" +
    "Percentage : " + formattedPercentage + "%\n" +
    "Grade : " + grade + "\n" +
    "Remarks : " + remarks +
    "\n-------------------";

alert(outputMessage);
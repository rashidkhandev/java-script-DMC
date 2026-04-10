var name = prompt("Enter your name:");
var rollNo = prompt("Enter your roll number:");

var subjects = ["English", "Math", "Physics"];

var eng = parseInt(prompt("Enter English Marks:"));
var math = parseInt(prompt("Enter Math Marks:"));
var phy = parseFloat(prompt("Enter Physics Marks:"));

var total = eng + math + phy;
var percentage = (total / 300) * 100;
var totalStr = total.toString();
var percStr = percentage.toFixed(2).toString();

var grade = "";

if (percentage >= 80 && percentage <= 100) {
    grade = "A+";
} else if (percentage >= 70 && percentage < 80) {
    grade = "A";
} else if (percentage >= 60 && percentage < 70) {
    grade = "B";
} else if (percentage >= 50 && percentage < 60) {
    grade = "C";
} else if (percentage >= 40 && percentage < 50) {
    grade = "D";
} else if (percentage < 40 || percentage < 0) {
    grade = "Fail";
} else {
    grade = "Invalid";
}
var now = new Date();
var gmtTime = now.toUTCString();
var name = prompt("Enter your name:");
var rollNo = prompt("Enter your roll number:");
var subjects = ["English", "Math", "Physics"];
var eng = parseInt(prompt("Enter English Marks:"));
var math = parseInt(prompt("Enter Math Marks:"));
var phy = parseFloat(prompt("Enter Physics Marks:"));
var total = eng + math + phy;
var percentage = (total / 300) * 100;
var totalStr = total.toString();
var percStr = percentage.toFixed(2).toString();
var grade = "";

if (percentage >= 80 && percentage <= 100) {
    grade = "A+";
} else if (percentage >= 70 && percentage < 80) {
    grade = "A";
} else if (percentage >= 60 && percentage < 70) {
    grade = "B";
} else if (percentage >= 50 && percentage < 60) {
    grade = "C";
} else if (percentage >= 40 && percentage < 50) {
    grade = "D";
} else if (percentage < 40 || percentage < 0) {
    grade = "Fail";
} else {
    grade = "Invalid";
}
var now = new Date();
var gmtTime = now.toUTCString();
console.log("Name: " + name);
console.log("Roll No: " + rollNo);
console.log("Subjects:");
console.log(subjects[0] + ": " + eng);
console.log(subjects[1] + ": " + math);
console.log(subjects[2] + ": " + phy);
console.log("Total Marks: " + totalStr + "/300");
console.log("Percentage: " + percStr + "%");
console.log("Grade: " + grade);
console.log("Date (GMT): " + gmtTime);




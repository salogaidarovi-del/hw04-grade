// grade.js - grade for a score from 0 to 100 
const score = 87;
let grade;
if (score >= 91) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}               
const result = score >= 51 ? "passed" : "not passed";
let message;
switch (grade) {
case "A":
    message = "excellent";
    break;
    case "B":
        message = "very good!";
        break;
        case "C":
        message = "good.";
        break;
        case "D":
            message = "satisfactory.";
            break;
            case "E":
                message = "Barely passed.";
                break;
                default:
                    message = "try again.";

}
console.log("Score:", score);
console.log("Grade:", grade);
console.log("Result:", result)
console.log(message);
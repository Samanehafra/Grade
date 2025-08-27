let grade = parseInt(prompt("Enter your grade (0-100):"));

switch (true) {
  case grade >= 91 && grade <= 100:
    console.log("Grade: A - Excellent!");
    break;
  case grade >= 81 && grade <= 90:
    console.log("Grade: B - Great job!");
    break;
  case grade >= 71 && grade <= 80:
    console.log("Grade: C - You can do even better.");
    break;
  case grade >= 61 && grade <= 70:
    console.log("Grade: D - You passed");
    break;
  case grade >= 0 && grade <= 60:
    console.log("Grade: E - Don't give up!");
    break;
  default:
    console.log(
      "NaN - Invalid grade! Please enter a number between 0 and 100."
    );
}

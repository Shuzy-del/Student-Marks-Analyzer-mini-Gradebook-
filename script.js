const students = [
  { name: "Amina", marks: [78, 82, 91, 66] },
  { name: "Brian", marks: [55, 49, 61, 58] },
  { name: "Cynthia", marks: [88, 90, 84, 92] },
  { name: "David", marks: [40, 35, 52, 47] },
  { name: "Elsa", marks: [70, 73, 68, 75] }
];

const report = [];

let passCount = 0;
let failCount = 0;

let topStudent = "";
let topAverage = 0;

let lowestStudent = "";
let lowestAverage = 100;

// Loop through students
for (let i = 0; i < students.length; i++) {
  let sum = 0;

  // Loop through marks
  for (let j = 0; j < students[i].marks.length; j++) {
    sum += students[i].marks[j];
  }

  let average = sum / students[i].marks.length;

  // Determine grade
  let grade;
  if (average >= 80) {
    grade = "A";
  } else if (average >= 70) {
    grade = "B";
  } else if (average >= 60) {
    grade = "C";
  } else if (average >= 50) {
    grade = "D";
  } else {
    grade = "E";
  }

  // Determine status
  let status;
  if (average >= 60) {
    status = "PASS";
    passCount++;
  } else {
    status = "FAIL";
    failCount++;
  }

  // Track top student
  if (average > topAverage) {
    topAverage = average;
    topStudent = students[i].name;
  }

  // Track lowest student
  if (average < lowestAverage) {
    lowestAverage = average;
    lowestStudent = students[i].name;
  }

  // Push into report array
  report.push({
    name: students[i].name,
    average: average.toFixed(2),
    grade: grade,
    status: status
  });
}

// Print student report
for (let i = 0; i < report.length; i++) {
  console.log(
    report[i].name +
      ": Avg " +
      report[i].average +
      " | Grade " +
      report[i].grade +
      " | " +
      report[i].status
  );
}

// Print summary
console.log("\nClass Summary:");
console.log("Students:", students.length);
console.log("Pass:", passCount);
console.log("Fail:", failCount);
console.log("Top Student:", topStudent + " (" + topAverage.toFixed(2) + ")");
console.log("Lowest Student:", lowestStudent + " (" + lowestAverage.toFixed(2) + ")");


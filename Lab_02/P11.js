let marks = [35, 45, 60, 75, 90, 25, 80];

let passedMarks = marks.filter(function (mark) {
  return mark >= 40;
});

let firstPassed = marks.find(function (mark) {
  return mark >= 40;
});

console.log("Passed Marks:", passedMarks);
console.log("First Passed Mark:", firstPassed);

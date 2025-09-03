const student = {
  name: "mary",
  grades: [80, 90, 70, 98],
};

student.getAverage = function () {
  const sum = this.grades.reduce((acc, val) => acc + val, 0);
  return (sum / this.grades.length).toFixed(2);
};

student.addGrade = function (grade) {
  this.grades.push(grade);
};

console.log("Student name:", student.name);
console.log("Grades:", student.grades);
console.log("Average:", student.getAverage());

student.addGrade(88);
console.log("Updated grades:", student.grades);
console.log("New average:", student.getAverage());

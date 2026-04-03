let calculateGrade = (marks) => {
  if(marks >= 90) return "A";
  else if(marks >= 75) return "B";
  else return "C";
};

console.log(calculateGrade(80));
let students = [
  {name:"A", marks:70},
  {name:"B", marks:85},
  {name:"C", marks:90}
];

let res = students.filter(function(s){
  return s.marks > 80;
});

console.log(res);
let marks = [60,80,90,70];

let above75 = marks.filter(function(x){
  return x > 75;
});
console.log(above75);

let totalMarks = marks.reduce(function(a,b){
  return a + b;
},0);
console.log(totalMarks);
let marksArr = [50,60,70];

let total = marksArr.reduce(function(a,b){
  return a + b;
},0);

console.log(total);
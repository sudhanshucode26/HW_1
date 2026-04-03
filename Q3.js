function increaseMarks(arr){
  return arr.map(function(x){
    return x + 10;
  });
}

console.log(increaseMarks([50,60,70]));
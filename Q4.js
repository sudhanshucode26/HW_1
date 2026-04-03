let student2 = {
  name: "Sudhanshu",
  age: 21,
  course: "BSc IT",
  introduce: function(){
    console.log("Hi I am " + this.name + " from Borivali, Mumbai studying " + this.course);
  }
};

student2.introduce();
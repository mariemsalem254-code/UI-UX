let arr = [2,1,3,2,7,2,8,4,3,6,10,9,12];
//assignment 1:
// task 1
console.table(arr.slice().sort((a,b) => a - b)); 
console.table(arr.slice().sort((a,b) => b - a)); 

// task 2
let larg5 = arr.filter(n => n > 5);
console.log(larg5);

// task 3
console.log("Max:", Math.max(...arr));
console.log("Min:", Math.min(...arr));

// task 4
let elements = Array.from(arr, n => n * 5);
console.log(elements);

// task 5
let unique = [...new Set(arr)];
console.log("Unique values:", unique);

// task 6
let evennum = arr.filter(n => n % 2 === 0).length;
console.log(evennum);

// task 7
console.log(unique.join("*"));

//reduce
let sum = arr.reduce((a, b) => a + b);
console.log(sum);

//splice
console.log(arr.splice(2, 3));
let spl2 = arr.splice(2, 2, 40, 50, 60, 70, 80); //insert 40, 50, 60, 70, 80
console.log(spl2);
let spl3 = arr.splice(3, 0, 40, 50, 60);
console.log(spl3);

//assignment 2
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}
const shufflearr = shuffle(arr);
console.log(shufflearr);

//assignment 3
let students = 4, courses = 5;
let grades = [];

for (let i = 0; i < students; i++) {
  grades[i] = [];
  for (let j = 0; j < courses; j++) {
    grades[i][j] = +prompt(`Student ${i+1}, Course ${j+1}:`);
  }
}

grades.forEach((row, i) => {
  console.log(`Student ${i+1} Total: ${row.reduce((a, b) => a + b)}`);
});

for (let j = 0; j < courses; j++) {
  let sum = 0;
  for (let i = 0; i < students; i++) sum += grades[i][j];
  console.log(`Course ${j+1} Average: ${sum / students}`);
}

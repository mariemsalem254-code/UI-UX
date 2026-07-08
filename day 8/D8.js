let images1= document.getElementsByTagName("img");
console.log("getElementsByTagName:", imagesl);

let images2 = document.querySelectorAll("img"); 
console.log("queryselectorAll:", images2);

let tables = document.querySelectorAll("table"); 
let secondRow = tables[0].rows[1];
let secondRowt2 = tables[1].rows[1]; 
let cells= secondRow.cells; 
let cellss = secondRowt2.cells; 
console. log(cells); 
console.log(cellss);

let sports = document. getElementsByClassName ("sport"); 
console.log("getElementsByClassName:", sports);

let sports2 = document.querySelectorAll(".sport"); 
console.log("querySelectorAll:", sports2);
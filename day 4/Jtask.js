//task 1
function iseven(){
 	let number =16;

	if(number % 2 == 0){
		return true  
       	}else{
     		return false  
 	}
 }
console.log(iseven());

//task 2 
function EvenNum(a, b) {
    const start = Math.min(a, b) + 1;
    const end = Math.max(a, b);

    for (let i = start; i < end; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}
console.log(EvenNum(2, 10));
//task 3
function average(avg) { 
    let sum = 0;
     for (let i= 0; i < avg.length; i++) {
         sum += avg[i];
      } 
      return sum / avg.length;
    } 
      console.log(average([15,30,11]));


//task 4
function checkWinner(teamA, teamB) {
    const avgA = teamA[1]+teamA[2]+teamA[3];
    const avgB = teamB[1]+teamB[2]+teamB[3];

    if (avgA > avgB) {
        console.log("Team A wins!");
    } else {
        console.log("Team B wins!");
    }
}
checkWinner([10, 7, 16], [5, 12, 15])

//task 5
function RecArea() {
    const width = parseFloat(prompt("Enter width:"));
    const height = parseFloat(prompt("Enter height:"));

    const area = width * height;
    console.log("area = " + area);
}

//task 6
function sum2Num() {
    const num1 = parseFloat(prompt("Enter the first number:"));
    const num2 = parseFloat(prompt("Enter the second number:"));

    const sum = num1 + num2;
    console.log("sum ="+ sum);
    return sum;
}

//task 7
function sumNums() {
    const count = parseFloat(prompt("How many numbers do you want to sum?"));

    let total = 0;
    for (let i = 1; i <= count; i++) {
        const input = parseFloat(prompt("Enter number:"));
        total += input;
    }

    console.log("total:" + total);
    return total;
}
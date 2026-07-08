//task 1
const ball = {
  top: 50,
  left: 100,
  radius: 20,
  color: "red",

  calculateArea: function () {
    return Math.PI * this.radius ** 2;
  },

  toString: function () {
    return `Ball at (top: ${this.top}, left: ${this.left}), radius: ${this.radius}, color: ${this.color}`;
  }
};
console.log(ball.calculateArea());
console.log(ball.toString());     

console.log(ball.top);  
console.log(ball["left"]);   
console.log(ball.calculateArea()); 
console.log(ball["toString"]());  

ball.material = "rubber";
console.log(ball.material); 

delete ball.color;
console.log(ball.color);

const ball2 = {
  top2: 40,
  left2: 80,
  radius2: 15,
  color2: "green",

  
  calculateArea2: () => Math.PI * ball2.radius2 ** 2,

  toString2: function () {
    return `Ball at (top: ${this.top2}, left: ${this.left2}), radius: ${this.radius2}, color: ${this.color2}`;
  }
};

//task 2
const balls = [
  { ...ball, top: 50, left: 100, radius: 20, color: "red" },
  { ...ball, top: 30, left: 80, radius: 10, color: "blue" },
  { ...ball, top: 50, left: 60, radius: 15, color: "green" }
];

for (let b of balls) {
  console.log(`Color: ${b.color}, Area: ${b.calculateArea().toFixed(2)}`);
}

balls.sort((a, b) => a.top - b.top || a.left - b.left);

console.table(balls);

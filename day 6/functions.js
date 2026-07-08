//task 1
function firstword(input) {
  let words = input.split(" ");
  let sentence = words.map(function(word) {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });
  return sentence.join(" ");
}
//task 2
function longword(sentence) {
  let words = sentence.split(" ");
  let longest = "";
  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }
  return longest;
}
//task 3
function sortletters(str) {
  return str.split("").sort().join("");
}
//task 4
function randomnum() {
  let nums = [1,2,3,4,5,6,7,8,9,10];
  return nums.sort(() => Math.random() - 0.5).slice(0, 5);
}
//task 5
function reversing(str) {
  return str.split("").reverse().join("");
}
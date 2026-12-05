function sum(a, b) {
  return a + b;
}

function randomNumber(min = 1, max = 100) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function isEven(num) {
  return num % 2 === 0;
}

module.exports = {
  sum,
  randomNumber,
  isEven,
};

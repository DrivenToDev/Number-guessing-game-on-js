min = 1;
max = 100;
attempts = 0;
number = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(number);
guessInput = document.getElementById("guess");
result = document.getElementById("result");
document.getElementById("mybtn").onclick = function () {
  let guess = Number(guessInput.value);
  if (guess < min || guess > max || isNaN(guess)) {
    result.textContent = "PLEASE ENTER A VALID NUMBER BETWEEN 1 AND 100";
    return;
  }
  attempts++;
  if (guess < number) {
    result.textContent = "TOO LOW! TRY AGAIN";
  } else if (guess > number) {
    result.textContent = "TOO HIGH! TRY AGAIN";
  } else {
    result.textContent = `CORRECT! The number was ${number}. Attempts: ${attempts}`;
  }
};

// result = document.getElementById("result");
// guess = document.getElementById("guess");
// number = Math.floor(Math.random() * 100 + 1);
// console.log(number);
// document.getElementById("mybtn").onclick = function () {
//   if (guess != number) {
//     result.textContent = "YOUR GUESS IS WRONG";
//   } else {
//     result.textContent = "YOUR GUESS IS CORRECT";
//   }
// };

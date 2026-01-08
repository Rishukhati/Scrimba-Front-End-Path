let firstCard = 11;
let secondCard = 10;

let sum = firstCard + secondCard;
let hasBlackJack = false;
let isAlive = true;

if (sum < 21) {
  console.log("Do you want to draw a new card?");
} else if (sum === 21) {
  console.log("Wohoo! you've got Blackjack!");
  hasBlackJack = true;
} else if (sum > 21) {
  console.log("You're out of the game!");
  isAlive = false;
}

console.log(hasBlackJack);
console.log(isAlive);

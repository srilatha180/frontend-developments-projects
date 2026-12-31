const cards = document.querySelectorAll(".num");
const movesText = document.querySelector("#moves");
const pairsText = document.querySelector("#pairs");
const message = document.querySelector("#message");
const restart = document.querySelector("#restart");

const numbers = [1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8];
numbers.sort(() => Math.random() - 0.5);

let firstCard = null;
let lock = false;
let moves = 0;
let pairs = 0;

cards.forEach((card, i) => {
  card.addEventListener("click", () => {
    if (lock || card.textContent !== "?") return;

    card.textContent = numbers[i];

    if (firstCard === null) {
      firstCard = card;
      return;
    }

    moves++;
    movesText.textContent = moves;

    if (firstCard.textContent === card.textContent) {
            firstCard.classList.add("matched");
            card.classList.add("matched");
          firstCard = null;
      pairs++;
      pairsText.textContent = pairs;

      if (pairs === 8) {
        if (moves <= 15) {
          message.innerHTML = "🎉 You Won!<span class='big'>U R SMART 😎</span>";
        } else {
          message.innerHTML = "🎉 You Won!<span class='big'>IMPROVE YOUR MEMORY 🧠</span>";
        }
      }
    } else {
      lock = true;
      firstCard.classList.add("wrong");
      card.classList.add("wrong");

      setTimeout(() => {
        firstCard.classList.remove("wrong");
        card.classList.remove("wrong");
        firstCard.textContent = "?";
        card.textContent = "?";
        firstCard = null;
        lock = false;
      }, 1000);
    }
  });
});

restart.addEventListener("click", () => location.reload());
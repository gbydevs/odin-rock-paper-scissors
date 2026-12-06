console.log(" ---- Rock Paper Scissors Game Designed By Gideon -----\n\n");

const WINNING_SCORE = 5;

function getComputerChoice() {
  const randomNum = Math.random();

  if (randomNum < 1 / 3) {
    return "rock";
  } else if (randomNum < 2 / 3) {
    return "paper";
  } else {
    return "scissors";
  }
}

let humanScore = 0;
let computerScore = 0;
let gameOver = false;

const results = document.querySelector("#results");
const winner = document.querySelector(".winner");
const buttons = document.querySelectorAll("#choices button");

if (results) {
  results.style.color = "blue";
  results.style.whiteSpace = "pre-line";
}

function playRound(humanChoice, computerChoice) {
  if (gameOver) return;

  let roundMessage = "";

  if (humanChoice === computerChoice) {
    roundMessage = `It's a tie! You both chose ${humanChoice}.`;
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    roundMessage = `You win! ${humanChoice} beats ${computerChoice}.`;
  } else {
    computerScore++;
    roundMessage = `You lose! ${computerChoice} beats ${humanChoice}.`;
  }

  if (results) {
    results.textContent = `${roundMessage}\nHuman Score: ${humanScore}\nComputer Score: ${computerScore}`;
  }

  if (humanScore === WINNING_SCORE || computerScore === WINNING_SCORE) {
    gameOver = true;
    buttons.forEach((btn) => (btn.disabled = true));

    if (winner) {
      winner.textContent =
        humanScore === WINNING_SCORE
          ? `You won the match with a score of ${humanScore}!`
          : `The computer won the match with a score of ${computerScore}.`;
    }
  }
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (gameOver) return;
    const humanSelection = button.dataset.choice?.toLowerCase();
    if (!humanSelection) return;

    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  });
});

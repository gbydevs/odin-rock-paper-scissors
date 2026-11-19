console.log(" ---- Rock Paper Scissors Game Designed By Gideon -----\n\n");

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

function playRound(lowerHumanChoice, computerChoice) {
  if (lowerHumanChoice === computerChoice) {
    console.log(`It's a tie! You both chose ${lowerHumanChoice}`);
  } else if (
    (lowerHumanChoice === "rock" && computerChoice === "scissors") ||
    (lowerHumanChoice === "paper" && computerChoice === "rock") ||
    (lowerHumanChoice === "scissors" && computerChoice === "paper")
  ) {
    console.log(`You win! ${lowerHumanChoice} beats ${computerChoice}.`);
    humanScore++;
  } else {
    console.log(`You lose! ${computerChoice} beats ${lowerHumanChoice}`);
    computerScore++;
  }

  console.log(`
    Human Score: ${humanScore}\n
    Computer Score: ${computerScore}`);
}

const buttons = document.querySelectorAll("#choices button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const humanSelection = button.dataset.choice.toLowerCase();
    if (!humanSelection) return;
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
  });
});

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

function makeMove(index) {
  if (!gameOver && board[index] === "") {
    board[index] = currentPlayer;
    document.querySelectorAll(".cell")[index].textContent = currentPlayer;

    if (checkWinner()) {
      document.getElementById("status").textContent = `${currentPlayer} wins!`;
      gameOver = true;
    } else if (board.every(cell => cell !== "")) {
      document.getElementById("status").textContent = "It's a draw!";
      gameOver = true;
    } else {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      document.getElementById("status").textContent = `Player ${currentPlayer}'s turn`;
    }
  }
}

function checkWinner() {
  const winCombos = [
    [0,1,2], [3,4,5], [6,7,8],  // Rows
    [0,3,6], [1,4,7], [2,5,8],  // Columns
    [0,4,8], [2,4,6]            // Diagonals
  ];

  return winCombos.some(combo => {
    const [a, b, c] = combo;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameOver = false;
  document.querySelectorAll(".cell").forEach(cell => cell.textContent = "");
  document.getElementById("status").textContent = "Player X's turn";
}

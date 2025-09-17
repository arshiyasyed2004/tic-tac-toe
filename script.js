const cells = document.querySelectorAll('.cell');
const resetBtn = document.getElementById('resetBtn');

let currentPlayer = 'X';
let board = Array(9).fill(''); // Empty board

const winningCombinations = [
    [0,1,2], [3,4,5], [6,7,8], // Rows
    [0,3,6], [1,4,7], [2,5,8], // Columns
    [0,4,8], [2,4,6]           // Diagonals
];

// Function to handle click
function handleClick(e) {
    const index = e.target.dataset.index;

    if (board[index] !== '') return; // Cell already filled

    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;

    if (checkWinner()) {
        alert(`${currentPlayer} wins!`);
        return;
    }

    if (board.every(cell => cell !== '')) {
        alert("It's a draw!");
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

// Check for winner
function checkWinner() {
    return winningCombinations.some(combination => {
        const [a, b, c] = combination;
        return board[a] && board[a] === board[b] && board[a] === board[c];
    });
}

// Reset game
function resetGame() {
    board = Array(9).fill('');
    cells.forEach(cell => cell.textContent = '');
    currentPlayer = 'X';
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
resetBtn.addEventListener('click', resetGame);

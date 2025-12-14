// export {};
// Defines player Object 
var Player = function (name, marker) {
    return { name: name, marker: marker };
};
// Defines the Gameboard module
/**
 * Defines a method for getting the current state of the board
 * @method getBoard
 * @example
 * GameBoard.getBoard(); // returns the current state of the board as an array
 *
 * Defines a method for reseting the game board
 * @method resetBoard
 * @example
 * GameBoard.resetBoard(); // resets the game board to its initial state
 *
 * Defines a method for dropping a mark in a particular position
 * @method dropMark
 * @param {number} index - The index on the board where the mark should be placed
 * @param {string} marker - The marker to be placed on the board (e.g., "X" or "O")
 * @example
 * GameBoard.dropMark(0, "X"); // places an "X" at index 0 of the board
 *
 * @return {Object} - An object containing methods to interact with the game board
 */
var GameBoard = (function () {
    var board = ["", "", "",
        "", "", "",
        "", "", ""];
    var getBoard = function () { return board; };
    var resetBoard = function () {
        for (var i = 0; i < board.length; i++) {
            board[i] = "";
        }
    };
    var dropMark = function (index, marker) {
        if (board[index] === "") {
            board[index] = marker;
            return true;
        }
        return false;
    };
    return { getBoard: getBoard, resetBoard: resetBoard, dropMark: dropMark };
})();
// Defines the GameController module
/**
 * Defines methods to control the flow of the game
 * @method switchPlayer
 * Switches the current player to the other player
 * @example
 * GameController.switchPlayer();
 *
 * @method getCurrentPlayer
 * Returns the current player
 * @example
 * GameController.getCurrentPlayer();
 *
 * @method resetGame
 * Resets the game to its initial state
 * @example
 * GameController.resetGame();
 *
 * @method checkWin
 * Checks if the current player has won the game
 * @example
 * GameController.checkWin();
 */
var GameController = (function () {
    var player1 = Player("Player 1", "X");
    var player2 = Player("Player 2", "O");
    var currentPlayer = player1;
    var switchPlayer = function () {
        currentPlayer = currentPlayer === player1 ? player2 : player1;
    };
    var getCurrentPlayer = function () { return currentPlayer; };
    var resetGame = function () {
        GameBoard.resetBoard();
        currentPlayer = player1;
    };
    var checkWin = function (board) {
        var winConditions = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];
        for (var _i = 0, winConditions_1 = winConditions; _i < winConditions_1.length; _i++) {
            var condition = winConditions_1[_i];
            var a = condition[0], b = condition[1], c = condition[2];
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return true;
            }
        }
        return false;
    };
    var checkTie = function (board) {
        return board.every(function (cell) { return cell !== ""; });
    };
    var playRound = function (index) {
        if (GameBoard.dropMark(index, currentPlayer.marker)) {
            var currentBoard = GameBoard.getBoard();
            if (checkWin(currentBoard)) {
                console.log("".concat(getCurrentPlayer().name, " wins"));
                return "".concat(getCurrentPlayer().name, " wins");
            }
            else if (checkTie(currentBoard)) {
                console.log("The game's a tie");
                return "Tie";
            }
            else {
                switchPlayer();
                console.log("Continue");
                return "continue";
            }
        }
        else {
            console.log("Spot's already taken");
            return "invalid move";
        }
    };
    return { playRound: playRound, getCurrentPlayer: getCurrentPlayer, resetGame: resetGame };
})();
// --- Console Testing (Play the game here first) ---
console.log("Starting Console Game Test:");
GameController.playRound(0); // X plays [0]
GameController.playRound(1); // O plays [1]
GameController.playRound(4); // X plays [4]
GameController.playRound(2); // O plays [2]
GameController.playRound(8); // X plays [8] - X should win now

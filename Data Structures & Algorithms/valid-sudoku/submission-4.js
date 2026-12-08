class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const INVALID = '.';
        for (let i = 0; i < board.length; i++) {
            const setHo = new Set(); 
            const setVe = new Set();
            for (let j = 0; j < board[i].length; j++) {
                const ho = board[i][j];
                const ve = board[j][i];

                if (ho !== INVALID) {
                    if (setHo.has(ho)) return false;
                    setHo.add(ho);
                }

                if (ve !== INVALID) {
                    if (setVe.has(ve)) return false;
                    setVe.add(ve);
                }

                if ( i % 3 ===0 && j % 3 === 0) {
                    const square = new Set();
                    for (let x = 0; x < 3; x++) {
                        for (let y = 0; y < 3; y++) {
                            const cell = board[i + x][j + y];
                            if (cell !== INVALID) {
                                if (square.has(cell)) return false;
                                square.add(cell);
                            }
                        }
                    }
                }
            }
        }

        for (let i = 0; i < 9; i += 3) {
            for (let j = 0; j < 9; j += 3) {
            }
        }

        return true;
    }
}

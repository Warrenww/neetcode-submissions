class Solution {
    search(board: readonly string[][], root: [number, number], word: string, visited: Set<string>): boolean {
        const [r, c] = root;
        const key = root.join();
        if (board[r][c] !== word[0] || visited.has(key)) {
            return false
        }

        if (word.length === 1) {
            return true;
        }

        
        const remain = word.substring(1);
        visited.add(key);
        if (
            (r > 0 && this.search(board, [r - 1, c], remain, visited))
            || (r < board.length - 1 && this.search(board, [r + 1, c], remain, visited))
            || (c > 0 && this.search(board, [r, c - 1], remain, visited))
            || (c < board[0].length - 1 && this.search(board, [r, c + 1], remain, visited))
        ) {
            return true;
        }

        visited.delete(key);
        return false;
    }
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board: string[][], word: string): boolean {
        const rows = board.length;
        const cols = board[0]?.length ?? 0;

        for (let i = 0; i < rows; i ++) {
            for (let j = 0; j < cols; j ++) {
                if (this.search(board, [i, j], word, new Set())) {
                    return true;
                }
            } 
        }

        return false;
    }
}

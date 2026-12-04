class Board {
    private board: string[][];
    private queens: Set<string>;
    
    constructor(n: number) {
        this.board = Array.from<string[]>({ length: n }).map((_) => Array.from<string>({ length: n}).fill('.'));
        this.queens = new Set();
    }

    place(r: number, c: number) {
        const queens = Array.from(this.queens.values()).map((q) => q.split(',').map(Number));

        if (
            queens.some(([r2, c2]) => {
                if (r === r2) return true;
                if (c === c2) return true;
                if (Math.abs(r - r2) === Math.abs(c - c2)) return true;
                return false;
            })
        ) {
            return false;
        }

        this.board[r][c] = 'Q';
        this.queens.add(`${r},${c}`);
        return true;
    }

    remove(r: number, c:number) {
        this.board[r][c] = '.';
        this.queens.delete(`${r},${c}`);
    }

    print() {
        return this.board.map((row) => row.join(''));
    }
}

class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    solveNQueens(n: number): string[][] {
        const board = new Board(n);
        const queens: [number, number][] = [];
        const result: string[][] = [];

        const buildBoard = () => {
            const board = Array.from<string[]>({ length: n }).map((_) => Array.from<string>({ length: n}).fill('.'));
            queens.forEach(([r,c]) => { 
                board[r][c] = 'Q';
            });
            return board.map((row) => row.join(''));
        }

        const solveRow = (row: number) => {
            for (let col = 0; col < n; col ++) {
                if (
                    queens.some(([r, c]) => {
                        if (row === r) return true;
                        if (col === c) return true;
                        if (Math.abs(row - r) === Math.abs(col - c)) return true;
                        return false;
                    })
                ) {
                    continue;
                }

                queens.push([row, col]);

                if (row === n - 1) {
                    result.push(buildBoard());
                    queens.pop();

                    break;
                }

                solveRow(row + 1);
                queens.pop();
            }
        }

        solveRow(0);
        return result;
    }
}

class UnionFind {
    private _parents: number[];
    private _escape: boolean[];

    constructor(rows: number, cols: number) {
        const n = rows * cols;
        this._parents = Array.from({ length: n }).map((_, i) => i);
        this._escape = Array.from<boolean>({ length: n }).map((_, i) => {
            const r = (i / cols) | 0;
            const c = (i % cols);

            if (r === 0 || r === rows - 1) return true;
            if (c === 0 || c === cols - 1) return true;

            return false;
        });
    }

    find(idx: number): number {
        if (this._parents[idx] !== idx) {
            this._parents[idx] = this.find(this._parents[idx]);
        }

        return this._parents[idx];
    }

    union(u: number, v: number) {
        const pu = this.find(u);
        const pv = this.find(v);

        if (pu === pv) {
            return;
        }

        if (this._escape[pu]) {
            this._parents[pv] = pu;
        } else {
            this._parents[pu] = pv;
        }
    }

    get parents() {
        return this._parents;
    }

    get escape() {
        return this._escape;
    }
}

class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solve(board: string[][]): void {
        const ROW = board.length;
        const COL = board[0]?.length ?? 0;
        const uf = new UnionFind(ROW, COL);

        const index = (r: number, c: number) => r * COL + c;

        for (let i = 0; i < ROW; i++) {
            for (let j = 0; j < COL; j++) {
                const cell = board[i][j];

                if (cell === 'O') {
                    for (let [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
                        const nr = i + dr;
                        const nc = j + dc;

                        if (nr >= 0 && nr < ROW && nc >= 0 && nc < COL && board[nr][nc] === 'O') {
                            uf.union(index(i, j), index(nr, nc));
                        }
                    }
                }
            }
        }

        for (let i = 0; i < ROW; i++) {
            for (let j = 0; j < COL; j++) {
                const cell = board[i][j];

                if (cell === 'O' && uf.escape[uf.find(index(i, j))] === false) {
                    board[i][j] = 'X';      
                }
            }
        }
    }
}

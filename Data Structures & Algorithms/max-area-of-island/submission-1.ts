class UnionFind {
    private _parents: number[];
    private _size: number[];

    constructor(n: number) {
        this._parents = Array.from({ length: n }).map((_, i) => i);
        this._size = Array.from<number>({ length: n }).fill(1);
    }

    find(node: number): number {
        if (this._parents[node] !== node) {
            this._parents[node] = this.find(this._parents[node]);
        }

        return this._parents[node];
    }

    union(u: number, v: number) {
        const pu = this.find(u);
        const pv = this.find(v);

        if (pu === pv) {
            return false;
        }

        if (this._size[pu] > this._size[pv]) {
            this._parents[pv] = pu;
            this._size[pu] += this._size[pv];
        } else {
            this._parents[pu] = pv;
            this._size[pv] += this._size[pu];
        }

        return true;
    }

    get size() {
        return this._size;
    }

    get parents() {
        return this._parents;
    }
}

class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid: number[][]): number {
        const ROW = grid.length;
        const COL = grid[0]?.length ?? 0;
        const uf = new UnionFind(ROW * COL);

        const index = (r: number, c: number) => r * COL + c;
        let hasIsland = false;

        for (let i = 0 ; i < ROW; i ++) {
            for (let j = 0; j < COL; j++) {
                const cell = grid[i][j];

                if (cell === 0) {
                    continue;
                }
                hasIsland = true;

                if (i > 0 && grid[i - 1][j] === 1) {
                    uf.union(index(i, j), index(i - 1, j));
                }
                if (i < ROW - 1 && grid[i + 1][j] === 1) {
                    uf.union(index(i, j), index(i + 1, j));
                }
                if (j > 0 && grid[i][j - 1] === 1) {
                    uf.union(index(i, j), index(i, j - 1));
                }
                if (j < COL - 1 && grid[i][j + 1] === 1) {
                    uf.union(index(i, j), index(i, j + 1));
                }
            }
        }

        return hasIsland ? Math.max(...uf.size): 0;
    } 
}

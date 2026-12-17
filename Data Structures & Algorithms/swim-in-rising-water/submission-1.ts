class MinHeap<T> {
    private heap: T[];
    private getVal: (item: T) => number;

    constructor(getVal: (item: T) => number) {
        this.heap = [];
        this.getVal = getVal;
    }

    private swap (i: number, j: number) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    push(item: T) {
        this.heap.push(item);
        let i = this.heap.length - 1;
        while (i >= 0) {
            const p = ((i - 1) / 2) | 0;
            if (this.getVal(this.heap[p]) <= this.getVal(this.heap[i])) {
                break;
            }
            this.swap(i, p);
            i = p;
        }
    }

    pop(): T {
        this.swap(0, this.heap.length - 1);
        const min = this.heap.pop();

        if (!this.heap.length) {
            return min
        }

        let i = 0;
        while (i < this.size) {
            const l = i * 2 + 1;
            const r = (i + 1) * 2;
            const min = Math.min(
                this.getVal(this.heap[i]),
                l < this.size ? this.getVal(this.heap[l]) : Infinity,
                r < this.size ? this.getVal(this.heap[r]) : Infinity,
            );

            if (this.getVal(this.heap[i]) === min) {
                break;
            }
            if (l < this.size && this.getVal(this.heap[l]) === min) {
                this.swap(i, l);
                i = l;
            }
            if (r < this.size && this.getVal(this.heap[r]) === min) {
                this.swap(i, r);
                i = r;
            }
        }

        return min;
    }

    get size() {
        return this.heap.length;
    }

    print() {
        console.log(this.heap);
    }
}

class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    swimInWater(grid: number[][]): number {
        const ROW = grid.length;
        const COL = grid[0]?.length ?? 0;

        const heap = new MinHeap(([_i, _j, w]: [number, number, number]) => w);
        const visited = new Set<string>();
        const key = (i: number, j: number) => `${i},${j}`;
        const weight = grid.map((r) => r.slice());

        heap.push([0, 0, grid[0][0]]);

        while (heap.size) {
            const [i, j, w] = heap.pop();

            if (i === ROW - 1 && j === COL - 1) {
                return w;
            }
            
            if (visited.has(key(i, j))) {
                continue;
            }
            visited.add(key(i, j));

            [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dr, dc]) => {
                const nr = i + dr;
                const nc = j + dc;

                if (nr >=0 && nr < ROW && nc >= 0 && nc < COL && !visited.has(key(nr, nc))) {
                    weight[nr][nc] = Math.max(weight[nr][nc], w);
                    heap.push([nr, nc, weight[nr][nc]]);
                }
            });

        }
    }
}

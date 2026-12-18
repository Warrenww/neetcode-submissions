class MinHeap<T> {
    private heap: T[];
    private getVal: (item: T) => number;

    constructor(getVal: (item: T) => number) {
        this.heap = [];
        this.getVal = getVal;
    }

    get size() {
        return this.heap.length;
    }

    private swap(i: number, j: number) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    push(item: T) {
        this.heap.push(item);
        let i = this.size - 1;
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
        this.swap(0, this.size - 1);
        const min = this.heap.pop();

        if (this.size === 0) {
            return min
        }

        let i = 0;
        while (i < this.size) {
            const l = (i * 2) + 1;
            const r = (i + 1) * 2;
            const min = Math.min(
                this.getVal(this.heap[i]),
                l < this.size ? this.getVal(this.heap[l]) : Infinity,
                r < this.size ? this.getVal(this.heap[r]) : Infinity,
            );

            if (min === this.getVal(this.heap[i])) {
                break;
            }

            if (min === this.getVal(this.heap[l])) {
                this.swap(i, l);
                i = l;
            }
            if (min === this.getVal(this.heap[r])) {
                this.swap(i, r);
                i = r;
            }
        }

        return min;
    }
}

class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    findCheapestPrice(
        n: number,
        flights: number[][],
        src: number,
        dst: number,
        k: number,
    ) {
        const dist = Array.from<number>({ length: n }).fill(Infinity);

        dist[src] = 0;
        
        let backup: number[] = [];
        for (let i = 0; i < k + 1; i ++) {
            backup = dist.slice();
            for (let [s, e, p] of flights) {
                if (backup[s] + p < dist[e]) {
                    dist[e] = backup[s] + p;
                }
            }
            if (dist.join() === backup.join()) {
                break;
            }
        }

        return dist[dst] === Infinity ? -1 : dist[dst];
    }
}

class MinHeap<T = any> {
    private heap: T[];
    private getVal: (node: T) => number;

    constructor(getVal: (node: T) => number) {
        this.heap = [];
        this.getVal = getVal;
    }

    private swap(i: number, j: number) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    insert(node: T) {
        this.heap.push(node);
        let i = this.heap.length - 1;
        while (true) {
            let p = Math.floor((i - 1) / 2);
            if (p < 0 || this.getVal(this.heap[p]) < this.getVal(this.heap[i])) {
                break;
            }

            this.swap(i, p);
            i = p;
        }
    }

    pop(): T {
        [this.heap[0], this.heap[this.heap.length - 1]] = [this.heap[this.heap.length - 1], this.heap[0]];

        const min = this.heap.pop();
        if (!this.heap.length) {
            return min;
        }

        let i = 0;
        while (true) {
            const l = i * 2 + 1;
            const r = (i + 1) * 2;
            const min = Math.min(
                this.getVal(this.heap[i]),
                this.heap[l] ? this.getVal(this.heap[l]) : Infinity,
                this.heap[r] ? this.getVal(this.heap[r]) : Infinity,
            );

            if (this.getVal(this.heap[i]) === min) {
                break;
            } else if (this.getVal(this.heap[l]) === min) {
                this.swap(i, l);
                i = l;
            } else {
                this.swap(i, r);
                i = r;
            }
        }
        return min;
    }

    get size() {
        return this.heap.length;
    }
}

class Solution {
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number}
     */
    networkDelayTime(times: number[][], n: number, k: number): number {
        const adjMap: Map<number, [number, number][]> = new Map();
        const dist: Map<number, number> = new Map();
        
        for (let [a, b, t] of times) {
            const map = adjMap.get(a) ?? [];
            map.push([b, t]);
            adjMap.set(a, map);
        }

        for (let i = 1; i <= n; i++) {
            dist.set(i, Infinity);
        }
        dist.set(k, 0);

        // const queue: number[] = [];
        // queue.push(k);

        // while (queue.length) {            
        //     const node = queue.shift();
        //     const adj = adjMap.get(node) ?? [];
        //     const time = dist.get(node);

        //     for (let [n, t] of adj) {
        //         if (time + t < dist.get(n)) {
        //             queue.push(n);
        //             dist.set(n, time + t);
        //         }
        //     }
        // }

        // Dijkstra
        const heap = new MinHeap(([_, time]: [number, number]) => time);
        const visited = new Set<number>();

        heap.insert([k, 0]);

        while(heap.size) {
            const [node, time] = heap.pop();

            if (visited.has(node)) {
                continue;
            }
            visited.add(node);

            const adjs = adjMap.get(node) ?? [];

            for (let [n ,t] of adjs) {
                if (visited.has(n)) {
                    continue;
                }
                if (dist.get(n) > time + t) {
                    dist.set(n, time+ t);
                    heap.insert([n, time + t])
                }
            }
        }

        const result = Math.max(...dist.values());
        return result === Infinity ? -1 : result;
    }
}

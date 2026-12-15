class UnionFind {
    private _parents: Map<string, string>;

    constructor() {
        this._parents = new Map();
    }

    private index(point: [number, number]): string {
        return point.join();
    }

    private deIndex(key: string): [number, number] {
        const [x, y] = key.split(',').map(Number);

        return [x, y];
    }

    find(point: [number, number]): string {
        if (!this._parents.has(this.index(point))) {
            this._parents.set(this.index(point), this.index(point));
            return this.index(point);
        }

        if (this._parents.get(this.index(point))!== this.index(point)) {
            this._parents.set(this.index(point), this.find(this.deIndex(this._parents.get(this.index(point)))));
        }

        return this._parents.get(this.index(point));
    }

    union(u: [number, number], v: [number, number]) {
        const pu = this.find(u);
        const pv = this.find(v);

        if (pu === pv) {
            return;
        }

        this._parents.set(pv, pu);
    }
}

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
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points: number[][]): number {
        const adjMap: Map<string, [string, number][]> = new Map();

        for (let i = 0; i < points.length; i ++) {
            for (let j = 0; j < points.length; j++) {
                if (i === j) {
                    continue;
                }

                const dist = Math.abs(points[i][0] - points[j][0]) + Math.abs(points[i][1] - points[j][1]);
                if (!adjMap.has(points[i].join())) {
                   adjMap.set(points[i].join(), []);
                }
                adjMap.get(points[i].join())!.push([points[j].join(), dist]);
            }
        }

        let cost = 0;
        const heap = new MinHeap(([_, weight]: [string, number]) => weight);
        const visited = new Set<string>();
        visited.add(points[0].join());
        (adjMap.get(points[0].join()) ?? []).forEach((item) => heap.insert(item));

        while (heap.size && visited.size < points.length) {
            const [point, weight] = heap.pop();
            if (visited.has(point)) {
                continue;
            }
            visited.add(point);
            cost += weight;
            (adjMap.get(point) ?? []).forEach(([p, w]) => {
                if (!visited.has(p)) {
                    heap.insert([p, w]);
                }
            });
        }

        return cost;
    }
}

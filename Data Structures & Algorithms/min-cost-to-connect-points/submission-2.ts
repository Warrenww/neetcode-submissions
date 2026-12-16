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
        // const adjMap: Map<string, [string, number][]> = new Map();

        // for (let i = 0; i < points.length; i ++) {
        //     for (let j = 0; j < points.length; j++) {
        //         if (i === j) {
        //             continue;
        //         }

        //         const dist = Math.abs(points[i][0] - points[j][0]) + Math.abs(points[i][1] - points[j][1]);
        //         if (!adjMap.has(points[i].join())) {
        //            adjMap.set(points[i].join(), []);
        //         }
        //         adjMap.get(points[i].join())!.push([points[j].join(), dist]);
        //     }
        // }


        let cost = 0;
        const heap = new MinHeap(([_, weight]: [string, number]) => weight);
        const visited = new Set<string>();

        const key = (point: number[]) => point.join();
        const decode = (k: string) => k.split(',').map(Number);
        const dist = (a: number[], b: number[]) => ( Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]));

        const visit = (point: number[]) => {
            visited.add(key(point));
            for (let p of points) {
                if (visited.has(key(p))) {
                    continue;
                }
                heap.insert([key(p), dist(point, p)]);
            }
        }
        visit(points[0]);

        while (heap.size && visited.size < points.length) {
            const [point, weight] = heap.pop();
            if (visited.has(point)) {
                continue;
            }
            visit(decode(point));
            cost += weight;
        }

        return cost;
    }
}

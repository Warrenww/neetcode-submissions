class UnionFind {
    private parents: Map<number, number>;

    constructor() {
        this.parents = new Map();
    }

    find(n: number): number {
        if (!this.parents.has(n)) {
            this.parents.set(n, n);
            return n;
        }
        if (this.parents.get(n) !== n) {
            this.parents.set(n, this.find(this.parents.get(n)))
        }

        return this.parents.get(n);
    }

    union(u: number, v: number) {
        const pu = this.find(u);
        const pv = this.find(v);
        if (pu === pv) {
            return;
        }

        if (pu < pv) {
            this.parents.set(pv, pu);
        } else {
            this.parents.set(pu, pv);
        }
    }
}

class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges: number[][]): number[] {
        const uf = new UnionFind();

        for (let [a, b] of edges) {
            const pa = uf.find(a);
            const pb = uf.find(b);

            if (pa === pb) {
                return [a, b];
            }

            uf.union(a, b);
        }
    }
}

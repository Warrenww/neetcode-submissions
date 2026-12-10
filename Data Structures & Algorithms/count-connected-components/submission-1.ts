class UnionFind {
    private parents: number[];
    
    constructor(n: number) {
        this.parents = Array.from({ length: n }).map((_, i) => i);
    }

    find(n: number): number {
        if (this.parents[n] !== n) {
            this.parents[n] = this.find(this.parents[n]);
        }

        return this.parents[n];
    }

    union(u: number, v: number): boolean {
        const pu = this.find(u);
        const pv = this.find(v);

        if (pu === pv) {
            return false;
        }

        if (pu < pv) {
            this.parents[pv] = pu;
        } else {
            this.parents[pu] = pv;
        }

        return true;
    }
}

class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {number}
     */
    countComponents(n: number, edges: number[][]): number {
        const uf = new UnionFind(n);
        let groups = n;

        for(let [u, v] of edges) {
            if (uf.union(u, v)) {
                groups --;
            }
        }

        return groups;
    }
}

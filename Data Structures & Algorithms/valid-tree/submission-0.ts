class UnionFind {
    private _parents: number[];
    
    constructor(n: number) {
        this._parents = Array.from({ length: n }).map((_, i) => i);
    }

    find(n: number): number {
        if (this._parents[n] !== n) {
            this._parents[n] = this.find(this._parents[n]);
        }

        return this._parents[n];
    }

    union(u: number, v: number) {
        const pu = this.find(u);
        const pv = this.find(v);

        if (pu === pv) {
            return;
        }

        if (pu < pv) {
            this._parents[pv] = pu;
        } else {
            this._parents[pu] = pv;
        }
    }

    get parents() {
        return this._parents;
    }
}

class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {boolean}
     */
    validTree(n: number, edges: number[][]): boolean {
        // Check connected - Union find
        const uf = new UnionFind(n);
        const adjMap: Map<number, number[]> = new Map();

        for (let [u, v] of edges) {
            uf.union(u, v);
            if (u > v) {
                [u, v] = [v, u];
            }
            const map = adjMap.get(u) ?? [];
            map.push(v);
            adjMap.set(u, map);
        }

        // Check cycle - DFS
        const visited = new Set<number>();
        const hasCycle = (idx: number) => {
            if (visited.has(idx)) {
                return true;
            }
            
            const map = adjMap.has(idx) ? adjMap.get(idx) : [];

            visited.add(idx);
            for (let n of map) {
                if (hasCycle(n)) {
                    return true;
                }
            }

            return false;
        }
        
        for (let i = 0; i < n; i++) {
            const p = uf.find(i);
            if (p !== 0) {
                return false;
            }
        }

        return !hasCycle(0);
    }
}

class Solution {
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number}
     */
    networkDelayTime(times: number[][], n: number, k: number): number {
        const adjMap: Map<number, [number, number][]> = new Map();
        const timeMap: Map<number, number> = new Map();
        
        for (let [a, b, t] of times) {
            const map = adjMap.get(a) ?? [];
            map.push([b, t]);
            adjMap.set(a, map);
        }

        for (let i = 1; i <= n; i++) {
            timeMap.set(i, Infinity);
        }

        const queue: number[] = [];
        queue.push(k);
        timeMap.set(k, 0);

        while (queue.length) {            
            const node = queue.shift();
            const adj = adjMap.get(node) ?? [];
            const time = timeMap.get(node);

            for (let [n, t] of adj) {
                if (time + t < timeMap.get(n)) {
                    queue.push(n);
                    timeMap.set(n, time + t);
                }
            }
        }

        const result = Math.max(...timeMap.values());
        return result === Infinity ? -1 : result;
    }
}

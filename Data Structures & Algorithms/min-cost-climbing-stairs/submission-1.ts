class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost: number[]): number {
        const length = cost.length;
        const minCost = Array.from<number>({ length: length });

        for (let i = length - 1; i >= 0; i --) {
            if (i === length - 1) {
                minCost[i] = 0;
                continue;
            }
            if (i === length - 2) {
                minCost[i] = Math.min(cost[length - 1], cost[length - 2]);
                continue;
            }

            minCost[i] = Math.min(
                cost[i] + minCost[i + 1],
                cost[i + 1] + minCost[i + 2],
            );
        }

        return minCost[0];
    }
}

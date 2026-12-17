class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n: number): number {
        const counts = Array.from<number>({ length: n + 1 });

        for (let i = 1; i <= n; i++) {
            if (i === 1) {
                counts[i] = 1;
                continue;
            }
            if (i === 2) {
                counts[i] = 2;
                continue;
            }

            counts[i] = counts[i - 1] + counts[i - 2];
        }

        return counts[n];
    }
}

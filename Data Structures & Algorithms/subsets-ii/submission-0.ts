class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums: number[]): number[][] {
        const sorted = nums.sort();
        const result: number[][] = [[]];

        let prev: number;
        let lastNewIdx: number = 0;
        for (let i = 0; i < nums.length; i ++) {
            const n = sorted[i];
            const start = result.length;

            result.slice(n === prev ? lastNewIdx : 0).forEach((r) => {
                result.push([n, ...r]);
            });

            prev = n;
            lastNewIdx = start;
        }

        return result;
    }
}

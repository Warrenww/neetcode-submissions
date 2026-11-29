class Solution {
    dfs(nums: number[], target: number): number[][] {
        const result: number[][] = [];
        for (let i = 0; i < nums.length; i ++) {
            if (nums[i] > target) {
                continue;
            }

            if (nums[i] === target) {
                result.push([nums[i]]);
                continue;
            }

            const children = this.dfs(nums.slice(i), target - nums[i]);
            children.forEach((c) => {
                result.push([nums[i], ...c]);
            });
        }

        return result;
    }
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums: number[], target: number): number[][] {
        const sorted = nums.slice().sort((a, b) => b - a)
        return this.dfs(sorted, target);
    }
}

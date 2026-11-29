class Solution {
    dfs(nums: number[], target: number): number[][] {
        const result: number[][] = [];
        for (let i = 0; i < nums.length; i ++) {
            if (nums[i] > target) {
                break;
            }

            if (nums[i] === target) {
                result.push([nums[i]]);
                break;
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
        const sorted = nums.slice().sort((a, b) => a - b)
        return this.dfs(sorted, target);
    }
}

class Solution {
    dfs(nums: number[], target: number): number[][] {
        const result: number[][] = [];
        let current = Infinity;
        for (let i = 0; i < nums.length; i ++) {
            if (current === nums[i]) {
                continue;
            }

            current = nums[i];

            if (nums[i] > target) {
                continue;
            }

            if (nums[i] === target) {
                result.push([nums[i]]);
                continue;
            }

            const children = this.dfs(nums.slice(i + 1), target - current);
            children.forEach((c) => {
                result.push([nums[i], ...c]);
            });
        }

        return result;
    }
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates: number[], target: number): number[][] {
        const sorted = candidates.slice().sort((a, b) => b - a);

        return this.dfs(sorted, target);
    }
}

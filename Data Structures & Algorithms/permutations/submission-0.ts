class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums: number[]): number[][] {
        if (nums.length === 0) {
            return [];
        }

        if (nums.length === 1) {
            return [[nums[0]]];
        }
        
        const result: number[][] = [];

        nums.forEach((n, i) => {
            const remain = nums.slice();
            remain.splice(i, 1);
            this.permute(remain).forEach((p) => result.push([n, ...p]));
        });

        return result;
    }
}

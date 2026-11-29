class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums: number[]): number[][] {
        if (nums.length === 0) {
            return [[]];
        }

        const first = nums[0];
        const remain = nums.slice(1);
        const children = this.subsets(remain);

        return children.concat(children.map((c) => [first].concat(c)));
    }
}

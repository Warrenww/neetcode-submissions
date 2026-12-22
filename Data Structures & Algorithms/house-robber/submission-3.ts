class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {
        if (nums.length < 2) {
            return Math.max(...nums);
        }
        const total = Array.from<number>({ length: nums.length }).fill(0);
        total[0] = nums[0];
        total[1] = Math.max(
            total[0],
            nums[1],
        );

        for (let i = 2; i < nums.length; i++) {
            total[i] = Math.max(
                total[i - 1],
                nums[i] + total[i - 2],
            );
        }


        return total.at(-1);
    }
}

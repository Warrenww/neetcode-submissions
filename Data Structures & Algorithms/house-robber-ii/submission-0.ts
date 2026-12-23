class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {
        if (nums.length < 2) {
            return Math.max(...nums);
        }
        
        const withFirst = Array.from<number>({ length: nums.length }).fill(0);
        const withoutFirst = Array.from<number>({ length: nums.length }).fill(0);

        withFirst[0] = nums[0];
        withFirst[1] = Math.max(
            nums[0],
            nums[1],
        );
        withoutFirst[0] = 0;
        withoutFirst[1] = nums[1];

        for (let i = 2; i < nums.length; i++) {
            withFirst[i] = Math.max(
                withFirst[i - 1],
                nums[i] + withFirst[i - 2],
            );
            withoutFirst[i] = Math.max(
                withoutFirst[i - 1],
                nums[i] + withoutFirst[i - 2],
            );
        }

        return Math.max(
            withFirst.at(-2),
            withoutFirst.at(-1),
        );
    }
}

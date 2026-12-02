class Solution {
    /**
     * @param {string} s
     * @return {string[][]}
     */
    partition(s: string): string[][] {
        const dp: number[][] = Array.from<number[]>({ length: s.length }).map(() => Array.from<number>({ length: s.length }).fill(0));

        for (let i = s.length - 1; i >= 0; i--) {
            for (let j = s.length - 1; j >= 0; j--) {
                if (j <= i) {
                    dp[i][j] = 1;
                }

                if (dp[i + 1]?.[j - 1] && s[i] === s[j]) {
                    dp[i][j] = 1;
                }
            }
        }

        const result: string[][] = [];
        const helper = (i: number, parent: string[]) => {
            for (let j = i; j < s.length; j++) {
            if (dp[i][j]) {
                if (j === s.length - 1) {
                    result.push([...parent, s.substring(i, j + 1)]);
                } else {
                    helper(j + 1, [...parent, s.substring(i, j + 1)]);
                }
            }
            }
        }

        helper(0, []);

        return result;
    }
}

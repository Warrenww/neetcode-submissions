class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s: string): string {
        const len = s.length;
        let result = "";
        
        for (let i = 0; i < len; i ++) {
            // odd palindrome
            for (let k = 0; k < len / 2; k ++) {
                if (s[i + k] !== s[i - k] ) {
                    break;
                }

                if (result.length < (2 *k + 1)) {
                    result = s.slice(i - k, i + k + 1);
                }
            }
            // even palindrome
            for (let k = 0; k < len / 2; k ++) {
                if (s[i + 1 + k] !== s[i - k] ) {
                    break;
                }

                if (result.length < (2 * (k + 1))) {
                    result = s.slice(i - k, i + 1 + k + 1);
                }
            }
        }

        return result;        
        
        const dp = Array.from<number[]>({ length: len }).map(_ => Array.from<number>({ length: len }).fill(0));

        let start = 0;
        let end = 0;
        for (let k = 0; k < len; k ++) {
            for (let i = 0; i < len - k; i++) {
                const j = i + k;
                if (
                    s[i] === s[j] &&
                    (k <= 1 || dp[i + 1][j - 1])
                ) {
                    dp[i][j] = 1;

                    start = i;
                    end = j + 1;
                }
            }
        }

        return s.slice(start, end);
    }
}

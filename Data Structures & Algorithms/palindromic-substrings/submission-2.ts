class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    countSubstrings(s: string): number {
        const len = s.length;
        let result = 0;
        
        for (let i = 0; i < len; i ++) {
            // odd palindrome
            for (let k = 0; k < len / 2; k ++) {
                if (s[i + k] !== s[i - k] ) {
                    break;
                }
                
                result ++;
            }
            // even palindrome
            for (let k = 0; k < len / 2; k ++) {
                if (s[i + 1 + k] !== s[i - k] ) {
                    break;
                }
                
                result ++;
            }
        }

        return result;  
    }
}

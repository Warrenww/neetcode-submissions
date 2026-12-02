const map = ["abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"].map((s) => s.split(''));

class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits: string): string[] {
        if (!digits) {
            return [];
        }

        const letters = map[parseInt(digits[0]) - 2];

        if (digits.length === 1) {
            return letters;
        }

        const children = this.letterCombinations(digits.substring(1));
        const result: string[] = [];

        letters.forEach((l) => {
            children.forEach((c) => {
                result.push(`${l}${c}`);
            });
        });
        
        return result;
    }
}

class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n: number): string[] {
        if (n === 1) {
            return ["()"];
        }

        const result: Set<string> = new Set();
        const map: Map<number, string[]> = new Map();
        for (let i = 1; i < n ; i++) {
            map.set(i, this.generateParenthesis(i));
        }
        for (let i = 1; i < n ; i++) {
            const left = map.get(i);
            const right = map.get(n - i);

            left.forEach((l) => {
                right.forEach((r) => {
                    result.add(`${l}${r}`);
                });
            });

            if (i === n - 1) {
                left.forEach((l) => {
                    result.add(`(${l})`)
                });
            }
        }

        return Array.from(result);
    }
}

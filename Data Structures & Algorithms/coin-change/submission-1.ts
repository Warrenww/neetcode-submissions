class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins: number[], amount: number): number {
        const sorted = coins.sort();
        const counts = Array.from<number>({ length: amount + 1 }).fill(Infinity);

        for (let coin of coins) {
            counts[coin] = 1;
        }
        counts[0] = 0;

        for (let i = 0; i <= amount; i++) {
            if (counts[i] !== Infinity) {
                continue;
            }

            for (let coin of sorted) {
                if (coin > i) {
                    break;
                }
                if (counts[i - coin] + 1 < counts[i]) {
                    counts[i] = counts[i - coin] + 1;
                }
            }
        }

        return counts[amount] === Infinity ? -1 : counts[amount];
    }
}

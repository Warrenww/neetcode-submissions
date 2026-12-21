class Solution {
    /**
     * @param {string[]} words
     * @return {string}
     */
    foreignDictionary(words: string[]): string {
        const adjMap = new Map<string, Set<string>>();

        for (let word of words) {
            for(let c of word) {
                if (!adjMap.has(c)) {
                    adjMap.set(c, new Set());
                }
            }
        }

        for (let i = 0; i < words.length - 1; i++) {
            const word = words[i];
            const next = words[i + 1];

            if (next.length < word.length && word.startsWith(next)){
                return "";
            }
            for (let j = 0; j < Math.min(word.length, next.length); j ++) {
                const c1 = word[j];
                const c2 = next[j];

                if (c1 !== c2) {
                    adjMap.get(c1)!.add(c2);
                    break;
                }
            }
        }

        // 0: not visited; 1: visiting; 2: visited
        const status = new Map<string, number>();
        const stack: string[] = [];

        const dfs = (n: string): boolean => {
            if (status.get(n) === 2) {
                return false;
            }
            if (status.get(n) === 1) {
                return true;
            }

            status.set(n, 1);
            for (let adj of adjMap.get(n)) {
                if(dfs(adj)) {
                    return true;
                }
            }
            status.set(n, 2);
            stack.push(n);

            return false;
        }

        for (const node of adjMap.keys()) {
            if (status.get(node) === 2) {
                continue;
            }
            if (dfs(node)) {
                return "";
            }
        }

        return stack.reverse().join("");
    }
}

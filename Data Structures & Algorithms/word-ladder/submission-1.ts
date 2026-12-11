class Solution {
    /**
     * @param {string} beginWord
     * @param {string} endWord
     * @param {string[]} wordList
     * @return {number}
     */
    ladderLength(
        beginWord: string,
        endWord: string,
        wordList: string[],
    ): number {
        const set = new Set(wordList);

        if (!set.has(endWord)) {
            return 0;
        }

        const queue: [string, number][] = [];
        queue.push([beginWord, 0]);
        while (queue.length) {
            const [node, depth] = queue.shift();
            for (let i = 0; i < node.length; i++) {
                for (let j = 0; j < 26; j++) {
                    const char = String.fromCharCode('a'.charCodeAt(0) + j);
                    const newString = node.substring(0, i) + char + node.substring(i + 1);
                    if (set.has(newString)) {
                        console.log('\t', newString)
                        if (newString === endWord) {
                            return depth + 2;
                        }
                        queue.push([newString, depth + 1]);
                        set.delete(newString);
                    }
                }
            }
        }

        return 0;
    }
}

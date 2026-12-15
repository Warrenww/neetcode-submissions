class Solution {
    /**
     * @param {string[][]} tickets
     * @return {string[]}
     */
    findItinerary(tickets: string[][]): string[] {
        const adjMap = new Map<string, string[]>();

        for (let [s, e] of tickets) {
            if (!adjMap.has(s)) {
                adjMap.set(s, []);
            }

            adjMap.get(s)!.push(e);
        }

        Array.from(adjMap.values()).forEach((v) => v.sort().reverse());

        const result: string[] = [];

        const dfs = (node: string) => {
            const adjs = adjMap.get(node) ?? [];

            while (adjs.length) {
                dfs(adjs.pop());
            }

            result.push(node);
        }

        dfs("JFK");
        return result.reverse();
    }
}

class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses: number, prerequisites: number[][]): number[] {
        const courses = Array.from({ length: numCourses }).map<number[]>(_ => []);
        for (let [a, b] of prerequisites) {
            courses[a].push(b);
        }
        const result: Set<number> = new Set();

        const visited: Set<number> = new Set();
        const dfs = (idx: number): boolean => {
            if (visited.has(idx)) {
                return true;
            }
            if (courses[idx].length === 0) {
                result.add(idx);
                return false;
            }

            visited.add(idx);
            for (let j of courses[idx]) {
                if (dfs(j)) {
                    return true;
                }
            }
            visited.delete(idx);
            courses[idx].length = 0;
            result.add(idx);

            return false;
        }

        for (let i = 0; i < numCourses; i++) {
            if (courses[i].length === 0) {
                result.add(i);
                continue;
            }

            if (dfs(i)) {
                return [];
            }
        }

        return Array.from(result.values());
    }
}

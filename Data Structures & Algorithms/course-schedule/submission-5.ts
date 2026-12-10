class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses: number, prerequisites: number[][]): boolean {
        const courses = Array.from({ length: numCourses }).map<number[]>(_ => []);
        const checked = Array.from({ length: numCourses }).fill(false);

        prerequisites.forEach(([a, b]) => {
            courses[a].push(b);
        });

        const hasCycle = (idx: number, visited: Set<number>) => {
            if (checked[idx]) return false;
            if (visited.has(idx)) return true;

            visited.add(idx);
            for (let j of courses[idx]) {
                if (hasCycle(j, visited)) {
                    return true;
                }
            }
            visited.delete(idx);
            checked[idx] = true;

            return false;
        }

        for (let i = 0; i < courses.length; i++) {
            if (!courses[i].length || checked[i]) {
                continue;
            }

            if (hasCycle(i, new Set())) {
                return false;
            }
        }

        return true;
    }
}

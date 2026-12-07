class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid: number[][]): number {
        let time = 0;
        const queue: [number, number][] = [];
        const fresh = new Set<string>();
        const ROW = grid.length;
        const COL = grid[0]?.length ?? 0;

        grid.forEach((row, i) => row.forEach((c, j) => {
            if (c === 2) {
                queue.push([i, j]);
            }

            if (c === 1) {
                fresh.add(`${i},${j}`);
            }
        }));

        while (queue.length) {
            const size = queue.length;
            for (let i = 0; i < size; i++) {
                const [r, c] = queue.shift();
                [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dr, dc]) => {
                    const nr = r + dr;
                    const nc = c + dc;
                    if (nr >= 0 && nr < ROW && nc >= 0 &&nc < COL && grid[nr][nc] === 1) {
                        grid[nr][nc] = 2;
                        queue.push([nr, nc]);
                        fresh.delete(`${nr},${nc}`);
                    }
                });
            }

            if (queue.length) {
                time ++;
            }
        }

        return fresh.size ? -1 : time;
    }
}

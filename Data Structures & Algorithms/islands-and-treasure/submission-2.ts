class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid: number[][]): void {
        const ROW = grid.length;
        const COL = grid[0]?.length ?? 0;
        const queue: [number, number, number][] = [];

        for (let i = 0; i < ROW; i ++) {
            for (let j = 0; j < COL; j ++) {
                if (grid[i][j] === 0) {
                    queue.push([i, j, 0]);
                    while (queue.length) {
                        const [r, c, p] = queue.shift();

                        [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dr, dc]) => {
                            const nr = r + dr;
                            const nc = c + dc;
                            const dist = p + 1;

                            if (nr >= 0 && nr < ROW && nc >= 0 && nc < COL && grid[nr][nc] > 0 && grid[nr][nc] > dist) {
                                grid[nr][nc] = dist;
                                queue.push([nr, nc, dist]);
                            }
                        });
                    }
                }
            }
        }
    }
}

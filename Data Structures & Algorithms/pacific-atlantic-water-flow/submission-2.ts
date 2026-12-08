class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights: number[][]): number[][] {
        const ROW = heights.length;
        const COL = heights[0]?.length ?? 0;
        const result: number[][] = [];
        // 1st bit: visit
        // 2nd bit: Pacific
        // 3rd bit: Atlantic
        const visited = Array.from({ length: ROW }).map((_) => Array.from<number>({ length: COL }).fill(0b000));

        const checkCell = (r: number, c: number): number => {
            if (visited[r][c]) {
                return visited[r][c];
            }

            const h = heights[r][c];

            // Mark visited
            visited[r][c] |= 0b001;

            if (r === 0 || c === 0) {
                visited[r][c] |= 0b010;
            }
            if (r === ROW - 1 || c === COL - 1) {
                visited[r][c] |= 0b100;
            }

            if (visited[r][c] === 0b111) {
                return 0b111;
            }

            for (let [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
                const nr = r + dr;
                const nc = c + dc;

                if (nr >=0 && nr < ROW && nc >= 0 && nc < COL && heights[nr][nc] <= h) {
                    visited[r][c] |= checkCell(nr, nc);
                }
                if (visited[r][c] === 0b111) {
                    return 0b111;
                }
            }

            return visited[r][c];
        }

        for (let i = 0; i < ROW; i++) {
            for (let j = 0; j < COL; j ++) {
                const v = checkCell(i, j);
                if (v === 0b111) {
                    result.push([i, j]);
                }
            }
        }

        return result;
    }
}

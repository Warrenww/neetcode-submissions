class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid: string[][]): number {
        let island: number = 0;
        const rows = grid.length;
        const cols = grid[0]?.length ?? 0;

        const findAdjacent = (row: number, col: number) => {
            if (row > 0 && grid[row - 1][col] === '1') {
                grid[row - 1][col] = '2';
                findAdjacent(row - 1, col);
            }
            if (row < rows - 1 && grid[row + 1][col] === '1') {
                grid[row + 1][col] = '2';
                findAdjacent(row + 1, col);
            }
            if (col > 0 && grid[row][col - 1] === '1') {
                grid[row][col - 1] = '2';
                findAdjacent(row, col - 1);
            }
            if (col < cols - 1 && grid[row][col + 1] === '1') {
                grid[row][col + 1] = '2';
                findAdjacent(row, col + 1);
            }
        }
        
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                const cell = grid[i][j];
                if (cell !== '1') {
                    continue;
                }

                island ++;
                findAdjacent(i, j);
            }
        }

        return island;
    }
}

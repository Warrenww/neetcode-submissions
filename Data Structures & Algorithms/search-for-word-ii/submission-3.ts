class TreeNode {
    #value: string;
    private children: TreeNode[];
    public isLeaf: boolean;
    public index: number;

    constructor(value: string, isLeaf: boolean = false, index: number = -1) {
        this.#value = value;
        this.isLeaf = isLeaf;
        this.children = [];
        this.index = index;
    }

    insert(node: TreeNode) {
        this.children.push(node);
    }

    get value() {
        return this.#value;
    }

    hasChildren(val: string): boolean {
        return this.children.some((c) => c.value === val);
    }

    getChild(val: string): TreeNode | null {
        for(let i = 0; i < this.children.length; i ++) {
            if (this.children[i].value === val) {
                return this.children[i];
            }
        }

        return null;
    }
}

class Solution {
    /**
     * @param {character[][]} board
     * @param {string[]} words
     * @return {string[]}
     */
    findWords(board: string[][], words: string[]): string[] {
        const root = new TreeNode("");

        const insert = (word: string, index: number): void => {
            let ptr = root;

            for (let i = 0; i < word.length; i++) {
                const char = word[i];
                const child = ptr.getChild(char);
                if (child) {
                    ptr = child;
                } else {
                    const node = new TreeNode(char);
                    ptr.insert(node);
                    ptr = node;
                }
            }

            ptr.isLeaf = true;
            ptr.index = index;
        }
        words.forEach((w, i) => insert(w, i));

        const ROW = board.length;
        const COL = board[0]?.length ?? 0;
        const result: number[] = [];

        for (let i = 0; i < ROW; i++) {
            for (let j = 0; j < COL; j++) {
                const char = board[i][j];
                if (!root.hasChildren(char)) {
                    continue;
                }

                const queue: [number, number, TreeNode, Set<string>][] = [];
                queue.push([i, j, root.getChild(char), new Set([`${i},${j}`])]);

                while (queue.length) {
                    const [r, c, ptr, visited] = queue.shift();

                    if (ptr.isLeaf) {
                        result.push(ptr.index);
                    }

                    [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dr, dc]) => {
                        const nr = r + dr;
                        const nc = c + dc;

                        if (nr >=0 && nr < ROW && nc >= 0 && nc < COL && !visited.has(`${nr},${nc}`) && ptr.hasChildren(board[nr][nc])) {
                            const nv = new Set(visited.values());
                            nv.add(`${nr},${nc}`);
                            queue.push([nr, nc, ptr.getChild(board[nr][nc]), nv]);
                        }
                    })

                }

            }
        }

        return Array.from (new Set(result)).map((idx) => words[idx]);
    }
}

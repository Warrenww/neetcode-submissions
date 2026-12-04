class TreeNode {
    #value: string;
    private children: TreeNode[];
    public isLeaf: boolean;

    constructor(value: string, isLeaf: boolean = false) {
        this.#value = value;
        this.isLeaf = isLeaf;
        this.children = [];
    }

    insert(node: TreeNode) {
        this.children.push(node);
    }

    get value() {
        return this.#value;
    }

    getChildren(val: string): TreeNode[] {
        if (val === ".") {
            return this.children;
        }
        return this.children.filter((c) => c.value === val);
    }
}

class WordDictionary {
    private root: TreeNode;

    constructor() {
        this.root = new TreeNode("");
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word: string): void {
        let ptr = this.root;

        for (let i = 0; i < word.length; i++) {
            const char = word[i];
            const child = ptr.getChildren(char)[0];
            if (child) {
                ptr = child;
            } else {
                const node = new TreeNode(char);
                ptr.insert(node);
                ptr = node;
            }
        }

        ptr.isLeaf = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word: string, node: TreeNode = this.root): boolean {
        const char = word[0];
        const children = node.getChildren(char);

        if (!children.length) {
            return false;
        }

        if (word.length === 1) {
            return children.some((c) => c.isLeaf);
        }

        return children.some((c) => this.search(word.substring(1), c));
    }
}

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

    getChild(val: string): TreeNode | null {
        for(let i = 0; i < this.children.length; i ++) {
            if (this.children[i].value === val) {
                return this.children[i];
            }
        }

        return null;
    }
}

class PrefixTree {
    private root: TreeNode;
    private dictionary: Set<string>

    constructor() {
        this.root = new TreeNode("");
        this.dictionary = new Set();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word: string): void {
        let ptr = this.root;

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
        this.dictionary.add(word);
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word: string): boolean {
        return this.dictionary.has(word);
        let ptr = this.root;
        for (let i = 0; i < word.length; i++) {
            const char = word[i];
            const child = ptr.getChild(char);

            if (!child) {
                 return false;
            }

            ptr = child;
        }

        if (ptr.isLeaf) {
            return true;
        }

        return false;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix: string): boolean {
        let ptr = this.root;
        for (let i = 0; i < prefix.length; i++) {
            const char = prefix[i];
            const child = ptr.getChild(char);

            if (!child) {
                 return false;
            }

            ptr = child;
        }

        return true;
    }
}

/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node: Node | null): Node {
        const map: Map<Node, Node> = new Map();
        const queue: Node[] = [];

        if (!node) {
            return node;
        }

        queue.push(node);

        const link = (n1: Node, n2: Node) => {
            n1.neighbors.push(n2);
            n1.neighbors = Array.from(new Set(n1.neighbors));
            n2.neighbors.push(n1);
            n2.neighbors = Array.from(new Set(n2.neighbors));
        }

        while (queue.length) {
            const oldNode = queue.shift();
            let newNode: Node;
            if (map.has(oldNode)) {
                newNode = map.get(oldNode);
            } else {
                newNode = new Node(oldNode.val);
                map.set(oldNode, newNode);
            }

            const neighbors = oldNode.neighbors;
            neighbors.forEach((nb) => {
                const child = map.has(nb) ? map.get(nb) : new Node(nb.val);
                if (!map.has(nb)) {
                    queue.push(nb);
                }
                link(newNode, child);
                map.set(nb, child);
            });
        }

        return map.get(node);
    }
}

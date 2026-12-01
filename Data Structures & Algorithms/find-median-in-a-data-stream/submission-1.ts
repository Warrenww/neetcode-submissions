class MinHeap {
    private heap: number[];
    
    constructor() {
        this.heap = [];
    }

    private swap(i: number, j: number) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]]
    }

    insert(n: number): void {
        this.heap.push(n);
        let i = this.heap.length - 1;

        while (i > 0) {
            const p = Math.floor((i - 1) / 2);
            if (this.heap[p] < this.heap[i]) {
                break;
            }
            this.swap(i, p);
            i = p;
        }
    }

    get min() {
        return this.heap[0];
    }

    get size() {
        return this.heap.length;
    }

    extractMin(numToInsert?: number): number {
        if (!this.heap.length) {
            return undefined;
        }

        let min: number;
        if (numToInsert !== undefined) {
            min = this.heap[0];
            this.heap[0] = numToInsert;
        } else {
            this.swap(0, this.heap.length - 1);
            min = this.heap.pop();
        }

        let i = 0;
        while (i < this.heap.length) {
            const l = i * 2 + 1;
            const r = (i + 1) * 2;
            const min = Math.min(this.heap[i], this.heap[l] ?? Infinity, this.heap[r] ?? Infinity);

            if (this.heap[i] === min) {
                break;
            }

            if (this.heap[l] === min) {
                this.swap(i, l);
                i = l;
                continue;
            }

            if (this.heap[r] === min) {
                this.swap(i, r);
                i = r;
                continue;
            }            
        }

        return min;
    }
}

class MaxHeap {
    private heap: MinHeap;

    constructor() {
        this.heap = new MinHeap();
    }

    insert(n: number) {
        this.heap.insert(n * (-1));
    }

    get max() {
        return (-1) * this.heap.min;
    }

    get size() {
        return this.heap.size;
    }

    extractMax(numToInsert?: number) {
        return (-1) * this.heap.extractMin(numToInsert ? (-1) * numToInsert : undefined);
    }
}

class MedianFinder {
    private minHeap: MinHeap;
    private maxHeap: MaxHeap;
    private size: number;

    constructor() {
        this.minHeap = new MinHeap();
        this.maxHeap = new MaxHeap();
        this.size = 0;
    }

    /**
     *
     * @param {number} num
     * @return {void}
     */
    addNum(num: number): void {
        this.size ++;
        const maxHeapSizeLimit = Math.ceil(this.size / 2);
        const minHeapSizeLimit = this.size - maxHeapSizeLimit;

        if (num < this.maxHeap.max) {
            if (this.maxHeap.size === maxHeapSizeLimit) {
                this.minHeap.insert(this.maxHeap.extractMax(num));
            } else {
                this.maxHeap.insert(num);
            }
        } else if (num > this.minHeap.min) {
            if (this.minHeap.size === minHeapSizeLimit) {
                this.maxHeap.insert(this.minHeap.extractMin(num));
            } else {
                this.minHeap.insert(num);
            }
        } else {
            if (this.maxHeap.size < maxHeapSizeLimit) {
                this.maxHeap.insert(num);
            } else {
                this.minHeap.insert(num);
            }
        }
    }

    /**
     * @return {number}
     */
    findMedian(): number {
        return this.size % 2
            ? this.maxHeap.max
            : (this.maxHeap.max + this.minHeap.min) / 2;
    }
}

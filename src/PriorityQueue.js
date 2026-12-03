
export class Priorityqueue {
    #first = 0;
    #count = 0;
    #data;
    #arraySize;

    /**
     * A bounded stable min-priority queue backed by a circular array.
     * @param {number} maxNumItems - Maximum number of items that the priorityqueue can hold.
     */
    constructor(maxNumItems) {
        if (!Number.isInteger(maxNumItems) || maxNumItems <= 0) {
            throw new RangeError("Priorityqueue capacity must be a positive integer");
        }
        this.#data = new Array(maxNumItems);
        this.#arraySize = maxNumItems;
    }

    
    /**
     * Adds an item so that the lowest priority is dequeued first.
     * Items with equal priorities are dequeued in insertion order.
     * @template Item
     * @param {Item} item - The item to be enqueued.
     * @param {number} [priority=0] - Lower values have higher priority.
     */
    enqueue(item, priority = 0) {
        if (this.#count === this.#arraySize) {
            throw new Error("Priorityqueue is full");
        }
        if (typeof priority !== "number" || !Number.isFinite(priority)) {
            throw new TypeError("Priority must be a finite number");
        }

        const entry = { item, priority };
        let offset = this.#count;
        while (offset > 0) {
            const previousIndex = (this.#first + offset - 1) % this.#arraySize;
            const previous = this.#data[previousIndex];
            if (previous.priority <= priority) {
                break;
            }
            this.#data[(this.#first + offset) % this.#arraySize] = previous;
            offset -= 1;
        }
        this.#data[(this.#first + offset) % this.#arraySize] = entry;
        this.#count += 1;
    }

    dequeue() {
        if (this.isEmpty()) {
            throw new Error("Priorityqueue is empty");
        }
        const item = this.#data[this.#first].item;
        this.#data[this.#first] = undefined;
        this.#first += 1;
        this.#first %= this.#arraySize;
        this.#count -= 1;
        return item;
    }

    peek() {
        const entry = this.#data[this.#first];
        return entry === undefined ? undefined : entry.item;
    }

    isEmpty() {
        return this.#count === 0;
    }
}
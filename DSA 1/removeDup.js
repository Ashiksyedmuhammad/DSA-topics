removeDuplicates() {
    if (this.isEmpty()) {
        console.log("It is Empty...");
        return;
    }

    let curr = this.head;
    let prev = null;
    const seenValues = new Set();

    while (curr) {
        if (seenValues.has(curr.value)) {
            prev.next = curr.next; // Remove duplicate
            this.size--; // Decrease size
        } else {
            seenValues.add(curr.value);
            prev = curr; // Move `prev` forward only if no duplicate
        }
        curr = curr.next;
    }
}
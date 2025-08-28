function sortedListToBST(head) {
    // Convert linked list to array
    const values = [];
    while (head !== null) {
        values.push(head.val);
        head = head.next;
    }

    // Recursive helper to build BST from sorted array
    function buildBST(left, right) {
        if (left > right) return null;

        const mid = Math.floor((left + right) / 2);
        const node = new TreeNode(values[mid]);

        node.left = buildBST(left, mid - 1);
        node.right = buildBST(mid + 1, right);

        return node;
    }

    return buildBST(0, values.length - 1);
}

// Definition for a binary tree node.
function TreeNode(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
}

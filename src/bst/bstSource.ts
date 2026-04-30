export const BST_SOURCE = `// Binary Search Tree - Insert and Postorder Traversal
// DSA implementation for visualization

class TreeNode {
  constructor(value) {
    this.value = value;      // Line 4
    this.left = null;        // Line 5
    this.right = null;       // Line 6
  }
}

class BST {
  constructor() {
    this.root = null;        // Line 11
  }

  // Insert a value into the BST
  insert(value) {
    if (this.root === null) {    // Line 16
      this.root = new TreeNode(value);  // Line 17
      return;                   // Line 18
    }
    this.insertNode(this.root, value);  // Line 20
  }

  // Helper function to recursively insert a node
  insertNode(node, value) {
    if (value < node.value) {   // Line 25
      if (node.left === null) { // Line 26
        node.left = new TreeNode(value);  // Line 27
      } else {
        this.insertNode(node.left, value);  // Line 29
      }
    } else if (value > node.value) {  // Line 31
      if (node.right === null) {      // Line 32
        node.right = new TreeNode(value);  // Line 33
      } else {
        this.insertNode(node.right, value);  // Line 35
      }
    }
  }

  // Postorder traversal: Left -> Right -> Root
  postorder() {
    const result = [];        // Line 42
    this.postorderHelper(this.root, result);  // Line 43
    return result;            // Line 44
  }

  // Helper function for postorder traversal
  postorderHelper(node, result) {
    if (node === null) {      // Line 49
      return;                 // Line 50
    }
    this.postorderHelper(node.left, result);   // Line 52
    this.postorderHelper(node.right, result);   // Line 53
    result.push(node.value);  // Line 54
  }
}

// Example usage
const bst = new BST();
bst.insert(10);   // Line 60
bst.insert(5);    // Line 61
bst.insert(15);   // Line 62
bst.insert(3);    // Line 63
bst.insert(7);    // Line 64

const postorderResult = bst.postorder();  // Line 67
console.log("Postorder:", postorderResult);  // Line 68
`;

// Comprehensive line map for each animation step
export const BST_LINE_MAP: Record<string, number> = {
  // Insert operations
  insert_start: 14,              // insert(value) function start
  insert_check_root: 16,         // if (this.root === null)
  insert_create_root: 17,        // this.root = new TreeNode(value)
  insert_call_helper: 20,        // this.insertNode(this.root, value)
  insert_node_compare: 25,       // if (value < node.value)
  insert_check_left: 26,         // if (node.left === null)
  insert_create_left: 27,        // node.left = new TreeNode(value)
  insert_recurse_left: 29,       // this.insertNode(node.left, value)
  insert_check_right: 32,        // if (node.right === null)
  insert_create_right: 33,       // node.right = new TreeNode(value)
  insert_recurse_right: 35,      // this.insertNode(node.right, value)
  
  // Postorder traversal
  postorder_start: 40,           // postorder() function start
  postorder_init: 42,            // const result = []
  postorder_call_helper: 43,     // this.postorderHelper(this.root, result)
  postorder_helper_start: 48,    // postorderHelper(node, result) function start
  postorder_check_null: 49,      // if (node === null)
  postorder_recurse_left: 52,    // this.postorderHelper(node.left, result)
  postorder_recurse_right: 53,   // this.postorderHelper(node.right, result)
  postorder_visit: 54,           // result.push(node.value)
  
  // Example usage
  example_insert_10: 60,
  example_insert_5: 61,
  example_insert_15: 62,
  example_insert_3: 63,
  example_insert_7: 64,
  example_postorder: 67,
};

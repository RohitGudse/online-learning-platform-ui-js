
function diff(oldNode, newNode) {
  if (!oldNode) return newNode;
  if (!newNode) return null;

  if (typeof oldNode === "string" || typeof newNode === "string") {
    return oldNode !== newNode ? newNode : null;
  }

  if (oldNode.type !== newNode.type) {
    return newNode;
  }

  const patch = { type: oldNode.type, children: [] };

  const max = Math.max(oldNode.children.length, newNode.children.length);

  for (let i = 0; i < max; i++) {
    patch.children[i] = diff(
      oldNode.children[i],
      newNode.children[i]
    );
  }

  return patch;
}

// TEST STRUCTURE
const oldTree = {
  type: "div",
  children: ["Hello"]
};

const newTree = {
  type: "div",
  children: ["Hello World"]
};

console.log(diff(oldTree, newTree));


// validatePipeline.js
// Counts the nodes and edges and checks that the pipeline has no loops (is a DAG).
// Kahn's algorithm: keep removing nodes that have nothing left feeding into them.
// If some nodes can never be removed, they are part of (or fed by) a loop.

export const validatePipeline = (nodes, edges) => {
  const incoming = new Map(nodes.map((node) => [node.id, 0]));
  const targets = new Map(nodes.map((node) => [node.id, []]));

  edges.forEach(({ source, target }) => {
    if (!targets.has(source) || !incoming.has(target)) return;
    targets.get(source).push(target);
    incoming.set(target, incoming.get(target) + 1);
  });

  const ready = nodes.map((node) => node.id).filter((id) => incoming.get(id) === 0);
  let removed = 0;

  while (ready.length > 0) {
    const id = ready.pop();
    removed += 1;
    targets.get(id).forEach((target) => {
      incoming.set(target, incoming.get(target) - 1);
      if (incoming.get(target) === 0) ready.push(target);
    });
  }

  return {
    num_nodes: nodes.length,
    num_edges: edges.length,
    is_dag: removed === nodes.length,
  };
};

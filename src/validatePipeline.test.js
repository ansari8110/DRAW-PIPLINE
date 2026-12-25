import { validatePipeline } from './validatePipeline';

const nodes = (...ids) => ids.map((id) => ({ id }));
const edge = (source, target) => ({ source, target });

test('an empty canvas is valid', () => {
  expect(validatePipeline([], [])).toEqual({ num_nodes: 0, num_edges: 0, is_dag: true });
});

test('a straight pipeline is a DAG', () => {
  const result = validatePipeline(nodes('input', 'llm', 'output'), [edge('input', 'llm'), edge('llm', 'output')]);
  expect(result).toEqual({ num_nodes: 3, num_edges: 2, is_dag: true });
});

test('branches that join again are a DAG', () => {
  const edges = [edge('a', 'b'), edge('a', 'c'), edge('b', 'd'), edge('c', 'd')];
  expect(validatePipeline(nodes('a', 'b', 'c', 'd'), edges).is_dag).toBe(true);
});

test('two edges between the same nodes are still a DAG', () => {
  expect(validatePipeline(nodes('a', 'b'), [edge('a', 'b'), edge('a', 'b')]).is_dag).toBe(true);
});

test('a loop is found, even next to a valid part', () => {
  const edges = [edge('a', 'b'), edge('b', 'c'), edge('c', 'b')];
  expect(validatePipeline(nodes('a', 'b', 'c', 'd'), edges).is_dag).toBe(false);
});

test('a node connected to itself is a loop', () => {
  expect(validatePipeline(nodes('a'), [edge('a', 'a')]).is_dag).toBe(false);
});

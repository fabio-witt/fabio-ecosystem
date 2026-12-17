/**
 * Decision trees in the app: after a mistake on a rule pair that learners mix up
 * (ser/estar, por/para, indefinido/imperfecto, Wechselpräpositionen), the learner
 * can walk through the same questions as on the public grammar page.
 * Pure logic, no React, so it can be tested in Node.
 */
import data from './decision-trees.json';

export type TreeOption = { label: string; go: string };
export type TreeQuestion = { q: string; options: TreeOption[] };
export type TreeAnswer = { answer: string; why: string; ex: string };
export type TreeNode = TreeQuestion | TreeAnswer;
export type DecisionTree = { key: string; lesson: string; start: string; nodes: Record<string, TreeNode> };

const trees: DecisionTree[] = Object.entries(data as Record<string, Omit<DecisionTree, 'key'>>)
  .map(([key, tree]) => ({ key, ...tree }));

/** The tree for a lesson, if that lesson has one. */
export function treeForLesson(lessonId: string | undefined): DecisionTree | undefined {
  if (!lessonId) return undefined;
  return trees.find((tree) => tree.lesson === lessonId);
}

export function isAnswer(node: TreeNode | undefined): node is TreeAnswer {
  return !!node && 'answer' in node;
}

/**
 * Where the learner is: the path of node ids walked so far (starting at `start`).
 * Going to an unknown node or from an answer keeps the path as it is.
 */
export function step(tree: DecisionTree, path: string[], go: string): string[] {
  const current = tree.nodes[path[path.length - 1] ?? tree.start];
  if (!current || isAnswer(current)) return path;
  if (!current.options.some((option) => option.go === go) || !tree.nodes[go]) return path;
  return [...path, go];
}

/** One step back; never before the first question. */
export function back(path: string[]): string[] {
  return path.length > 1 ? path.slice(0, -1) : path;
}

/** The answers chosen so far, for the trail above the current question. */
export function trail(tree: DecisionTree, path: string[]): string[] {
  const labels: string[] = [];
  for (let i = 1; i < path.length; i += 1) {
    const from = tree.nodes[path[i - 1]];
    if (from && !isAnswer(from)) {
      const option = from.options.find((o) => o.go === path[i]);
      if (option) labels.push(option.label);
    }
  }
  return labels;
}

export const allTrees = trees;

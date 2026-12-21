// Decision trees: the app (after a mistake) and the public grammar pages share one data file.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./load.cjs');

const { allTrees, treeForLesson, step, back, trail, isAnswer } = load('features/learn/decision-tree.ts');
const { findLesson } = load('features/learn/catalog.ts');

test('every tree is complete: options lead to existing nodes, every path ends in an answer', () => {
  for (const tree of allTrees) {
    assert.ok(tree.nodes[tree.start], `${tree.key}: start`);
    const seen = new Set();
    const walk = (id, depth) => {
      assert.ok(depth < 10, `${tree.key}: too deep`);
      const node = tree.nodes[id];
      assert.ok(node, `${tree.key}: missing ${id}`);
      seen.add(id);
      if (isAnswer(node)) { assert.ok(node.answer && node.why && node.ex, `${tree.key}/${id}`); return; }
      assert.ok(node.q && node.options.length >= 2, `${tree.key}/${id}`);
      for (const option of node.options) walk(option.go, depth + 1);
    };
    walk(tree.start, 0);
    assert.equal(seen.size, Object.keys(tree.nodes).length, `${tree.key}: unreachable nodes`);
  }
});

test('trees belong to lessons and are found by lesson id', () => {
  assert.equal(treeForLesson('es1')?.key, 'spanish/ser-or-estar');
  assert.equal(treeForLesson('de15')?.key, 'german/two-way-prepositions');
  assert.equal(treeForLesson('nope'), undefined);
  assert.equal(treeForLesson(undefined), undefined);
  const lessons = new Set(allTrees.map((tree) => tree.lesson));
  assert.equal(lessons.size, allTrees.length);
  for (const id of lessons) assert.ok(findLesson(id), `lesson ${id} exists`);
});

test('walking a tree: step, trail, back', () => {
  const tree = treeForLesson('es22');
  let path = [tree.start];
  path = step(tree, path, 'not-an-option');
  assert.deepEqual(path, ['direction']);
  path = step(tree, path, 'goal');
  path = step(tree, path, 'para_purpose');
  assert.ok(isAnswer(tree.nodes[path.at(-1)]));
  assert.deepEqual(step(tree, path, 'goal'), path);
  assert.equal(trail(tree, path).length, 2);
  assert.deepEqual(back(back(back(path))), ['direction']);
});

test('a rule turns solid when its last open mistake is held (and only then)', () => {
  const { turnsSolid } = load('features/learn/grammar-dna.ts');
  const now = 1_000_000;
  const cards = [
    { key: 'a', entryId: 'r', stage: 1, dueAt: now - 1 },
    { key: 'b', entryId: 'r', stage: 2, dueAt: now + 1e9 },
  ];
  const held = { stage: 2, dueAt: now + 1e9 };
  assert.equal(turnsSolid(100, cards, 'a', held, now), true);
  assert.equal(turnsSolid(80, cards, 'a', held, now), false, 'needs three stars');
  assert.equal(turnsSolid(100, cards, 'a', { stage: 1, dueAt: now + 1e9 }, now), false, 'not held yet');
  assert.equal(turnsSolid(100, cards.map(c => ({ ...c, stage: 2, dueAt: now + 1e9 })), 'a', held, now), false, 'already solid');
});

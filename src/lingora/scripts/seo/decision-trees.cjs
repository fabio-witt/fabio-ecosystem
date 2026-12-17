// Interactive decision trees for the rule pairs learners confuse most.
// The data lives in src/features/learn/decision-trees.json, so the public grammar
// pages and the app (after a mistake in the lesson) show the same steps.
// Key = "<language page folder>/<rule page name>" as written by build-grammar-pages.cjs;
// `lesson` = the app lesson id the tree belongs to.
// A node either asks (q + options that go to another node) or answers (answer + why + ex).
module.exports = require('../../src/features/learn/decision-trees.json');

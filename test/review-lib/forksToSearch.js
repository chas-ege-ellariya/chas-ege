'use strict';
// Тест: forksToSearch (dev/review-lib.js) — форки, где dev/review-batch.js и dev/silentpr.js
// ищут ветку PR и silentpr к нему.

const { forksToSearch, KNOWN_FORKS } = require('../../dev/review-lib.js');

module.exports = function (QUnit) {
	QUnit.module('review-lib: forksToSearch (dev/review-lib.js)');

	QUnit.test('Известные форки и добавленные — в нижнем регистре, без повторов и пустых', function (assert) {
		const forks = forksToSearch(['New-Fork', 'chas-ege-vega'], ['SugarHedgehog', undefined, '', 'new-fork']);
		assert.deepEqual(forks, KNOWN_FORKS.map((f) => f.toLowerCase()).concat(['new-fork']));
	});

	QUnit.test('Без добавленных — известные форки', function (assert) {
		assert.deepEqual(forksToSearch(), KNOWN_FORKS.map((f) => f.toLowerCase()));
		assert.deepEqual(forksToSearch([], [undefined]), KNOWN_FORKS.map((f) => f.toLowerCase()));
	});
};

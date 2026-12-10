'use strict';
// Тест: forksWithBranch (dev/review-lib.js) — в каких форках, кроме своего, есть ветка silentpr к этому PR.

const { forksWithBranch } = require('../../dev/review-lib.js');

module.exports = function (QUnit) {
	QUnit.module('review-lib: forksWithBranch (dev/review-lib.js)');

	const name = 'silentpr/sugarhedgehog/newTask_27193';
	const branches = new Map([
		['chas-ege-ellariya', new Map([[name, 'a'.repeat(40)]])],
		['kira-dry-everywhere', new Map([[name, 'b'.repeat(40)], ['devel', 'c'.repeat(40)]])],
		['sugarhedgehog', new Map([['newTask_27193', 'd'.repeat(40)]])],
		['chas-ege-vega', new Map()],
	]);

	QUnit.test('Чужие форки с этой веткой; свой — нет, регистр ника не важен', function (assert) {
		assert.deepEqual(forksWithBranch(branches, name, 'Chas-Ege-Ellariya'), ['kira-dry-everywhere']);
	});

	QUnit.test('Ник своего форка неизвестен — все форки с веткой', function (assert) {
		assert.deepEqual(forksWithBranch(branches, name, null), ['chas-ege-ellariya', 'kira-dry-everywhere']);
	});

	QUnit.test('Такой ветки нет ни в одном форке — пусто', function (assert) {
		assert.deepEqual(forksWithBranch(branches, 'silentpr/sugarhedgehog/other', 'chas-ege-ellariya'), []);
	});
};

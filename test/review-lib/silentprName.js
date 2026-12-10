'use strict';
// Тест: silentprName (dev/review-lib.js) — имя ветки silentpr по автору и ветке PR (md/silentpr.md).

const { silentprName } = require('../../dev/review-lib.js');

module.exports = function (QUnit) {
	QUnit.module('review-lib: silentprName (dev/review-lib.js)');

	QUnit.test('Имя silentpr: автор в нижнем регистре, ветка как есть (и с «/»)', function (assert) {
		assert.strictEqual(silentprName('SugarHedgehog', 'newTask_27068'), 'silentpr/sugarhedgehog/newTask_27068');
		assert.strictEqual(silentprName('chas-ege-ellariya', 'claude/genpifag-cache'), 'silentpr/chas-ege-ellariya/claude/genpifag-cache');
	});
};

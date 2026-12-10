'use strict';
// Тест: silentprRef (dev/review-lib.js) — локальная ссылка, куда скачивается чужой silentpr:
// одна и та же у dev/review-batch.js и dev/silentpr.js.

const { silentprRef } = require('../../dev/review-lib.js');

module.exports = function (QUnit) {
	QUnit.module('review-lib: silentprRef (dev/review-lib.js)');

	QUnit.test('Форк и автор — в нижнем регистре, ветка как есть (и с «/»)', function (assert) {
		assert.strictEqual(silentprRef('Kira-Dry-Everywhere', 'SugarHedgehog', 'newTask_27193'),
			'refs/remotes/review-silentpr/kira-dry-everywhere/sugarhedgehog/newTask_27193');
		assert.strictEqual(silentprRef('chas-ege-vega', 'chas-ege-ellariya', 'claude/Genpifag'),
			'refs/remotes/review-silentpr/chas-ege-vega/chas-ege-ellariya/claude/Genpifag');
	});
};

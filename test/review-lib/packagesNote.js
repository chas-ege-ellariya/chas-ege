'use strict';
// Тест: packagesNote (dev/review-lib.js) — пометка о пакетах PR в колонке «тесты» review-batch.js.

const { packagesNote } = require('../../dev/review-lib.js');

module.exports = function (QUnit) {
	QUnit.module('review-lib: packagesNote (dev/review-lib.js)');

	QUnit.test('Пакеты доустановлены — какие', function (assert) {
		assert.strictEqual(packagesNote({ packages: { missing: ['numeralize-ru@1.0.1'], error: null } }),
			'пакеты PR доустановлены отдельно: `numeralize-ru@1.0.1`');
	});

	QUnit.test('Не доустановились — ❌, падения могут быть ложными, причина', function (assert) {
		const note = packagesNote({ packages: { missing: ['a@1', 'b@2'], error: 'npm install a@1 b@2 не удался, лог: x.log' } });
		assert.ok(note.startsWith('❌ пакеты PR не доустановились: `a@1`, `b@2`'), note);
		assert.ok(note.includes('ложными') && note.includes('x.log'), note);
	});

	QUnit.test('Пакетов не добавлял, сборка из старого кеша или сборки нет — пусто', function (assert) {
		assert.strictEqual(packagesNote({ packages: { missing: [], error: null } }), '');
		assert.strictEqual(packagesNote({ tests: {} }), '');
		assert.strictEqual(packagesNote(undefined), '');
	});
};

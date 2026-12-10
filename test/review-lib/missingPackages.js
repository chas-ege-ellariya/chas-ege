'use strict';
// Тест: missingPackages (dev/review-lib.js) — пакеты из package.json, которых нет в общем
// node_modules (так у #4045: numeralize-ru, а node_modules — от devel).
// Бандл не нужен: review-lib.js — обычный модуль Node.

const fs = require('fs');
const os = require('os');
const path = require('path');
const { missingPackages } = require('../../dev/review-lib.js');

module.exports = function (QUnit) {
	QUnit.module('review-lib: missingPackages (dev/review-lib.js)', function (hooks) {
		let nm;
		const pkg = (dir) => {
			fs.mkdirSync(path.join(nm, dir), { recursive: true });
			fs.writeFileSync(path.join(nm, dir, 'package.json'), '{}');
		};
		hooks.before(function () {
			nm = fs.mkdtempSync(path.join(os.tmpdir(), 'review-lib-missing-'));
			pkg('qunit');
			pkg('@flatten-js/core');
			// Каталог без package.json — недоустановленный пакет: считается отсутствующим
			fs.mkdirSync(path.join(nm, 'broken'));
		});
		hooks.after(function () {
			fs.rmSync(nm, { recursive: true, force: true });
		});

		QUnit.test('Нет в node_modules — «имя@версия» по алфавиту, из dependencies и devDependencies', function (assert) {
			assert.deepEqual(missingPackages({
				dependencies: { 'numeralize-ru': '1.0.1', qunit: '^2.26.0', '@flatten-js/core': '^1.3.0' },
				devDependencies: { broken: '1.0.0', '@types/node': '^20' },
			}, nm), ['@types/node@^20', 'broken@1.0.0', 'numeralize-ru@1.0.1']);
		});

		QUnit.test('Всё есть, нет зависимостей или нет package.json — пусто', function (assert) {
			assert.deepEqual(missingPackages({ dependencies: { qunit: '^2.26.0' } }, nm), []);
			assert.deepEqual(missingPackages({ name: 'chas-ege' }, nm), []);
			assert.deepEqual(missingPackages(null, nm), []);
		});
	});
};

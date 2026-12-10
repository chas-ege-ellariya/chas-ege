'use strict';
// Тест: linkModules (dev/review-lib.js) — node_modules из ссылок на общий и на доустановленные
// пакеты; ни общий, ни доустановленный каталог не меняются.

const fs = require('fs');
const os = require('os');
const path = require('path');
const { linkModules } = require('../../dev/review-lib.js');

module.exports = function (QUnit) {
	QUnit.module('review-lib: linkModules (dev/review-lib.js)', function (hooks) {
		let tmp;
		let shared;
		let extra;
		let out;
		const make = (dir) => fs.mkdirSync(dir, { recursive: true });
		hooks.before(function () {
			tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'review-lib-link-'));
			shared = path.join(tmp, 'shared');
			extra = path.join(tmp, 'extra');
			out = path.join(tmp, 'out');
			['qunit', 'jsdom', '.bin', '@flatten-js/core', '@types/node'].forEach((d) => make(path.join(shared, d)));
			['numeralize-ru', 'qunit', '.bin', '@types/node', '@types/extra'].forEach((d) => make(path.join(extra, d)));
			fs.writeFileSync(path.join(extra, '.package-lock.json'), '{}');
			linkModules(shared, extra, out);
		});
		hooks.after(function () {
			fs.rmSync(tmp, { recursive: true, force: true });
		});
		const target = (rel) => fs.readlinkSync(path.join(out, rel));

		QUnit.test('Пакеты общего — ссылками на общий, доустановленные — на свои, свой берёт верх', function (assert) {
			assert.strictEqual(target('jsdom'), path.join(shared, 'jsdom'));
			assert.strictEqual(target('numeralize-ru'), path.join(extra, 'numeralize-ru'));
			assert.strictEqual(target('qunit'), path.join(extra, 'qunit'), 'пакет есть в обоих — доустановленный');
			assert.strictEqual(target('.bin'), path.join(shared, '.bin'), '.bin — общий: grunt и прочее оттуда');
			assert.notOk(fs.existsSync(path.join(out, '.package-lock.json')), 'служебный файл npm не переносится');
		});

		QUnit.test('Область (@scope) в обоих — сливается по пакетам; только в общем — ссылкой целиком', function (assert) {
			assert.ok(fs.lstatSync(path.join(out, '@types')).isDirectory() && !fs.lstatSync(path.join(out, '@types')).isSymbolicLink(),
				'@types — свой каталог');
			assert.strictEqual(target('@types/node'), path.join(extra, '@types', 'node'));
			assert.strictEqual(target('@types/extra'), path.join(extra, '@types', 'extra'));
			assert.strictEqual(target('@flatten-js'), path.join(shared, '@flatten-js'));
		});

		QUnit.test('Общий и доустановленный каталоги не изменились', function (assert) {
			assert.deepEqual(fs.readdirSync(shared).sort(), ['.bin', '@flatten-js', '@types', 'jsdom', 'qunit']);
			assert.deepEqual(fs.readdirSync(path.join(shared, '@types')), ['node']);
			assert.deepEqual(fs.readdirSync(extra).sort(), ['.bin', '.package-lock.json', '@types', 'numeralize-ru', 'qunit']);
		});
	});
};

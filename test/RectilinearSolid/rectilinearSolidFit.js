'use strict';
// Тест: rectilinearSolidFit из lib/rectilinearSolid.js.
// Раннер уже загрузил бандл (build/lib/chas-lib.js): функция глобальная, поэтому тест
// проверяет и то, что она экспортирована из модуля.

module.exports = function registerRectilinearSolidFitTests(QUnit) {
    QUnit.module('RectilinearSolid: rectilinearSolidFit (lib/rectilinearSolid.js)');

    var k = 0.6 * Math.cos(Math.PI / 4);
    // Параллелепипед 4 × 3 × 2: проекция занимает 4 + 3k по горизонтали и 2 + 3k по вертикали
    var box = new RectilinearSolid([[0, 0, 0, 4, 3, 2]]);

    function close(assert, actual, expected, message) {
        assert.ok(Math.abs(actual - expected) < 1e-9, message + ': ожидалось ' + expected + ', получено ' + actual);
    }

    QUnit.test('Масштаб ограничен maxScale (по умолчанию 40), рисунок — по центру', function (assert) {
        var fit = rectilinearSolidFit(box, {width: 300, height: 300});
        assert.equal(fit.scale, 40, '240 / (4 + 3k) > 40, поэтому масштаб 40');
        close(assert, fit.center.x, 150, 'центр рисунка — в центре холста по x');
        close(assert, fit.center.y, 150, 'центр рисунка — в центре холста по y');
        var p = fit.toCanvas([0, 0, 0]);
        close(assert, p.x, 150 - 40 * (4 + 3 * k) / 2, 'передняя левая нижняя вершина: x');
        close(assert, p.y, 150 + 40 * (2 + 3 * k) / 2, 'передняя левая нижняя вершина: y');
        var q = fit.toCanvas([4, 3, 2]);
        close(assert, q.x - p.x, 40 * (4 + 3 * k), 'задняя правая верхняя правее на 40·(4 + 3k)');
        close(assert, p.y - q.y, 40 * (2 + 3 * k), 'и выше на 40·(2 + 3k)');
        assert.deepEqual(fit.toViewer, rectilinearSolidProjection().toViewer, 'toViewer — как у проекции');
    });

    QUnit.test('Масштаб — по стороне, которая упирается первой, с учётом padding', function (assert) {
        var wide = rectilinearSolidFit(box, {width: 300, height: 300, maxScale: 1000});
        close(assert, wide.scale, 240 / (4 + 3 * k), 'отступ 30 с каждой стороны, упирается ширина');
        var low = rectilinearSolidFit(box, {width: 1000, height: 100, padding: 10, maxScale: 1000});
        close(assert, low.scale, 80 / (2 + 3 * k), 'низкий холст: упирается высота, отступ 10');
        var zero = rectilinearSolidFit(box, {width: 300, height: 300, padding: 0, maxScale: 1000});
        close(assert, zero.scale, 300 / (4 + 3 * k), 'padding: 0 — без отступа, а не отступ по умолчанию');
    });

    QUnit.test('depthScale и depthAngle — как в rectilinearSolidProjection', function (assert) {
        var o = {width: 300, height: 300, depthScale: 0.5, depthAngle: Math.PI / 6};
        var fit = rectilinearSolidFit(box, o);
        var pr = rectilinearSolidProjection(o);
        var a = fit.toCanvas([0, 0, 0]);
        var b = fit.toCanvas([0, 1, 0]);
        close(assert, (b.x - a.x) / fit.scale, pr.kx, 'ребро глубины 1 сдвигается по горизонтали на kx');
        close(assert, (a.y - b.y) / fit.scale, pr.kz, 'и вверх на kz');
    });
};

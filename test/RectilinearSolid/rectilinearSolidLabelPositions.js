'use strict';
// Тест: rectilinearSolidLabelPositions из lib/rectilinearSolid.js.
// Раннер уже загрузил бандл (build/lib/chas-lib.js): функция глобальная, поэтому тест
// проверяет и то, что она экспортирована из модуля.

module.exports = function registerRectilinearSolidLabelPositionsTests(QUnit) {
    QUnit.module('RectilinearSolid: rectilinearSolidLabelPositions (lib/rectilinearSolid.js)');

    // Параллелепипед 4 × 3 × 2 на холсте 300 × 300: масштаб 40
    var box = new RectilinearSolid([[0, 0, 0, 4, 3, 2]]);
    var size = {width: 300, height: 300};
    var fit = rectilinearSolidFit(box, size);
    // Переднее нижнее ребро и левое переднее вертикальное
    var bottom = {from: [0, 0, 0], to: [4, 0, 0]};
    var left = {from: [0, 0, 0], to: [0, 0, 2]};

    function middle(edge) {
        var a = fit.toCanvas(edge.from);
        var b = fit.toCanvas(edge.to);
        return {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2};
    }
    function positions(labels, o) {
        return rectilinearSolidLabelPositions(box, Object.assign({labels: labels}, size, o));
    }
    function close(assert, actual, expected, message) {
        assert.ok(Math.abs(actual.x - expected.x) < 1e-9 && Math.abs(actual.y - expected.y) < 1e-9,
            message + ': ожидалось (' + expected.x + ', ' + expected.y + '), получено (' + actual.x + ', ' + actual.y + ')');
    }

    QUnit.test('Подпись с одним местом — в 14 пикселях от середины ребра', function (assert) {
        var m = middle(bottom);
        var result = positions([
            {from: bottom.from, to: bottom.to, text: 4},
            {from: left.from, to: left.to, text: 2, direction: [-1, 0]},
        ]);
        assert.equal(result.length, 2, 'по результату на подпись');
        close(assert, result[0], {x: m.x, y: m.y + 14}, 'без direction — наружу от центра рисунка, под нижним ребром');
        assert.equal(result[0].text, 4, 'текст подписи');
        assert.ok(result[0].fits, 'не задевает рёбра — fits');
        var ml = middle(left);
        close(assert, result[1], {x: ml.x - 14, y: ml.y}, 'direction [-1, 0] — влево от ребра');
        assert.deepEqual(rectilinearSolidLabelPositions(box, size), [], 'без labels — пустой массив');
    });

    QUnit.test('Подпись с одним местом не переносится, даже если задевает ребро', function (assert) {
        var m = middle(bottom);
        var result = positions([{from: bottom.from, to: bottom.to, text: 4, distance: 4}]);
        close(assert, result[0], {x: m.x, y: m.y + 4}, 'стоит, где задано');
        assert.notOk(result[0].fits, 'ближе 8 пикселей к ребру — fits = false');
    });

    QUnit.test('places: первое место, где подпись не задевает рёбра', function (assert) {
        var near = {from: bottom.from, to: bottom.to, distance: 4};
        var far = {from: left.from, to: left.to, direction: [-1, 0]};
        var result = positions([{text: 4, places: [near, far]}]);
        assert.strictEqual(result[0].place, far, 'первое место в 4 пикселях от ребра пропущено');
        close(assert, result[0], {x: middle(left).x - 14, y: middle(left).y}, 'центр подписи — на втором месте');
        assert.ok(result[0].fits, 'место нашлось');
        var loose = positions([{text: 4, places: [near, far]}], {minLabelEdgeDistance: 3});
        assert.strictEqual(loose[0].place, near, 'minLabelEdgeDistance: 3 — первое место подходит');
    });

    QUnit.test('places: подписи не слипаются', function (assert) {
        var below = {from: bottom.from, to: bottom.to};
        var aside = {from: left.from, to: left.to, direction: [-1, 0]};
        var result = positions([
            {text: 4, places: [below]},
            {text: 5, places: [below, aside]},
        ]);
        assert.strictEqual(result[0].place, below, 'первая подпись — на своём месте');
        assert.strictEqual(result[1].place, aside, 'вторая на то же место не встаёт — берёт следующее');
        assert.ok(result[1].fits, 'и помещается');
        var together = positions([
            {text: 4, places: [below]},
            {text: 5, places: [below, aside]},
        ], {minLabelDistance: 0});
        assert.strictEqual(together[1].place, below, 'minLabelDistance: 0 — слипание не проверяется');
    });

    QUnit.test('places: места нет — первое место и fits = false', function (assert) {
        var below = {from: bottom.from, to: bottom.to};
        var result = positions([
            {text: 4, places: [below]},
            {text: 5, places: [below, {from: bottom.from, to: bottom.to, distance: 4}]},
        ]);
        assert.strictEqual(result[1].place, below, 'подпись стоит на первом месте');
        assert.notOk(result[1].fits, 'fits = false: шаблон может повторить генерацию');
        assert.ok(result[0].fits, 'у первой подписи всё в порядке');
    });
};

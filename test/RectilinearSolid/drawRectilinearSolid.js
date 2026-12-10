'use strict';
// Тест: CanvasRenderingContext2D.prototype.drawRectilinearSolid из lib/rectilinearSolid.js.
// Холст — заглушка: записывает вызовы fillText.

module.exports = function registerDrawRectilinearSolidTests(QUnit) {
    QUnit.module('RectilinearSolid: drawRectilinearSolid (lib/rectilinearSolid.js)');

    function fakeContext(width, height) {
        var texts = [];
        return {
            texts: texts,
            canvas: {width: width, height: height},
            save: function () {},
            restore: function () {},
            setLineDash: function () {},
            drawLine: function () {},
            fillText: function (text, x, y) {
                texts.push({text: text, x: x, y: y});
            },
        };
    }

    QUnit.test('Подписи — там, где их ставит rectilinearSolidLabelPositions', function (assert) {
        var box = new RectilinearSolid([[0, 0, 0, 4, 3, 2]]);
        var labels = [
            {from: [0, 0, 0], to: [4, 0, 0], text: 4},
            {text: 2, places: [
                {from: [0, 0, 0], to: [4, 0, 0]},
                {from: [0, 0, 0], to: [0, 0, 2], direction: [-1, 0]},
            ]},
        ];
        var ct = fakeContext(400, 300);
        // strokeStyle — свой: цвет по умолчанию берётся из om, а его в тестах нет
        CanvasRenderingContext2D.prototype.drawRectilinearSolid.call(ct, box, {labels: labels, strokeStyle: 'black'});
        var expected = rectilinearSolidLabelPositions(box, {width: 400, height: 300, labels: labels});
        assert.deepEqual(ct.texts, expected.map(function (l) {
            return {text: l.text, x: l.x, y: l.y};
        }), 'размер холста — по умолчанию, подписи — на тех же местах');
        assert.strictEqual(expected[1].place, labels[1].places[1], 'вторая подпись ушла со слипшегося места');
    });
};

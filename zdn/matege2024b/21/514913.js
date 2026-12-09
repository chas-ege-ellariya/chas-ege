(function () {
    'use strict';
    retryWhileError(function () {
        NAinfo.requireApiVersion(0, 2);

        let firstCountries = sl(3, 9, 1);
        let secondCountries = sl(3, 9, 1);
        
        let otherCountriesFirst = firstCountries - 1;
        let otherCountriesSecond = secondCountries - 1;

        // Числительные — словами; «страна» женского рода: «с двумя другими странами»
        let firstCountriesWord = cardinalNumber(firstCountries, 'i', 1);
        let secondCountriesWord = cardinalNumber(secondCountries, 'r', 1);

        let firstOtherCountriesWord = cardinalNumber(otherCountriesFirst, 't', 1);
        let secondOtherCountriesWord = cardinalNumber(otherCountriesSecond, 't', 1);

        let contract = ['о дружбе', 'во избежание двойного налогообложения', 'о безвизовом режиме', 'об экологической среде', 'по гуманитарным вопросам',
            'по вопросам безопасности'].iz();

        let result = firstCountries * otherCountriesSecond + secondCountries * otherCountriesFirst;

        genAssert(result.kratno(2), "количество подписей должно быть кратно двум");

        NAtask.setTask({
            text: 'Из ' + '$' + (firstCountries + secondCountries) + '$' + ' стран ' + firstCountriesWord + ' подписали договор ' +
                contract + ' ровно с ' + secondOtherCountriesWord + ' другими странами, ' +
                'а каждая из оставшихся ' + secondCountriesWord + ' — ровно с ' + firstOtherCountriesWord + '. ' +
                'Сколько всего было подписано договоров?',
            answers: result / 2,
        });
    });
})();
//https://mathb-ege.sdamgia.ru/problem?id=514913
//zer00player

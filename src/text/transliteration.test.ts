/* eslint-disable @typescript-eslint/no-floating-promises -- node tests */
import * as test from 'node:test';
import * as assert from 'node:assert/strict';
import { Transliterator, transliteratorUkrToEng } from './transliteration.ts';

test.test('transliteration', async (t) => {
  await Promise.all(
    [
      ['', ''],
      ['Hello, 123!', 'Hello, 123!'],
      ['Згорани, Розгон', 'Zghorany, Rozghon'],
      ['Єнакієве, Гаєвич', 'Yenakiieve, Haievych'],
      ['Їжакевич, Мар’їне', 'Yizhakevych, Marine'],
      ['Знам\'янка, об’єкт', 'Znamianka, obiekt'],
      ['Йосип, Стрий', 'Yosyp, Stryi'],
      ['Щербухи, Гоща', 'Shcherbukhy, Hoshcha'],
      ['Юрій і Яна, Ґалаґан', 'Yurii i Yana, Galagan'],
      ['Русь', 'Rus'],
    ].map(
      async ([input, expected]) =>
        await t.test(
          `transliteratorUkrToEng.transliteration(${JSON.stringify(input)}) should equal ${JSON.stringify(expected)}`,
          () => {
            assert.equal(transliteratorUkrToEng.transliteration(input), expected);
          },
        ),
    ),
  );

  await t.test('custom dictionary', () => {
    assert.equal(new Transliterator({ a: 'b', aa: 'c' }).transliteration('aaa'), 'cb');
  });
});

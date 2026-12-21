import { Replacer } from '../internal/replacer.ts';

/**
 * Ukrainian-to-Latin romanization, Resolution No. 55 of the Cabinet of Ministers of Ukraine (2010).
 */
const transliterationDictUkrToEng: Record<string, string> = {
  'А': 'A',
  'Б': 'B',
  'В': 'V',
  'Г': 'H',
  'Ґ': 'G',
  'Д': 'D',
  'Е': 'E',
  'Є': 'Ie',
  'Ж': 'Zh',
  'З': 'Z',
  'Зг': 'Zgh',
  'ЗГ': 'ZGH',
  'И': 'Y',
  'І': 'I',
  'Ї': 'I',
  'Й': 'I',
  'К': 'K',
  'Л': 'L',
  'М': 'M',
  'Н': 'N',
  'О': 'O',
  'П': 'P',
  'Р': 'R',
  'С': 'S',
  'Т': 'T',
  'У': 'U',
  'Ф': 'F',
  'Х': 'Kh',
  'Ц': 'Ts',
  'Ч': 'Ch',
  'Ш': 'Sh',
  'Щ': 'Shch',
  'Ь': '',
  'Ю': 'Iu',
  'Я': 'Ia',

  'а': 'a',
  'б': 'b',
  'в': 'v',
  'г': 'h',
  'ґ': 'g',
  'д': 'd',
  'е': 'e',
  'є': 'ie',
  'ж': 'zh',
  'з': 'z',
  'зг': 'zgh',
  'и': 'y',
  'і': 'i',
  'ї': 'i',
  'й': 'i',
  'к': 'k',
  'л': 'l',
  'м': 'm',
  'н': 'n',
  'о': 'o',
  'п': 'p',
  'р': 'r',
  'с': 's',
  'т': 't',
  'у': 'u',
  'ф': 'f',
  'х': 'kh',
  'ц': 'ts',
  'ч': 'ch',
  'ш': 'sh',
  'щ': 'shch',
  'ь': '',
  'ю': 'iu',
  'я': 'ia',
};

/**
 * Letters that are rendered differently at the beginning of a word.
 */
const transliterationDictUkrToEngWordStart: Record<string, string> = {
  'Є': 'Ye',
  'Ї': 'Yi',
  'Й': 'Y',
  'Ю': 'Yu',
  'Я': 'Ya',

  'є': 'ye',
  'ї': 'yi',
  'й': 'y',
  'ю': 'yu',
  'я': 'ya',
};

const APOSTROPHE_REG_EXP = /([а-щьюяґєії])['’ʼ](?=[а-щьюяґєії])/gi;
const WORD_START_REG_EXP = /(^|[^а-щьюяґєії])([єїйюя])/gi;

/**
 * A transliterator that renders characters of one script with characters of another.
 */
export class Transliterator {
  private readonly replacer: Replacer;

  constructor(dict: Record<string, string>) {
    this.replacer = new Replacer(dict);
  }

  /**
   * Transliterates text
   */
  transliteration(text: string): string {
    return this.replacer.replace(text);
  }
}

class UkrainianTransliterator extends Transliterator {
  override transliteration(text: string): string {
    if (!text) {
      return '';
    }

    return super.transliteration(
      text
        .replace(APOSTROPHE_REG_EXP, '$1')
        .replace(
          WORD_START_REG_EXP,
          (_, before: string, letter: string) =>
            before + transliterationDictUkrToEngWordStart[letter],
        ),
    );
  }
}

/**
 * Ukrainian-to-Latin transliterator
 */
export const transliteratorUkrToEng: Transliterator = /*#__PURE__*/ new UkrainianTransliterator(
  transliterationDictUkrToEng,
);

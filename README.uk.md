# @spaces-ui/utils

Невеликі спільні хелпери JavaScript/TypeScript для [Spaces UI](https://github.com/spaces-ui/ui):
масиви, асинхронність (debounce/throttle), дати, визначення пристрою, HTML-сутності,
query string, транслітерація тощо.

[English version](README.md)

## Встановлення

```sh
npm i @spaces-ui/utils
# або
yarn add @spaces-ui/utils
```

## Використання

```ts
import { debounce, querystring, leadingZero } from '@spaces-ui/utils';

const onResize = debounce(() => console.log('resized'), 100);
leadingZero(7); // "07"
querystring.parse('?a=1&b=2'); // { a: "1", b: "2" }
```

Довідник API: https://spaces-ui.github.io/utils

## Ліцензія

MIT, див. [LICENSE](LICENSE).

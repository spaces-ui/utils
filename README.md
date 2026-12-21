# @spaces-ui/utils

Small shared JavaScript/TypeScript helpers used by [Spaces UI](https://github.com/spaces-ui/ui):
arrays, async (debounce/throttle), dates, device detection, HTML entities,
query strings, transliteration and more.

[Українська версія](README.uk.md)

## Install

```sh
npm i @spaces-ui/utils
# or
yarn add @spaces-ui/utils
```

## Usage

```ts
import { debounce, querystring, leadingZero } from '@spaces-ui/utils';

const onResize = debounce(() => console.log('resized'), 100);
leadingZero(7); // "07"
querystring.parse('?a=1&b=2'); // { a: "1", b: "2" }
```

API reference: https://spaces-ui.github.io/utils

## License

MIT, see [LICENSE](LICENSE).

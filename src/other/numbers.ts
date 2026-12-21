/**
 * Prepends 0 to a number less than 10
 */
export function leadingZero(number: number): string {
  if (number >= 10) {
    return String(number);
  } else {
    return '0' + String(number);
  }
}

/**
 * Formats a number with digit group separators
 */
export function formatNumber(number: number, separator = ' ', decimalSeparator = ','): string {
  const formatedInt = (number | 0).toLocaleString('en-US').replace(/,/g, separator);
  const floatPart = String(number).split('.')[1];

  return floatPart ? `${formatedInt}${decimalSeparator}${floatPart}` : formatedInt;
}

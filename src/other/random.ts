export function getRandomInt(min: number, max: number): number {
  return Math.round(min - 0.5 + Math.random() * (max - min + 1));
}

/**
 * Generates a random string of Latin letters and digits
 */
export function getRandomString(length = 6): string {
  const source = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const result = [];

  for (let i = 0; i < length; i++) {
    result.push(source.charAt(Math.floor(Math.random() * source.length)));
  }

  return result.join('');
}

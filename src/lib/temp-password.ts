// A random password: the one the "generate" link of a new-password field makes, and the temporary one an administrator
// hands to someone. Runs in the browser and in Node, on the device only.
// It always meets the password rules (password-rules.ts): upper case, lower case, a digit and a symbol.
// The alphabets leave out 0 O 1 l I, which are easily mixed up when a password is read out or copied by eye.

export const TEMPORARY_PASSWORD_LENGTH = 12;

const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const LOWER = "abcdefghijkmnopqrstuvwxyz";
const DIGITS = "23456789";
const SYMBOLS = "!@#$%&*?-+=";
const CLASSES = [UPPER, LOWER, DIGITS, SYMBOLS];
const ALPHABET = CLASSES.join("");

export const GENERATED_PASSWORD_ALPHABET = ALPHABET;

function randomBytesFromCrypto(buffer: Uint8Array): Uint8Array {
  return globalThis.crypto.getRandomValues(buffer);
}

/**
 * Whole numbers below `max`, each as likely as any other: a byte is used only when it falls in the largest block of
 * 0-255 that `max` divides evenly, and thrown away otherwise.
 */
function evenPicker(fill: (buffer: Uint8Array) => Uint8Array): (max: number) => number {
  let bytes: Uint8Array = new Uint8Array(0);
  let at = 0;
  return (max) => {
    const usable = 256 - (256 % max);
    for (;;) {
      if (at >= bytes.length) {
        bytes = fill(new Uint8Array(32));
        at = 0;
      }
      const byte = bytes[at++];
      if (byte < usable) return byte % max;
    }
  };
}

export function generateTemporaryPassword(
  length: number = TEMPORARY_PASSWORD_LENGTH,
  fill: (buffer: Uint8Array) => Uint8Array = randomBytesFromCrypto,
): string {
  const pick = evenPicker(fill);
  // One character of every class first, so the rules are always met, then the rest from the whole alphabet.
  const chars = CLASSES.slice(0, length).map((set) => set[pick(set.length)]);
  while (chars.length < length) chars.push(ALPHABET[pick(ALPHABET.length)]);
  // Shuffled, so the class of a character cannot be told from its position.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = pick(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

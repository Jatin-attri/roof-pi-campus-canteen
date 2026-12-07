// Unambiguous uppercase alphanumeric characters (excludes 0, O, 1, I)
// so canteen staff can read and call tokens clearly without confusion.
const TOKEN_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const TOKEN_LENGTH = 6;
const TOKEN_PREFIX = "RP";

/**
 * Generates a random order reference token (e.g., RP-K7M4Q9) using Web Crypto
 * `crypto.getRandomValues()` with unbiased rejection sampling.
 *
 * Note: Because this application has no central database, uniqueness across
 * independent devices cannot be mathematically guaranteed; the 32^6 (~1.07B)
 * keyspace keeps collisions negligible, and counter staff verify active tokens
 * in WhatsApp before confirming.
 */
export function generateOrderToken(): string {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== "function") {
    throw new Error("Web Crypto API is required for order token generation.");
  }

  const alphabetLength = TOKEN_ALPHABET.length; // 32
  const maxValidByte = Math.floor(256 / alphabetLength) * alphabetLength; // 256
  const chars: string[] = [];
  const buf = new Uint8Array(16);

  while (chars.length < TOKEN_LENGTH) {
    cryptoObj.getRandomValues(buf);
    for (let i = 0; i < buf.length && chars.length < TOKEN_LENGTH; i++) {
      const byte = buf[i];
      if (byte < maxValidByte) {
        chars.push(TOKEN_ALPHABET[byte % alphabetLength]);
      }
    }
  }

  return `${TOKEN_PREFIX}-${chars.join("")}`;
}

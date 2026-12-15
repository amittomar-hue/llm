// ─────────────────────────────────────────────────────────────────
// CRM OAuth token encryption at rest.
//
// OAuth access + refresh tokens grant DMOOP the ability to read a
// user's HubSpot/Salesforce/etc. data. A DB leak that also leaks
// these tokens = attacker gets read access to every connected CRM.
// So we encrypt symmetrically at rest with AES-256-GCM.
//
// Format on the wire (single base64 string):
//   [12-byte IV][16-byte auth tag][ciphertext...]
//
// Uses the Web Crypto API so this module works in both Node.js and
// Edge Runtime (no node:crypto dependency).
//
// The key lives in CRM_TOKEN_ENCRYPTION_KEY (32-byte base64). Rotate
// by adding a versioned prefix later; for now MVP is single-key.
// ─────────────────────────────────────────────────────────────────

const IV_LEN = 12;
const TAG_LEN = 16;

function base64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlToBytes(b64url: string): Uint8Array {
  const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
  const padded = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
  return base64ToBytes(padded);
}

let cachedKey: CryptoKey | null = null;

async function getKey(): Promise<CryptoKey> {
  if (cachedKey) return cachedKey;
  const raw = process.env.CRM_TOKEN_ENCRYPTION_KEY;
  if (!raw) {
    throw new Error(
      "CRM_TOKEN_ENCRYPTION_KEY env var missing. Generate with: openssl rand -base64 32"
    );
  }
  const keyBytes = base64ToBytes(raw);
  if (keyBytes.length !== 32) {
    throw new Error(
      `CRM_TOKEN_ENCRYPTION_KEY must decode to 32 bytes, got ${keyBytes.length}`
    );
  }
  cachedKey = await crypto.subtle.importKey(
    "raw",
    keyBytes.buffer as ArrayBuffer,
    { name: "AES-GCM" },
    false,
    ["encrypt", "decrypt"]
  );
  return cachedKey;
}

/** Encrypt a plaintext token. Output is url-safe-base64 (no padding). */
export async function encryptToken(plaintext: string): Promise<string> {
  const key = await getKey();
  const iv = crypto.getRandomValues(new Uint8Array(IV_LEN));
  const encoded = new TextEncoder().encode(plaintext);
  const cipherBuf = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: iv.buffer as ArrayBuffer, tagLength: TAG_LEN * 8 },
    key,
    encoded.buffer as ArrayBuffer
  );
  // Web Crypto appends the auth tag to the ciphertext
  const cipherArr = new Uint8Array(cipherBuf);
  const ct = cipherArr.subarray(0, cipherArr.length - TAG_LEN);
  const tag = cipherArr.subarray(cipherArr.length - TAG_LEN);
  // Wire format: [iv][tag][ct] (matches the original node:crypto layout)
  const packed = new Uint8Array(IV_LEN + TAG_LEN + ct.length);
  packed.set(iv, 0);
  packed.set(tag, IV_LEN);
  packed.set(ct, IV_LEN + TAG_LEN);
  return bytesToBase64Url(packed);
}

/**
 * Decrypt a token previously produced by encryptToken. Throws on any
 * tampering (GCM auth tag verifies integrity). Callers should treat
 * a throw as "connection is invalid, force user to reconnect."
 */
export async function decryptToken(packed: string): Promise<string> {
  const buf = base64UrlToBytes(packed);
  if (buf.length < IV_LEN + TAG_LEN + 1) {
    throw new Error("ciphertext too short");
  }
  const iv = buf.slice(0, IV_LEN);
  const tag = buf.slice(IV_LEN, IV_LEN + TAG_LEN);
  const ct = buf.slice(IV_LEN + TAG_LEN);
  // Web Crypto expects [ciphertext][tag] concatenated
  const cipherAndTag = new Uint8Array(ct.length + TAG_LEN);
  cipherAndTag.set(ct, 0);
  cipherAndTag.set(tag, ct.length);
  const key = await getKey();
  const plainBuf = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: iv.buffer as ArrayBuffer, tagLength: TAG_LEN * 8 },
    key,
    cipherAndTag.buffer as ArrayBuffer
  );
  return new TextDecoder().decode(plainBuf);
}

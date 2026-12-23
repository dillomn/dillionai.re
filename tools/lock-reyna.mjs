// Encrypts private/reyna/index.html with the password in private/reyna/password.txt
// and writes the locked page to reyna/index.html. Run: node tools/lock-reyna.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { webcrypto as c } from 'node:crypto';

const root = new URL('../', import.meta.url);
const read = p => readFileSync(new URL(p, root), 'utf8');
const ROUNDS = 1_000_000;
// same clean up as the lock page: capitals, spaces and dashes don't matter
const password = read('private/reyna/password.txt').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
if (password.length < 14) throw new Error('Password too short: the locked page is public, so use at least 4 or 5 random words.');

const salt = c.getRandomValues(new Uint8Array(16)), iv = c.getRandomValues(new Uint8Array(12));
const base = await c.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
const key = await c.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ROUNDS }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const data = await c.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(read('private/reyna/index.html')));
const b64 = b => Buffer.from(b).toString('base64');
const box = JSON.stringify({ rounds: ROUNDS, salt: b64(salt), iv: b64(iv), data: b64(data) });
writeFileSync(new URL('reyna/index.html', root), read('tools/lock-page.html').replace('"%BOX%"', () => box));
console.log('Locked reyna/index.html');

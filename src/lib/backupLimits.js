const MiB = 1024 * 1024;

export const BACKUP_LIMITS = Object.freeze({
  archive: 128 * MiB,
  entries: 4096,
  directory: 8 * MiB,
  manifest: 8 * MiB,
  entry: 64 * MiB,
  expanded: 256 * MiB,
});

const tooLarge = () => new Error('Backup exceeds the restore size limits.');
const badArchive = () => new Error('Invalid or unsupported backup archive.');

// Read the bounded central directory before asking the ZIP library to load or inflate entries.
export async function inspectBackupArchive(file, limits = BACKUP_LIMITS) {
  if (file.size > limits.archive) throw tooLarge();
  const tailStart = Math.max(0, file.size - 65557);
  const tail = new DataView(await file.slice(tailStart).arrayBuffer());
  let end = tail.byteLength - 22;
  while (end >= 0 && (tail.getUint32(end, true) !== 0x06054b50
    || end + 22 + tail.getUint16(end + 20, true) !== tail.byteLength)) end--;
  if (end < 0 || tail.getUint32(end + 4, true) !== 0) throw badArchive();
  const count = tail.getUint16(end + 10, true);
  const size = tail.getUint32(end + 12, true);
  const offset = tail.getUint32(end + 16, true);
  if (count !== tail.getUint16(end + 8, true) || offset + size !== tailStart + end) throw badArchive();
  if (count > limits.entries || size > limits.directory) throw tooLarge();
  const bytes = await file.slice(offset, offset + size).arrayBuffer();
  const view = new DataView(bytes);
  const decoder = new TextDecoder('utf-8', { fatal: true });
  const entries = new Map();
  let expanded = 0;
  let cursor = 0;
  for (let i = 0; i < count; i++) {
    if (cursor + 46 > size || view.getUint32(cursor, true) !== 0x02014b50) throw badArchive();
    const nameLength = view.getUint16(cursor + 28, true);
    const next = cursor + 46 + nameLength + view.getUint16(cursor + 30, true) + view.getUint16(cursor + 32, true);
    const localOffset = view.getUint32(cursor + 42, true);
    if (!nameLength || next > size || view.getUint16(cursor + 34, true)
      || localOffset + 30 + view.getUint32(cursor + 20, true) > offset) throw badArchive();
    const name = decoder.decode(new Uint8Array(bytes, cursor + 46, nameLength));
    if (entries.has(name) || !name.split('/').every((part, idx, parts) => part ? part !== '.' && part !== '..' : idx === parts.length - 1)
      || name.includes(String.fromCharCode(92)) || name.includes(String.fromCharCode(0))) throw badArchive();
    const length = view.getUint32(cursor + 24, true);
    expanded += length;
    if (length > (name === 'backup.json' ? limits.manifest : limits.entry) || expanded > limits.expanded) throw tooLarge();
    entries.set(name, { length, crc: view.getUint32(cursor + 16, true) });
    cursor = next;
  }
  if (cursor !== size) throw badArchive();
  return entries;
}

const crcTable = Uint32Array.from({ length: 256 }, (_, i) => {
  for (let bit = 0; bit < 8; bit++) i = (i >>> 1) ^ (i & 1 ? 0xedb88320 : 0);
  return i;
});

export function readBackupEntry(entry, expected, type = '') {
  if (!entry || !expected || entry.dir) return Promise.reject(badArchive());
  return new Promise((resolve, reject) => {
    const chunks = [];
    let length = 0;
    let crc = 0xffffffff;
    const stream = entry.internalStream('uint8array');
    stream.on('data', (chunk) => {
      length += chunk.byteLength;
      if (length > expected.length) {
        stream.pause();
        chunks.length = 0;
        reject(badArchive());
        return;
      }
      for (const byte of chunk) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 255];
      chunks.push(chunk);
    }).on('error', reject).on('end', () => {
      if (length !== expected.length || ((crc ^ 0xffffffff) >>> 0) !== expected.crc) reject(badArchive());
      else resolve(new Blob(chunks, { type }));
    }).resume();
  });
}

export async function sameAttachment(left, right) {
  if (left.size !== right.size) return false;
  for (let offset = 0; offset < left.size; offset += MiB) {
    const end = offset + MiB;
    const [a, b] = await Promise.all([left.slice(offset, end).arrayBuffer(), right.slice(offset, end).arrayBuffer()]);
    const other = new Uint8Array(b);
    if (!new Uint8Array(a).every((byte, index) => byte === other[index])) return false;
  }
  return true;
}

// Minimal zero-dependency ZIP builder (STORE method + CRC32) for bundling PROMPT.md + ROADMAP.md + UI PNGs offline.

const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  CRC_TABLE[i] = c >>> 0;
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function writeU16(view, offset, val) {
  view.setUint16(offset, val, true);
}

function writeU32(view, offset, val) {
  view.setUint32(offset, val >>> 0, true);
}

function getDosDateTime(date = new Date()) {
  const yr = Math.max(1980, date.getFullYear()) - 1980;
  const dosDate = (yr << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  const dosTime = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  return { dosDate, dosTime };
}

export async function buildZipBlob(entries) {
  // entries: Array<{ name: string, data: string | Uint8Array | Blob }>
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  const { dosDate, dosTime } = getDosDateTime();

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    let dataBytes;
    if (typeof entry.data === 'string') {
      dataBytes = encoder.encode(entry.data);
    } else if (entry.data instanceof Uint8Array) {
      dataBytes = entry.data;
    } else if (entry.data instanceof Blob) {
      dataBytes = new Uint8Array(await entry.data.arrayBuffer());
    } else {
      continue;
    }

    const crc = crc32(dataBytes);
    const size = dataBytes.length;

    // Local file header (30 bytes + name)
    const lh = new Uint8Array(30 + nameBytes.length);
    const lhv = new DataView(lh.buffer);
    writeU32(lhv, 0, 0x04034b50);
    writeU16(lhv, 4, 20); // version needed
    writeU16(lhv, 6, 0x0800); // UTF-8 flag
    writeU16(lhv, 8, 0); // STORE (no compression)
    writeU16(lhv, 10, dosTime);
    writeU16(lhv, 12, dosDate);
    writeU32(lhv, 14, crc);
    writeU32(lhv, 18, size);
    writeU32(lhv, 22, size);
    writeU16(lhv, 26, nameBytes.length);
    writeU16(lhv, 28, 0);
    lh.set(nameBytes, 30);

    localParts.push(lh, dataBytes);

    // Central directory header (46 bytes + name)
    const cd = new Uint8Array(46 + nameBytes.length);
    const cdv = new DataView(cd.buffer);
    writeU32(cdv, 0, 0x02014b50);
    writeU16(cdv, 4, 20);
    writeU16(cdv, 6, 20);
    writeU16(cdv, 8, 0x0800);
    writeU16(cdv, 10, 0);
    writeU16(cdv, 12, dosTime);
    writeU16(cdv, 14, dosDate);
    writeU32(cdv, 16, crc);
    writeU32(cdv, 20, size);
    writeU32(cdv, 24, size);
    writeU16(cdv, 28, nameBytes.length);
    writeU16(cdv, 30, 0);
    writeU16(cdv, 32, 0);
    writeU16(cdv, 34, 0);
    writeU16(cdv, 36, 0);
    writeU32(cdv, 38, 0);
    writeU32(cdv, 42, offset);
    cd.set(nameBytes, 46);

    centralParts.push(cd);
    offset += lh.length + dataBytes.length;
  }

  let cdSize = 0;
  for (const p of centralParts) cdSize += p.length;

  // End of Central Directory (22 bytes)
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  writeU32(ev, 0, 0x06054b50);
  writeU16(ev, 4, 0);
  writeU16(ev, 6, 0);
  writeU16(ev, 8, centralParts.length);
  writeU16(ev, 10, centralParts.length);
  writeU32(ev, 12, cdSize);
  writeU32(ev, 16, offset);
  writeU16(ev, 20, 0);

  return new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
}

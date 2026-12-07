import { gzipSync, zstdCompressSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { unpack } from '../scripts/wayback.ts';

const page = Buffer.from('<p>Prices go up, never down</p>');

describe('unpack', () => {
  it('leaves a plain capture alone', () => expect(unpack(page)).toEqual(page));
  it('un-gzips a gzipped one', () => expect(unpack(gzipSync(page))).toEqual(page));
  it("un-zstds a zstd'd one", () => expect(unpack(zstdCompressSync(page))).toEqual(page));
});

import fs from "fs";
import zlib from "zlib";

export type RgbImage = { width: number; height: number; rgb: Buffer };

export function readPngRgb(filePath: string): RgbImage | null {
  if (!fs.existsSync(filePath)) return null;
  const data = fs.readFileSync(filePath);
  if (data.length < 24 || data.toString("ascii", 1, 4) !== "PNG") return null;

  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  const idats: Buffer[] = [];

  while (offset + 8 <= data.length) {
    const length = data.readUInt32BE(offset);
    const type = data.toString("ascii", offset + 4, offset + 8);
    const chunk = data.subarray(offset + 8, offset + 8 + length);
    if (type === "IHDR") {
      width = chunk.readUInt32BE(0);
      height = chunk.readUInt32BE(4);
      bitDepth = chunk[8];
      colorType = chunk[9];
    } else if (type === "IDAT") {
      idats.push(chunk);
    } else if (type === "IEND") {
      break;
    }
    offset += 12 + length;
  }

  if (!width || !height || bitDepth !== 8 || (colorType !== 2 && colorType !== 6)) return null;

  const bpp = colorType === 6 ? 4 : 3;
  const stride = width * bpp;
  const inflated = zlib.inflateSync(Buffer.concat(idats));
  const raw = Buffer.alloc(height * stride);
  let src = 0;
  let prev = Buffer.alloc(stride);

  for (let y = 0; y < height; y += 1) {
    const filter = inflated[src];
    src += 1;
    const row = inflated.subarray(src, src + stride);
    src += stride;
    const out = Buffer.alloc(stride);
    for (let i = 0; i < stride; i += 1) {
      const left = i >= bpp ? out[i - bpp] : 0;
      const up = prev[i];
      const upLeft = i >= bpp ? prev[i - bpp] : 0;
      let value = row[i];
      if (filter === 1) value = (value + left) & 255;
      else if (filter === 2) value = (value + up) & 255;
      else if (filter === 3) value = (value + Math.floor((left + up) / 2)) & 255;
      else if (filter === 4) value = (value + paeth(left, up, upLeft)) & 255;
      out[i] = value;
    }
    out.copy(raw, y * stride);
    prev = out;
  }

  const rgb = Buffer.alloc(width * height * 3);
  if (colorType === 2) {
    raw.copy(rgb);
    return { width, height, rgb };
  }

  for (let i = 0, j = 0; i < raw.length; i += 4, j += 3) {
    const alpha = raw[i + 3] / 255;
    rgb[j] = Math.round(raw[i] * alpha + 255 * (1 - alpha));
    rgb[j + 1] = Math.round(raw[i + 1] * alpha + 255 * (1 - alpha));
    rgb[j + 2] = Math.round(raw[i + 2] * alpha + 255 * (1 - alpha));
  }
  return { width, height, rgb };
}

function paeth(a: number, b: number, c: number) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

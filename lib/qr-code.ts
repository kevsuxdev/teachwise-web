const VERSIONS = [
  { dataBytes: 16, blockCount: 1, correctionBytes: 10 },
  { dataBytes: 28, blockCount: 1, correctionBytes: 16 },
  { dataBytes: 44, blockCount: 1, correctionBytes: 26 },
  { dataBytes: 64, blockCount: 2, correctionBytes: 18 },
  { dataBytes: 86, blockCount: 2, correctionBytes: 24 },
  { dataBytes: 108, blockCount: 4, correctionBytes: 16 },
];
const HEADER_BYTES = 2;
const BYTE_MODE = 0b0100;
const PADDING = [0xec, 0x11];
const FIELD_POLYNOMIAL = 0x11d;
const FORMAT_BITS = 0x5412;
const FORMAT_LENGTH = 15;
const FINDER_CENTER = 3;
const TIMING_LINE = 6;

type Version = (typeof VERSIONS)[number];
type Grid = (boolean | undefined)[][];

export function createQrCode(text: string): boolean[][] {
  const bytes = [...new TextEncoder().encode(text)];
  const index = VERSIONS.findIndex(
    ({ dataBytes }) => bytes.length <= dataBytes - HEADER_BYTES,
  );

  if (index === -1) {
    throw new Error("The text is too long for a QR code");
  }

  const version = VERSIONS[index];
  const grid = createGrid(index + 1);
  placeData(grid, addCorrection(createData(bytes, version), version));

  return grid.map((row) => row.map(Boolean));
}

function createData(bytes: number[], { dataBytes }: Version): number[] {
  const halves = [
    BYTE_MODE,
    bytes.length >> 4,
    bytes.length & 15,
    ...bytes.flatMap((byte) => [byte >> 4, byte & 15]),
    0,
  ];
  const data = Array.from(
    { length: halves.length / 2 },
    (_, index) => (halves[index * 2] << 4) | halves[index * 2 + 1],
  );
  const padding = Array.from(
    { length: dataBytes - data.length },
    (_, index) => PADDING[index % PADDING.length],
  );

  return [...data, ...padding];
}

function addCorrection(
  data: number[],
  { dataBytes, blockCount, correctionBytes }: Version,
): number[] {
  const blockLength = dataBytes / blockCount;
  const divisor = createDivisor(correctionBytes);
  const blocks = Array.from({ length: blockCount }, (_, index) =>
    data.slice(index * blockLength, (index + 1) * blockLength),
  );
  const corrections = blocks.map((block) => getRemainder(block, divisor));

  return [...interleave(blocks), ...interleave(corrections)];
}

function interleave(blocks: number[][]): number[] {
  return blocks[0].flatMap((_, index) => blocks.map((block) => block[index]));
}

function createDivisor(degree: number): number[] {
  let divisor = [...Array<number>(degree - 1).fill(0), 1];
  let root = 1;

  for (let step = 0; step < degree; step++) {
    divisor = divisor.map(
      (value, index) => multiply(value, root) ^ (divisor[index + 1] ?? 0),
    );
    root = multiply(root, 2);
  }

  return divisor;
}

function getRemainder(block: number[], divisor: number[]): number[] {
  return block.reduce((remainder, byte) => {
    const factor = byte ^ remainder[0];
    const shifted = [...remainder.slice(1), 0];
    return shifted.map(
      (value, index) => value ^ multiply(divisor[index], factor),
    );
  }, Array<number>(divisor.length).fill(0));
}

function multiply(first: number, second: number): number {
  let product = 0;

  for (let bit = 7; bit >= 0; bit--) {
    product = (product << 1) ^ ((product >> 7) * FIELD_POLYNOMIAL);
    product ^= ((second >> bit) & 1) * first;
  }

  return product;
}

function createGrid(version: number): Grid {
  const size = version * 4 + 17;
  const last = size - 1;
  const grid: Grid = Array.from({ length: size }, () =>
    Array<boolean | undefined>(size).fill(undefined),
  );

  for (let position = 0; position < size; position++) {
    grid[TIMING_LINE][position] = position % 2 === 0;
    grid[position][TIMING_LINE] = position % 2 === 0;
  }

  drawSquares(grid, FINDER_CENTER, FINDER_CENTER, 4);
  drawSquares(grid, last - FINDER_CENTER, FINDER_CENTER, 4);
  drawSquares(grid, FINDER_CENTER, last - FINDER_CENTER, 4);

  if (version > 1) {
    drawSquares(grid, last - 6, last - 6, 2);
  }

  drawFormat(grid);
  return grid;
}

function drawSquares(
  grid: Grid,
  centerX: number,
  centerY: number,
  radius: number,
): void {
  for (let y = -radius; y <= radius; y++) {
    for (let x = -radius; x <= radius; x++) {
      const row = grid[centerY + y];
      const distance = Math.max(Math.abs(x), Math.abs(y));

      if (row && centerX + x >= 0 && centerX + x < grid.length) {
        const isLightRing = radius === 4 ? distance === 2 : distance === 1;
        row[centerX + x] = !isLightRing && distance !== 4;
      }
    }
  }
}

function drawFormat(grid: Grid): void {
  const size = grid.length;

  for (let index = 0; index < FORMAT_LENGTH; index++) {
    const isDark = ((FORMAT_BITS >> index) & 1) === 1;
    const near = index < 6 ? index : index + 1;

    if (index < 8) {
      grid[near][8] = isDark;
      grid[8][size - 1 - index] = isDark;
    } else {
      grid[8][index === 8 ? 7 : 14 - index] = isDark;
      grid[size - FORMAT_LENGTH + index][8] = isDark;
    }
  }

  grid[size - 8][8] = true;
}

function placeData(grid: Grid, bytes: number[]): void {
  const size = grid.length;
  let bitIndex = 0;

  for (let right = size - 1; right > 0; right -= 2) {
    if (right === TIMING_LINE) {
      right--;
    }

    const isUpward = ((right + 1) & 2) === 0;

    for (let step = 0; step < size; step++) {
      const y = isUpward ? size - 1 - step : step;

      for (const x of [right, right - 1]) {
        if (grid[y][x] === undefined) {
          const byte = bytes[bitIndex >> 3] ?? 0;
          const isSet = ((byte >> (7 - (bitIndex & 7))) & 1) === 1;
          grid[y][x] = isSet !== ((x + y) % 2 === 0);
          bitIndex++;
        }
      }
    }
  }
}

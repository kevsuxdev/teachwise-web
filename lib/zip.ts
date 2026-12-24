import "server-only";
import { crc32, deflateRawSync } from "node:zlib";

const FILE_SIGNATURE = 0x04034b50;
const DIRECTORY_SIGNATURE = 0x02014b50;
const END_SIGNATURE = 0x06054b50;
const ZIP_VERSION = 20;
const DEFLATE = 8;
const FIRST_DOS_DATE = 0x21;
const FILE_HEADER_LENGTH = 30;
const DIRECTORY_HEADER_LENGTH = 46;
const END_LENGTH = 22;

export type ZipFile = { path: string; content: string | Buffer };

export function createZip(files: ZipFile[]): Buffer {
  const contents: Buffer[] = [];
  const directory: Buffer[] = [];
  let offset = 0;

  for (const { path, content } of files) {
    const name = Buffer.from(path);
    const data = Buffer.from(content);
    const packed = deflateRawSync(data);
    const details = createDetails(name, data, packed);

    const fileHeader = Buffer.alloc(FILE_HEADER_LENGTH);
    fileHeader.writeUInt32LE(FILE_SIGNATURE, 0);
    details.copy(fileHeader, 4);

    const directoryHeader = Buffer.alloc(DIRECTORY_HEADER_LENGTH);
    directoryHeader.writeUInt32LE(DIRECTORY_SIGNATURE, 0);
    directoryHeader.writeUInt16LE(ZIP_VERSION, 4);
    details.copy(directoryHeader, 6);
    directoryHeader.writeUInt32LE(offset, 42);

    contents.push(fileHeader, name, packed);
    directory.push(directoryHeader, name);
    offset += fileHeader.length + name.length + packed.length;
  }

  const directoryLength = directory.reduce(
    (total, { length }) => total + length,
    0,
  );
  const end = Buffer.alloc(END_LENGTH);
  end.writeUInt32LE(END_SIGNATURE, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(directoryLength, 12);
  end.writeUInt32LE(offset, 16);

  return Buffer.concat([...contents, ...directory, end]);
}

function createDetails(name: Buffer, data: Buffer, packed: Buffer): Buffer {
  const details = Buffer.alloc(FILE_HEADER_LENGTH - 4);
  details.writeUInt16LE(ZIP_VERSION, 0);
  details.writeUInt16LE(DEFLATE, 4);
  details.writeUInt16LE(FIRST_DOS_DATE, 8);
  details.writeUInt32LE(crc32(data), 10);
  details.writeUInt32LE(packed.length, 14);
  details.writeUInt32LE(data.length, 18);
  details.writeUInt16LE(name.length, 22);
  return details;
}

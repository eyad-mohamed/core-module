import path from "node:path";
import fs from "node:fs";
import fsp from "node:fs/promises";
import { EventEmitter } from "node:events";
import os from "node:os";
import { pipeline } from "node:stream/promises";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// _______________________________________________________________________________________
//Part 1
//Q:1

export const logCurrentPathAndDir = () => {
  console.log(`File: "${__filename}", Dir: "${__dirname}"`);
};

logCurrentPathAndDir();
// _______________________________________________________________________________________
//Part 1
//Q:2

export const getFileName = (filePath) => path.basename(filePath);

console.log(getFileName("user/files/report.pdf"));
// _______________________________________________________________________________________
//Part 1
//Q:3

export const buildPathFromObject = (pathObj) => path.format(pathObj);

console.log(buildPathFromObject({ dir:"/folder", name:"app", ext:".js"}));

// _______________________________________________________________________________________
//Part 1
//Q:4

export const getFileExtension = (filePath) => path.extname(filePath);

console.log(getFileExtension("/docs/readme.md"));

// _______________________________________________________________________________________
//Part 1
//Q:5

export const parseNameAndExt = (filePath) => {
  const { name, ext } = path.parse(filePath);
  return { Name: name, Ext: ext };
};

console.log(parseNameAndExt("/home/app/main.js"));

// _______________________________________________________________________________________
//Part 1
//Q:6

export const checkIsAbsolute = (targetPath) => path.isAbsolute(targetPath);

console.log(checkIsAbsolute("/home/user/file.txt"));

// _______________________________________________________________________________________
//Part 1
//Q:7

export const joinSegments = (...segments) => path.join(...segments);

console.log(joinSegments("src","components", "App.js"));

// _______________________________________________________________________________________
//Part 1
//Q:8

export const resolveRelativePath = (relativePath) => path.resolve(relativePath);

console.log(resolveRelativePath("./index.js"));

// _______________________________________________________________________________________
//Part 1
//Q:9

export const joinTwoPaths = (path1, path2) => path.join(path1, path2);

console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

// _______________________________________________________________________________________
//Part 1
//Q:10

export const deleteFileAsync = async (filePath) => {
  try {
    await fsp.unlink(filePath);
    console.log(`The ${path.basename(filePath)} is deleted.`);
  } catch (err) {
    console.error("Error deleting file:", err.message);
  }
};

deleteFileAsync("./try assinment.txt");

// _______________________________________________________________________________________
//Part 1
//Q:11

export const createFolderSync = (folderPath) => {
  try {
    fs.mkdirSync(folderPath, { recursive: true });
    return "Success";
  } catch (err) {
    console.error("Error creating folder:", err.message);
  }
};

console.log(createFolderSync("/JS/Assinment 2 route"));
 
// _______________________________________________________________________________________
//Part 1
//Q:12 & 13

export const emitter = new EventEmitter();

emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emitter.emit("start");
emitter.emit("login", "Eyad");

// _______________________________________________________________________________________
//Part 1
//Q:14

export const readFileSyncContent = (filePath) => {
  const content = fs.readFileSync(filePath, "utf-8");
  console.log(`the file content => "${content}"`);
};

readFileSyncContent("./notes.txt")
// _______________________________________________________________________________________
//Part 1
//Q:15

export const writeFileAsync = async (filePath, content) => {
  await fsp.writeFile(filePath, content, "utf-8");
};

writeFileAsync("./async.txt", "Async save")
// _______________________________________________________________________________________
//Part 1
//Q:16

export const checkPathExists = (targetPath) => fs.existsSync(targetPath);

console.log(checkPathExists("./notes.txt"));

// _______________________________________________________________________________________
//Part 1
//Q:17

export const getSystemInfo = () => ({
  Platform: os.platform(),
  Arch: os.arch(),
});

console.log(getSystemInfo());

// _______________________________________________________________________________________
//Part 1
//Q:18

export const readStreamInChunks = (filePath) => {
  const readStream = fs.createReadStream(filePath, { encoding: "utf-8" });
  readStream.on("data", (chunk) => {
    console.log("Chunk:", {chunk});
  });
  readStream.on("error", (err) => console.error(err.message));
};

readStreamInChunks("./big.txt")
// _______________________________________________________________________________________
//Part 1
//Q:19

export const copyFileWithStreams = (sourcePath, destPath) => {
  const readStream = fs.createReadStream(sourcePath);
  const writeStream = fs.createWriteStream(destPath);

  readStream.pipe(writeStream);

  writeStream.on("finish", () => {
    console.log("File copied using streams");
  });
};

copyFileWithStreams("./sourcePath.txt","./destPath.txt")
// _______________________________________________________________________________________
//Part 1
//Q:20

export const compressFilePipeline = async (sourcePath, destGzPath) => {
  await pipeline(
    fs.createReadStream(sourcePath),
    zlib.createGzip(),
    fs.createWriteStream(destGzPath)
  );
  console.log("File compressed using pipeline");
};

compressFilePipeline("./data.txt","./data.txt.gz")
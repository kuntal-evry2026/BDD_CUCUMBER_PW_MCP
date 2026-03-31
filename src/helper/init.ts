const fs = require('fs-extra');
import { getEnv } from './env/env';

getEnv();

try {
  fs.ensureDirSync("./test-results");
  fs.emptyDirSync("./test-results");
} catch (error) {
  console.log("Folder not found");
}
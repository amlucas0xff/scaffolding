import { run } from "./commands.js";

const VERSION = "0.1.0";

const { out, code } = run(process.argv.slice(2), VERSION);
const stream = code === 0 ? process.stdout : process.stderr;
stream.write(`${out}\n`);
process.exitCode = code;

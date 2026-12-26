const fs = require("fs"); // built-in module

// console.log(fs);

const content = fs.readFileSync("notes.txt", "utf-8");

fs.writeFileSync("copy.txt", "Random things in developer mind!!", "utf-8");

// fs.writeFileSync
// fs.appendFileSync
// fs.mkdirSync
// fs.rmdirSync
// fs.unlinkSync

console.log(content);

const fs = require("fs");

// Task: Read the contents of notes.txt

console.log("Starting Script");

// Sync => Blocking Operations
const content = fs.readFileSync("notes.txt", "utf-8");
console.log("Content", content);

console.log("Ending Script");

// Async => Non-Blocking Operations
fs.readFile("notes.txt", "utf-8", function (error, data) {
  if (error) {
    console.log(error);
  } else {
    console.log("Content Fetched", data);
  }
});

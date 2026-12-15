// Single-line comment
/* Multi-line comment */

// Primitive declarations
let marks = 90;
let name = "chaicode.com";
let isLoggedIn = false;

// Non-Primitive (Object & Array)
let teaTypes = ["lemon tea", "orange tea", "oolong tea"];
let user = { firstname: "chinmay", lastname: "kaitade" };

// Copying value by reference/variable
var score = 100; // Legacy function-scoped declaration (prefer let/const)
let getScore = score;
console.log("getScore:", getScore); // Output: getScore: 100

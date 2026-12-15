// Reassigning with `let` (Valid)
let gameName = "spiderman";
gameName = "batman";
console.log("Game Name is:", gameName); // Output: Game Name is: batman

// Reassigning with `const` (Throws TypeError)
const username = "chinmaydotcom";
username = "chinmaydotin"; // ❌ TypeError: Assignment to constant variable.
console.log("Username is:", username);

const ChatRoom = require("./chatRoom.js");

const chat = new ChatRoom();

chat.on("join", (user) => {
  console.log(`${user} has joined a chat`);
});

chat.on("message", (user, message) => {
  console.log(`${user} : ${message}`);
});

chat.on("leave", (user) => {
  console.log(`${user} has left the chat`);
});

// simulating the chat
chat.join("Alice");
chat.join("Bob");

chat.sendMessage("Alice", "Hey Bob, Hello to Everyone!");
chat.sendMessage("Bob", "Hey Alice, Hello to Everyone!");

chat.leave("Alice");
chat.sendMessage("Alice", "This message won't be sent!");
chat.leave("Bob");
// chat.sendMessage("Bob", "This message won't be sent!");

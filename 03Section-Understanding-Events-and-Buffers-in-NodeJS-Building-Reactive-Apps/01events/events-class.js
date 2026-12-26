const EventEmitter = require("events");

class Chat extends EventEmitter {
  sendMessage(msg) {
    console.log(`Message Sent: ${msg}`);
    this.emit("messageReceived", msg);
  }
}

const chat = new Chat();
chat.on("messageReceived", (msg) => {
  console.log(`New Message: ${msg}`);
});

// trigger event
chat.sendMessage("Hello Chinmay");

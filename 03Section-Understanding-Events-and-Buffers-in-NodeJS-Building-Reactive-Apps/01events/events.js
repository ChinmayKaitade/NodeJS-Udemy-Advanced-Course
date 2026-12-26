const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("greet", (username) => {
  console.log(`Hello, ${username} Welcome to Events in NodeJS!`);
});

eventEmitter.on("greet", (username) => {
  console.log(`Hey, ${username} Welcome to Events in NodeJS!`);
});

eventEmitter.once("pushnotify", () => {
  console.log("This event will run only once");
});

// Emit the event
eventEmitter.emit("greet", "Chinmay");
eventEmitter.emit("pushnotify");
// eventEmitter.emit("pushnotify");
eventEmitter.emit("greet", "Hitesh");

const myListener = () => {
  console.log("I am a dummy Listener for code");
};
eventEmitter.on("test", myListener);
eventEmitter.emit("test");
eventEmitter.emit("test");
eventEmitter.removeListener("test", myListener);
eventEmitter.emit("test");

console.log(eventEmitter.listeners("greet"));
console.log(eventEmitter.listenerCount("greet"));

eventEmitter.emit("greet", "Siddhesh");



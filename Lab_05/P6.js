// EventEmitter.on() registers a listener for an event, and emit() triggers that event synchronously.
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("greet", () => {
  console.log("Hello! Welcome to Node.js Events.");
});

eventEmitter.emit("greet");

// Output:
// Hello! Welcome to Node.js Events.


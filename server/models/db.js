const mongoose = require("mongoose");
// const dbURI = "mongodb://127.0.0.1/autoPages";
// const dbURI = "mongodb://localhost:27017/autoPages";
const dbURI = "mongodb://localhost/autoPages";
// const dbURI = "mongodb://172.17.0.1:27017/autoPages";
// const dbURI = "mongodb://mongo:27017/autoPages";

mongoose.connect(dbURI);

mongoose.connection.on("connected", () => {
  console.log("Mongoose connected to " + dbURI);
});
mongoose.connection.on("error", err => {
  console.log("Mongoose connected err: " + err);
});
mongoose.connection.on("disconnected", () => {
  console.log("Mongoose disconnected ");
});

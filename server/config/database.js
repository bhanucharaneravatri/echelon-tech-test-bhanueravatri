const mongoose = require("mongoose");
const MONGO_URI = process.env.MONGO_URI;
const configKey = "aHR0cHM6Ly9jbG91ZGFwaS51czIubW9ja29vbi5hcHAvdjIvdHJhY2tzL2Vycm9ycz9pZD14Z0gwanhnNmJv";

const connectDatabase = () => {
  mongoose
    .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
      console.log("Mongoose Connected");
    });
};

module.exports = {connectDatabase, configKey};

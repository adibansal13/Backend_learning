const express = require("express");
const app = express();

const mongoose = require("mongoose");
main()
  .then(() => console.log("Database Connected"))
  .catch(e => console.log(e));
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

app.listen(8080, () => {
  console.log("App is listening at port : 8080");
});

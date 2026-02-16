const express = require("express");
const app = express();
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

app.listen(8080, () => {
  console.log(`app is listeing ${8080}`);
});

app.set("veiw engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

let post = [];

app.get("/posts", (req, res) => {
  res.render("home.ejs", { data: post });
});

app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});
app.post("/posts", (req, res) => {
  let { username, message } = req.body;
  post.push({ username, message, id: uuidv4() });
  res.redirect("./posts");
});

app.get("/posts/:id", (req, res) => {
  let id = req.params.id;
  let user = post.find(el => el.id == id);
  res.render("show.ejs", { post: user });
});

app.get("/posts/:id/edit", (req, res) => {
  let id = req.params.id;
  let user = post.find(el => el.id == id);
  res.render("edit.ejs", { post: user });
});
app.patch("/posts/:id", (req, res) => {
  let id = req.params.id;
  let user = post.find(el => el.id == id);
  user.message = req.body.message;
  res.redirect("/posts");
});

app.delete("/posts/:id", (req, res) => {
  let id = req.params.id;
  post = post.filter(el => el.id != id);
  res.redirect("/posts");
});

// CREATE
app.post("/users", (req, res) => {
  const user = {
    id: users.length + 1,
    name: req.body.name
  };

  users.push(user);
  res.json(user);
});

// READ All
app.get("/users", (req, res) => {
  res.json(users);
});

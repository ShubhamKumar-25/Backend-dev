
// get
// post
// put
// patch
// delete 
// These are the HTTP methods used in RESTful APIs to perfrom CRUD operations.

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


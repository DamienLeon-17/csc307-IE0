import express from "express";

const app = express();
const port = 8000;

app.use(express.json());

const users = {
	  users_list: [
		      { id: "xyz789", name: "Charlie", job: "Janitor" },
		      { id: "abc123", name: "Mac", job: "Bouncer" },
		      { id: "ppp222", name: "Mac", job: "Professor" },
		      { id: "yat999", name: "Dee", job: "Aspring actress" },
		      { id: "zap555", name: "Dennis", job: "Bartender" }
		    ]
};

const findUserByName = (name) =>
	  users.users_list.filter(user => user.name === name);

const findUserById = (id) =>
	  users.users_list.find(user => user.id === id);

const addUser = (user) => {
	  users.users_list.push(user);
	  return user;
};

const deleteUserById = (id) => {
	  const index = users.users_list.findIndex(user => user.id === id);
	  if (index === -1) return false;

	  users.users_list.splice(index, 1);
	  return true;
};

const findUserByNameAndJob = (name, job) =>
	  users.users_list.filter(
		      user => user.name === name && user.job === job
		    );

app.get("/", (req, res) => {
	  res.send("Hello World!");
});

app.get("/users", (req, res) => {
	  const { name, job } = req.query;

	  if (name && job) {
		      return res.send({
			            users_list: findUserByNameAndJob(name, job)
			          });
		    }

	  if (name) {
		      return res.send({
			            users_list: findUserByName(name)
			          });
		    }

	  res.send(users);
});

app.get("/users/:id", (req, res) => {
	  const id = req.params.id;
	  const user = findUserById(id);

	  if (!user) {
		      return res.status(404).send("User not found");
		    }

	  res.send(user);
});

app.post("/users", (req, res) => {
	  const newUser = req.body;

	  addUser(newUser);
	  res.status(201).send(newUser);
});

app.delete("/users/:id", (req, res) => {
	  const id = req.params.id;

	  const deleted = deleteUserById(id);

	  if (!deleted) {
		      return res.status(404).send("User not found");
		    }

	  res.send("User deleted successfully");
});

app.listen(port, () => {
	  console.log(`Server running at http://localhost:${port}`);
});

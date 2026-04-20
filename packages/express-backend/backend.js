import express from "express";
import cors from "cors";

const app = express();
const port = 8000;

app.use(cors());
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

function generateId() {
	  return Math.floor(Math.random() * 1000000).toString();
}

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

app.get("/users", (req, res) => {
	  res.json(users);
});

app.post("/users", (req, res) => {
	   const newUser = {
	          id: generateId(),
		  ...req.body,
	   };

	  addUser(newUser);
	  res.status(201).send(newUser);
});

app.delete("/users/:id", (req, res) => {
	  const id = req.params.id;

	  const deleted = deleteUserById(id);

	  if (!deleted) {
		      return res.status(404).send("User not found");
		    }

	  res.sendStatus(204);
});

app.listen(port, () => {
	  console.log(`Server running at http://localhost:${port}`);
});

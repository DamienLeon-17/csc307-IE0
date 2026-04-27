import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import {
	  getUsers,
	  createUser,
	  deleteUserById,
	  findUserByNameAndJob
} from "./services/user-service.js";

dotenv.config();

const { MONGO_CONNECTION_STRING } = process.env;

mongoose.set("debug", true);

mongoose
  .connect(MONGO_CONNECTION_STRING + "users")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());

app.get("/users", (req, res) => {
	  const { name, job } = req.query;

	  if (name && job) {
		      findUserByNameAndJob(name, job)
		        .then((users) => res.json(users))
		        .catch((err) => res.status(500).send(err));
		    } else {
			        getUsers()
			          .then((users) => res.json(users))
			          .catch((err) => res.status(500).send(err));
			      }
});

app.post("/users", (req, res) => {
	  createUser(req.body)
	    .then((user) => res.status(201).send(user))
	    .catch((err) => res.status(500).send(err));
});

app.get("/users/:id", (req, res) => {
	  getUsers()
	    .then((users) => {
		          const user = users.find((u) => u._id.toString() === req.params.id);
		          if (!user) return res.status(404).send("User not found");
		          res.json(user);
		        })
	    .catch((err) => res.status(500).send(err));
});

app.delete("/users/:id", (req, res) => {
	  deleteUserById(req.params.id)
	    .then(() => res.sendStatus(204))
	    .catch((err) => res.status(500).send(err));
});

app.listen(port, () => {
	  console.log(`Server running at http://localhost:${port}`);
});

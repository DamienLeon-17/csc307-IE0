import React, { useState, useEffect } from "react";
import Table from "./Table";
import Form from "./Form";

function MyApp() {
	  const [characters, setCharacters] = useState([]);
	
	 function fetchUsers() {
		     return fetch("http://localhost:8000/users");
		   }

	  useEffect(() => {
		      fetchUsers()
		        .then((res) => res.json())
		        .then((json) => setCharacters(json["users_list"]))
		        .catch((error) => console.log(error));
		    }, []);
 function postUser(person) {
	     return fetch("http://localhost:8000/users", {
		           method: "POST",
		           headers: {
				           "Content-Type": "application/json",
				         },
		           body: JSON.stringify(person),
		         });
	   }

	  function updateList(person) {
		      postUser(person)
		        .then((res) => {
	            if (res.status === 201) {
		          return res.json(); // get user WITH ID
	          } else {
		          throw new Error("Failed to add user");
	          }
	      })
        .then((newUser) => {
	      setCharacters(prev => [...prev, newUser]);
	     })
        .catch((error) => console.log(error));
       }

	 function removeOneCharacter(id) {
		 fetch(`http://localhost:8000/users/${id}`, {
	         method: "DELETE",
	        })
	    .then((res) => {
	        if (res.status === 204) {
	              setCharacters(prev => prev.filter(char => char.id !== id));
	      } else {
	              throw new Error("Delete failed");
              }
         })
	        .catch((error) => console.log(error));
         }
      	  return (
		      <div className="container">
		        <Table
		          characterData={characters}
		          removeCharacter={removeOneCharacter}
		        />
		        <Form handleSubmit={updateList} />
		      </div>
		    );
}

export default MyApp;

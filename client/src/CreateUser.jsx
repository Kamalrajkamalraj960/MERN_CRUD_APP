import React, { useState } from "react";
import "./CreateUser.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const navigate = useNavigate();

  const Submit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3001/createUser", {
        name,
        email,
        age: Number(age),
      });

      console.log(res.data);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.error || "Server Error");
      console.error(err);
    }
  };

  return (
    <div>
      <nav className="custom-navbar">
        <h1 className="navbar-title">CRUD</h1>
      </nav>

      <div className="CREATEcontainer">
        <h2>Add User Information</h2>

        <form onSubmit={Submit}>
          <label>Name</label>
          <input
            type="text"
            placeholder="Full Name"
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Email Address"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Age</label>
          <input
            type="number"
            placeholder="Age"
            onChange={(e) => setAge(e.target.value)}
            required
          />

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default CreateUser;

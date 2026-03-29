import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import "./Update.css";

function Update() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  // 🔥 FETCH SINGLE USER
  useEffect(() => {
    axios
      .get(`http://localhost:3001/getUser/${id}`)
      .then((res) => {
        setName(res.data.name);
        setEmail(res.data.email);
        setAge(res.data.age);
      })
      .catch((err) => {
        alert(err.response?.data?.error || "User not found");
        console.error(err);
      });
  }, [id]);

  // 🔥 UPDATE USER
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:3001/updateUser/${id}`, {
        name,
        email,
        age: Number(age),
      });

      navigate("/");
    } catch (err) {
      alert("Update failed");
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Update User</h2>

      <form onSubmit={handleUpdate}>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />

        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />

        <label>Age</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button type="submit">Update</button>

        <p>
          Back to <Link to="/">Users</Link>
        </p>
      </form>
    </div>
  );
}

export default Update;

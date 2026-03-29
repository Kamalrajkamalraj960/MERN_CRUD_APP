import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Users.css";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios
      .get("http://localhost:3001/getUsers")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;

    axios
      .delete(`http://localhost:3001/deleteUser/${id}`)
      .then(() => {
        // Remove the deleted user from state instantly
        setUsers(users.filter((user) => user._id !== id));
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to delete user");
      });
  };

  return (
    <div className="users-page">
      <h2 className="title">User List</h2>

      <div className="add-btn-wrapper">
        <Link to="/createUser" className="add-btn">
          + Add User
        </Link>
      </div>

      <div className="users-grid">
        {users.map((user) => (
          <div className="user-card" key={user._id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>Age: {user.age}</p>

            <div className="btn-group">
              <Link to={`/update/${user._id}`} className="update-btn">
                Update
              </Link>
              <button
                className="delete-btn"
                onClick={() => handleDelete(user._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;

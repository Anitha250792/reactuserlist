import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "./Loader";
import UserModal from "./UserModal";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    phone: "",
    website: ""
  });

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const openModal = (user) => setSelectedUser(user);
  const closeModal = () => setSelectedUser(null);

  const handleChange = (e) => {
    setNewUser({ ...newUser, [e.target.name]: e.target.value });
  };

  const addUser = () => {
    if (newUser.name.trim() === "") return;

    axios.post("https://jsonplaceholder.typicode.com/users", newUser)
      .then(res => {
        // JSONPlaceholder returns the new user with an id
        const userToAdd = { id: res.data.id, ...newUser };
        setUsers([userToAdd, ...users]);
        setNewUser({ name: "", email: "", phone: "", website: "" });
        alert("User added successfully to API!");
      })
      .catch(err => {
        console.error("Error adding user:", err);
        alert("Failed to add user.");
      });
  };

  const deleteUser = (id) => {
    // Optionally send DELETE request to API
    axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(() => {
        setUsers(users.filter(u => u.id !== id));
      })
      .catch(() => {
        // Even if API fails, remove locally
        setUsers(users.filter(u => u.id !== id));
      });
  };

  if (loading) return <Loader />;

  return (
    <div className="user-list">
      <div className="add-user-form">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={newUser.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={newUser.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={newUser.phone}
          onChange={handleChange}
        />
        <input
          type="text"
          name="website"
          placeholder="Website"
          value={newUser.website}
          onChange={handleChange}
        />
        <button className="add-btn" onClick={addUser}>Add</button>
      </div>

      {users.map(user => (
        <div key={user.id} className="user-item">
          <span onClick={() => openModal(user)}>{user.name}</span>
          <button className="delete-btn" onClick={() => deleteUser(user.id)}>Delete</button>
        </div>
      ))}

      <UserModal user={selectedUser} closeModal={closeModal} />
    </div>
  );
};

export default UserList;

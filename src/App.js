import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState(0); 
  const [search, setSearch] = useState("");

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = () => {
    axios.get('http://localhost:5000/users')
      .then(res => setUsers(res.data))
      .catch(err => toast.error("Failed to fetch users!"));
  };

  // ADD USER WITH TOASTIFY
  const addUser = () => {
    if (name === "" || age <= 0) {
      toast.warn("Please enter a valid Name and Age!");
      return;
    }
    axios.post('http://localhost:5000/create', { name: name, age: age })
      .then(() => {
        toast.success("User added successfully!");
        setTimeout(() => window.location.reload(), 1500);
      });
  };

  const deleteUser = (id) => {
    axios.delete(`http://localhost:5000/delete/${id}`).then(() => {
      toast.info("User deleted!");
      setTimeout(() => window.location.reload(), 1500);
    });
  };

  // UPDATE USER WITH TOASTIFY
  const updateUser = (id) => {
    const newName = prompt("Enter new name:");
    const newAge = prompt("Enter new age:");
    
    if (!newName || !newAge) {
      toast.error("Update cancelled or invalid input!");
      return;
    }

    axios.put('http://localhost:5000/update', { 
      id: id, 
      newName: newName, 
      newAge: newAge 
    }).then(() => {
      toast.success("User updated!");
      setTimeout(() => window.location.reload(), 1500);
    });
  };

  const handleSearch = () => {
    axios.get(`http://localhost:5000/search?name=${search}`)
      .then(res => setUsers(res.data));
  };

  return (
    <div className="App">
      <div className="input-section">
        <input type="text" placeholder="Enter name..." onChange={(e) => setName(e.target.value)} />
        <input type="number" placeholder="Enter age..." onChange={(e) => setAge(e.target.value)} />
        <button onClick={addUser}>Add User</button>
      </div>

      <div className="search-section" style={{marginBottom: "30px"}}>
        <input type="text" placeholder="Search user..." onChange={(e) => setSearch(e.target.value)} />
        <button onClick={handleSearch} style={{backgroundColor: "#007bff"}}>Search</button>
        <button onClick={getUsers} style={{backgroundColor: "gray", marginLeft: "5px"}}>Reset</button>
      </div>

      <h1>User List</h1>
      {users.map(u => (
        <div key={u.id} className="user-card">
          <p><strong>{u.name}</strong> (Age: {u.age})</p>
          <div>
            <button className="update-btn" onClick={() => updateUser(u.id)}>Update</button>
            <button className="delete-btn" onClick={() => deleteUser(u.id)} style={{marginLeft: "10px"}}>Delete</button>
          </div>
        </div>
      ))}
      <ToastContainer />
    </div>
  );
}

export default App;
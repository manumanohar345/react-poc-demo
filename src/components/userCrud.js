import React, { useEffect, useState } from 'react';
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser
} from '../services/userService';

function UserCRUD() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    getUsers()
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      alert("Name and Email are required.");
      return;
    }

    if (editingId) {
      updateUser(editingId, formData).then(() => {
        setUsers((prev) =>
          prev.map((user) =>
            user.id === editingId ? { ...user, ...formData } : user
          )
        );
        setEditingId(null);
        setFormData({ name: '', email: '' });
      });
    } else {
      createUser(formData).then(() => {
        const newUser = {
          ...formData,
          id: Date.now(), // simulate ID
        };
        setUsers((prev) => [...prev, newUser]);
        setFormData({ name: '', email: '' });
      });
    }
  };

  const handleEdit = (user) => {
    setFormData({ name: user.name, email: user.email });
    setEditingId(user.id);
  };

  const handleDelete = (id) => {
    deleteUser(id).then(() => {
      setUsers((prev) => prev.filter((user) => user.id !== id));
    });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">User CRUD (Bootstrap)</h2>

      <form onSubmit={handleSubmit} className="mb-4 row g-3">
        <div className="col-md-4">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            className="form-control"
          />
        </div>
        <div className="col-md-4">
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="form-control"
          />
        </div>
        <div className="col-md-4">
          <button type="submit" className={`btn ${editingId ? 'btn-warning' : 'btn-primary'}`}>
            {editingId ? 'Update' : 'Add'} User
          </button>
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-striped table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th style={{ width: '180px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-info me-2"
                      onClick={() => handleEdit(user)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(user.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center">No users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserCRUD;

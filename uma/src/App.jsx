import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Fetch all users
  const fetchUsers = async () => {
    const res = await axios.get('http://localhost:5000/api/users');
    setUsers(res.data);
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  // Add or Update user
  const handleSubmit = async (e) => {
    e.preventDefault();
    if(editingId) {
      await axios.put(`http://localhost:5000/api/users/${editingId}`, { name, email });
      setEditingId(null);
    } else {
      await axios.post('http://localhost:5000/api/users', { name, email });
    }
    setName('');
    setEmail('');
    fetchUsers();
  }

  // Edit user
  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditingId(user.id);
  }

  // Delete user
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/users/${id}`);
    fetchUsers();
  }

  return (
    <div>
      <h1 className="relative mx-auto mb-12 max-w-3xl text-center">
  <span className="absolute inset-0 blur-3xl bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-300 opacity-30"></span>
  <span className="relative block rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 px-10 py-12 text-5xl md:text-6xl font-extrabold tracking-tight text-white shadow-xl">
    User Management App
  </span>
</h1>


<form
  className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8 space-y-6"
  onSubmit={handleSubmit}
>
  <input
    type="text"
    placeholder="Name"
    value={name}
    onChange={e => setName(e.target.value)}
    required
    className="w-full px-4 py-2.5 rounded-lg border border-gray-300
               focus:outline-none focus:ring-2 focus:ring-indigo-500
               focus:border-indigo-500 transition"
  />

  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={e => setEmail(e.target.value)}
    required
    className="w-full px-4 py-2.5 rounded-lg border border-gray-300
               focus:outline-none focus:ring-2 focus:ring-indigo-500
               focus:border-indigo-500 transition"
  />

  <button
    type="submit"
    className="w-full py-3 rounded-lg font-semibold text-white
               bg-gradient-to-r from-indigo-500 to-purple-500
               hover:from-indigo-600 hover:to-purple-600
               active:scale-[0.98] transition-transform shadow-lg"
  >
    {editingId ? 'Update User' : 'Add User'}
  </button>
</form>


      <h2 className="text-2xl font-bold text-gray-800 mb-4">
  Users List
</h2>

<div className="overflow-x-auto bg-white rounded-2xl shadow-lg">
  <table className="w-full text-left">
    <thead className="bg-gray-50">
      <tr>
        <th className="px-6 py-4 text-sm font-semibold text-gray-600">Name</th>
        <th className="px-6 py-4 text-sm font-semibold text-gray-600">Email</th>
        <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">
          Actions
        </th>
      </tr>
    </thead>

    <tbody className="divide-y">
      {users.map((user) => (
        <tr
          key={user.id}
          className="hover:bg-gray-50 transition"
        >
          <td className="px-6 py-4 font-medium text-gray-800">
            {user.name}
          </td>

          <td className="px-6 py-4 text-gray-600">
            {user.email}
          </td>

          <td className="px-6 py-4 text-right space-x-2">
            <button
              onClick={() => handleEdit(user)}
              className="px-3 py-1.5 rounded-lg text-sm font-medium
                         text-indigo-600 hover:bg-indigo-50 transition"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(user.id)}
              className="px-3 py-1.5 rounded-lg text-sm font-medium
                         text-red-600 hover:bg-red-50 transition"
            >
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

    </div>
  );
}

export default App;
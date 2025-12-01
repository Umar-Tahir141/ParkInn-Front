import React, { useEffect, useState } from "react";
import axiosClient from "./axiosClient";
import "../index.css";

export default function Usermanagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch users
  const fetchUsers = () => {
    axiosClient
      .get("/users")
      .then(({ data }) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ Handle delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axiosClient.delete(`/users/${id}`);
      alert("User deleted successfully ✅");
      // Refresh list
      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      console.error("Error deleting user:", err);
      alert("Failed to delete user ❌");
    }
  };

  if (loading)
    return <div className="text-white text-center mt-10">Loading users...</div>;

  return (
    <div className="p-0 sm:p-6 text-white mt-20">
  <h1 className="text-xl sm:text-3xl font-bold mb-6">User Management</h1>

  <div className="hidden sm:block">
    {/* Desktop Table */}
    <table className="w-full border border-gray-700 rounded-lg text-left">
      <thead className="bg-[#1e1e1e] text-gray-300 text-base">
        <tr>
          <th className="p-3 border-b border-gray-700">ID</th>
          <th className="p-3 border-b border-gray-700">Name</th>
          <th className="p-3 border-b border-gray-700">Email</th>
          <th className="p-3 border-b border-gray-700">Phone</th>
          <th className="p-3 border-b border-gray-700">Role</th>
          <th className="p-3 border-b border-gray-700 text-center">Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id} className="hover:bg-[#2a2a2a]">
            <td className="p-3 border-b border-gray-700">{u.id}</td>
            <td className="p-3 border-b border-gray-700">{u.name}</td>
            <td className="p-3 border-b border-gray-700">{u.email}</td>
            <td className="p-3 border-b border-gray-700">{u.phone || "—"}</td>
            <td className="p-3 border-b border-gray-700">{u.is_admin ? "Admin" : "User"}</td>
            <td className="p-3 border-b border-gray-700 text-center">
              {!u.is_admin && (
                <button
                  onClick={() => handleDelete(u.id)}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-sm font-semibold"
                >
                  Delete
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  {/* Mobile Card View */}
  <div className="sm:hidden flex flex-col gap-4">
    {users.map((u) => (
      <div key={u.id} className="bg-[#1e1e1e] p-4 rounded-lg border border-gray-700 flex flex-col gap-2">
        <div><span className="font-semibold">ID:</span> {u.id}</div>
        <div><span className="font-semibold">Name:</span> {u.name}</div>
        <div><span className="font-semibold">Email:</span> {u.email}</div>
        <div><span className="font-semibold">Phone:</span> {u.phone || "—"}</div>
        <div><span className="font-semibold">Role:</span> {u.is_admin ? "Admin" : "User"}</div>
        {!u.is_admin && (
          <button
            onClick={() => handleDelete(u.id)}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-sm font-semibold mt-2"
          >
            Delete
          </button>
        )}
      </div>
    ))}
  </div>
</div>

  );
}

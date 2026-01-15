import { useEffect, useState } from "react";
import { getUsers, createUser, deleteUser } from "../api/userApi";
import ConfirmModal from "../components/common/ConfirmModal";
import UserFormModal from "../components/user/UserFormModal";
import { AddSpinner } from "../components/common/AppSpinner";
import type { User } from "../types/user";
import UserList from "../components/user/UserList";
import UserViewModal from "../components/user/UserViewModal";
import "./UsersPage.css";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [highlightId, setHighlightId] = useState<number | null>(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [editUser, setEditUser] = useState<User | null>(null);
  const [viewUser, setViewUser] = useState<User | null>(null);

  // 🔄 Load users
  useEffect(() => {
    getUsers().then((res) => {
      setUsers(res.data);
      setLoading(false);
    });
  }, []);

  // ➕ Open Add User
  const handleAddUser = () => {
    setEditUser(null);
    setShowForm(true);
  };

  // ✏️ Open Edit User
  const handleEditUser = (user: User) => {
    setEditUser(user);
    setShowForm(true);
  };

  // 👁️ View User
  const handleViewUser = (user: User) => {
    setViewUser(user);
  };

  // 📝 Add / Edit Submit
  const handleAddEdit = (data: Omit<User, "id">) => {
    if (editUser) {
      // EDIT
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editUser.id ? { ...data, id: editUser.id } : u
        )
      );
      setHighlightId(editUser.id!);
      setSuccessMessage("User updated successfully!");
    } else {
      // ADD
      createUser(data).then((res) => {
        setUsers((prev) => [...prev, res.data]);
        setHighlightId(res.data.id);
        setSuccessMessage("User added successfully!");
      });
    }

    closeForm();
    clearHighlightAndMessage();
  };

  // ❌ Delete User
  const handleDelete = () => {
    if (!deleteId) return;

    deleteUser(deleteId).then(() => {
      setUsers((prev) => prev.filter((u) => u.id !== deleteId));
      setDeleteId(null);
    });
  };

  // 🔒 Close form
  const closeForm = () => {
    setShowForm(false);
    setEditUser(null);
  };

  // 🧹 Clear UI feedback
  const clearHighlightAndMessage = () => {
    setTimeout(() => {
      setHighlightId(null);
      setSuccessMessage("");
    }, 3000);
  };

  if (loading) return <AddSpinner />;

  return (
    <div className="users-page">
      <button className="add-user-btn" onClick={handleAddUser}>
        Add User
      </button>

      {successMessage && (
        <div className="success-banner">{successMessage}</div>
      )}

      <UserList
        users={users}
        highlightId={highlightId}
        onDelete={setDeleteId}
        onEdit={handleEditUser}
        onView={handleViewUser}
      />

      <UserFormModal
        show={showForm}
        initialData={editUser ?? undefined}
        onHide={closeForm}
        onSubmit={handleAddEdit}
      />

      <UserViewModal
        show={!!viewUser}
        user={viewUser}
        onHide={() => setViewUser(null)}
      />

      <ConfirmModal
        show={!!deleteId}
        onCancel={() => setDeleteId(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

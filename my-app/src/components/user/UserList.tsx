import type { User } from "../../types/user";
import "./UserList.css";

interface Props {
  users: User[];
  highlightId: number | null;
  onDelete: (id: number) => void;
  onEdit: (user: User) => void;
  onView: (user: User) => void; // ✅ ADD
}

export default function UserList({
  users,
  highlightId,
  onDelete,
  onEdit,
  onView
}: Props) {
  if (users.length === 0) {
    return <p className="empty-text">No users found</p>;
  }

  return (
    <div className="user-list">
      {users.map((user) => (
        <div
          key={user.id}
          className={`user-card ${
            highlightId === user.id ? "highlight" : ""
          }`}
        >
          {/* User info */}
          <div className="user-info">
            <h6>{user.name}</h6>
            <small>{user.email}</small>
          </div>

          {/* Actions */}
          <div className="user-actions">
              <button className="view-btn" onClick={() => onView(user)}>
    View
  </button>
            <button
              className="edit-btn"
              onClick={() => onEdit(user)}
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => onDelete(user.id!)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

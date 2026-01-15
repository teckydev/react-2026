import { Modal, Button } from "react-bootstrap";
import type { User } from "../../types/user";

interface Props {
  show: boolean;
  user: User | null;
  onHide: () => void;
}

export default function UserViewModal({
  show,
  user,
  onHide
}: Props) {
  if (!user) return null;

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>User Details</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Age:</strong> {user.age}</p>
        <p><strong>Role:</strong> {user.role}</p>

        <p>
          <strong>Address:</strong><br />
          {user.address.city}, {user.address.pincode}
        </p>

        <p>
          <strong>Skills:</strong>{" "}
          {user.skills.length > 0 ? user.skills.join(", ") : "None"}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          {user.isActive ? "Active" : "Inactive"}
        </p>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

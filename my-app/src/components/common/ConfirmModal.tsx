import { Modal, Button } from "react-bootstrap";
interface ConfirmModalProps {
  show: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({ show, onConfirm, onCancel }: ConfirmModalProps) {
  return (
    <Modal show={show} onHide={onCancel}>
      <Modal.Body>Are you sure?</Modal.Body>
      <Modal.Footer>
        <Button variant="danger" onClick={onConfirm}>Delete</Button>
        <Button onClick={onCancel}>Cancel</Button>
      </Modal.Footer>
    </Modal>
  );
}

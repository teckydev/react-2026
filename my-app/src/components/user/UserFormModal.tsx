import { Modal, Button, Form } from "react-bootstrap";
import { Formik } from "formik";
import { userSchema } from "../../validation/userSchema";
import type { User } from "../../types/user";
import TextInput from "../common/TextInput";
import SkillsCheckbox from "../common/SkillsCheckbox";

interface Props {
  show: boolean;
  onHide: () => void;
  onSubmit: (data: User) => void;
  initialData?: User;
}

export default function UserFormModal({
  show,
  onHide,
  onSubmit,
  initialData,
}: Props) {
  console.log(initialData, "initialData");
  const initialValues: User = initialData || {
    name: "",
    email: "",
    age: 0,
    role: "User", // ✅ REQUIRED
    address: {
      city: "",
      pincode: "",
    },
    skills: [], // ✅ REQUIRED
    isActive: true, // ✅ REQUIRED
  };
  console.log(initialValues, "initialValues");

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>User Form</Modal.Title>
      </Modal.Header>

      <Formik
        initialValues={initialValues}
        validationSchema={userSchema}
        onSubmit={(values) => {
          console.log("SUBMIT VALUES:", values);
          onSubmit(values);
          onHide();
        }}
        enableReinitialize
      >
        {({ handleSubmit, values, errors }) => {
          console.log("LIVE VALUES:", values);
          console.log("VALIDATION ERRORS:", errors);

          return (
            <Form onSubmit={handleSubmit}>
              <Modal.Body>
                <TextInput label="Name" name="name" />
                <TextInput label="Email" name="email" />
                <TextInput label="Age" name="age" type="number" />
                <TextInput label="City" name="address.city" />
                <TextInput label="Pincode" name="address.pincode" />
                <SkillsCheckbox />
              </Modal.Body>

              <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>
                  Cancel
                </Button>
                <Button type="submit">Save</Button>
              </Modal.Footer>
            </Form>
          );
        }}
      </Formik>
    </Modal>
  );
}

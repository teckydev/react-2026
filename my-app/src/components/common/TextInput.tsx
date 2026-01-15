import { useField } from 'formik';
import { Form } from 'react-bootstrap';
interface Props {
  label: string;
  name: string;
  type?: string;
}
export default function TextInput({
  label,
  name,
  type = "text"
}: Props) {
  const [field, meta] = useField(name);

  return (
    <Form.Group className="mb-3">
      <Form.Label>{label}</Form.Label>
      <Form.Control
        {...field}
        type={type}
        onChange={(e) =>
          field.onChange({
            target: {
              name: field.name,
              value: type === "number"
                ? Number(e.target.value)
                : e.target.value
            }
          })
        }
      />
      {meta.touched && meta.error && (
        <small className="text-danger">{meta.error}</small>
      )}
    </Form.Group>
  );
}

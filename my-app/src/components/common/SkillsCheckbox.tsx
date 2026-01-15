import { useField } from "formik";
import { Form } from "react-bootstrap";

const SKILLS = ["React", "Angular", "Vue"];

export default function SkillsCheckbox() {
  const [field, meta, helpers] = useField<string[]>("skills");

  const handleChange = (skill: string) => {
    if (field.value.includes(skill)) {
      helpers.setValue(field.value.filter(s => s !== skill));
    } else {
      helpers.setValue([...field.value, skill]);
    }
  };

  return (
    <Form.Group className="mb-3">
      <Form.Label>Skills</Form.Label>

      {SKILLS.map(skill => (
        <Form.Check
          key={skill}
          type="checkbox"
          label={skill}
          checked={field.value.includes(skill)}
          onChange={() => handleChange(skill)}
        />
      ))}

      {meta.touched && meta.error && (
        <small className="text-danger">{meta.error}</small>
      )}
    </Form.Group>
  );
}

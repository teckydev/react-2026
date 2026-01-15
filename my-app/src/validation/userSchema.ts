import * as Yup from "yup";
export const userSchema = Yup.object({
    name:Yup.string().required("Name is required"),
    email: Yup.string()
    .email("Invalid email")
    .required("Email is required"),
age: Yup.number()
    .typeError("Age must be a number")
    .min(18, "Age must be at least 18")
    .required("Age is required"),
  role: Yup.string()
    .required("Role is required"),

  address: Yup.object({
    city: Yup.string().required("City is required"),
    pincode: Yup.string().required("Pincode is required"),
  }),

  skills: Yup.array()
    .min(1, "Select at least one skill"),

  isActive: Yup.boolean()
})
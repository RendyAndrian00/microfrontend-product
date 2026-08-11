import * as Yup from "yup";
import {
  RegexUsername,
  RegexPhoneNumber,
} from "host/formatterField";

export const validationSchema = Yup.object().shape({
  first_name: Yup.string()
    .min(3, "Minimal 3 character")
    .max(50, "Maximal 50 character")
    .required("This field is required"),
  last_name: Yup.string()
    .min(3, "Minimal 3 character")
    .max(50, "Maximal 50 character")
    .required("This field is required"),
  phone_number: Yup.string()
    .matches(RegexPhoneNumber, "Phone number is invalid")
    .required("This field is required"),
  username: Yup.string()
    .matches(RegexUsername, "Must be Lowecase Character")
    .min(8, "Minimal 8 character")
    .max(50, "Maximal 50 character")
    .required("This field is required"),
  email: Yup.string()
    .email("Email is invalid")
    .required("This field is required"),
});

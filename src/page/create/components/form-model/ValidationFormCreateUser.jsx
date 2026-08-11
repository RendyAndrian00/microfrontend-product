import * as Yup from "yup";
import {
  RegexPhoneNumber,
  RegexPassword,
  RegexUsername,
} from "host/formatterField";

export const validationSchemaWithoutCA = Yup.object().shape({
  role: Yup.string().nullable().required("This field is required"),
  first_name: Yup.string()
    .required("This field is required")
    .min(3, "Minimal 3 character")
    .max(50, "Maximal 50 character"),
  last_name: Yup.string()
    .required("This field is required")
    .min(3, "Minimal 3 character")
    .max(50, "Maximal 50 character"),
  phone_number: Yup.string()
    .required("This field is required")
    .matches(RegexPhoneNumber, "Phone number is invalid"),
  username: Yup.string()
    .required("This field is required")
    .matches(RegexUsername, "Must be Lowercase Character")
    .min(8, "Minimal 8 character")
    .max(50, "Maximal 50 character"),
  email: Yup.string()
    .required("This field is required")
    .email("Email is invalids"),
  password: Yup.string()
    .required("This field is required")
    .matches(
      RegexPassword,
      "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character",
    )
    .min(8, "Minimal 8 character")
    .max(50, "Maximal 50 character"),
  confirm_password: Yup.string()
    .required("This field is required")
    .matches(
      RegexPassword,
      "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character",
    )
    .oneOf([Yup.ref("password"), null], "Confirm New Password Don't Match")
    .min(8, "Minimal 8 character")
    .max(50, "Maximal 50 character"),
});

export const validationSchemaWithCA = Yup.object().shape({
  role: Yup.string().nullable().required("This field is required"),
  ca_id: Yup.string().nullable().required("This field is required"),
  first_name: Yup.string()
    .required("This field is required")
    .min(3, "Minimal 3 character")
    .max(50, "Maximal 50 character"),
  last_name: Yup.string()
    .required("This field is required")
    .min(3, "Minimal 3 character")
    .max(50, "Maximal 50 character"),
  phone_number: Yup.string()
    .required("This field is required")
    .matches(RegexPhoneNumber, "Phone number is invalid"),
  username: Yup.string()
    .required("This field is required")
    .matches(RegexUsername, "Must be Lowercase Character")
    .min(8, "Minimal 8 character")
    .max(50, "Maximal 50 character"),
  email: Yup.string()
    .required("This field is required")
    .email("Email is invalids"),
  password: Yup.string()
    .required("This field is required")
    .matches(
      RegexPassword,
      "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character",
    )
    .min(8, "Minimal 8 character")
    .max(50, "Maximal 50 character"),
  confirm_password: Yup.string()
    .required("This field is required")
    .matches(
      RegexPassword,
      "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character",
    )
    .oneOf([Yup.ref("password"), null], "Confirm New Password Don't Match")
    .min(8, "Minimal 8 character")
    .max(50, "Maximal 50 character"),
});

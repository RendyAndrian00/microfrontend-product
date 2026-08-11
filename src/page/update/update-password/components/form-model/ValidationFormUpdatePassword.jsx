import * as Yup from "yup";
import { RegexPassword } from "host/formatterField";

export const validationSchema = Yup.object().shape({
  current_password: Yup.string()
    .matches(
      RegexPassword,
      "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character",
    )
    .min(8, "Minimal 8 character")
    .max(50, "Maximal 50 character")
    .required("This field is required"),
  new_password: Yup.string()
    .matches(
      RegexPassword,
      "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character",
    )
    .min(8, "Minimal 8 character")
    .max(50, "Maximal 50 character")
    .required("This field is required"),
  confirm_new_password: Yup.string()
    .matches(
      RegexPassword,
      "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character",
    )
    .oneOf([Yup.ref("new_password"), null], "Confirm New Password Don't Match")
    .min(8, "Minimal 8 character")
    .max(50, "Maximal 50 character")
    .required("This field is required"),
});

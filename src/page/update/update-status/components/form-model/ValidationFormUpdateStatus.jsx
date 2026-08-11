import * as Yup from "yup";

export const validationSchema = Yup.object().shape({
  new_status: Yup.string().nullable().required("This field is required"),
});

export const initialValues = (dataSelected) => {
  return {
    first_name: dataSelected.first_name ?? "",
    last_name: dataSelected.last_name ?? "",
    phone_number: dataSelected.phone_number,
    username: dataSelected.username,
    email: dataSelected.email,
  };
};

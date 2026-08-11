export const initialValues = (dataSelected) => {
  return {
    current_status: dataSelected.status ?? "",
    new_status: dataSelected.status ?? "",
  };
};

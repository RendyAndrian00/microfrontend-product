/* eslint-disable no-script-url,jsx-a11y/anchor-is-valid */
import { FormatFieldTable } from "host/formatterField";

export const FullnameColumnFormatter = (cellContent, row, rowIndex) => {
  const fullname = `${row.first_name} ${row.last_name}`;
  return FormatFieldTable(fullname);
};

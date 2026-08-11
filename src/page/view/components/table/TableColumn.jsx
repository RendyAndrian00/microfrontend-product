import {
  FormatFieldTable,
  FormatPhoneNumber,
} from "host/formatterField";
import {
  BadgeRole,
  BadgeStatusUser,
} from "host/buttonSearch";
import { ActionsColumnFormatter } from "./ActionsColumnFormatter";
import { FullnameColumnFormatter } from "./FullnameColumnFormatter";

export const columns = (usersUIProps) => [
  {
    dataField: "fullname",
    text: "Full Name",
    classes: "content-table-body-md text-center",
    headerClasses: "text-center bg-default text-white font-weight-bold",
    formatter: FullnameColumnFormatter,
  },
  {
    dataField: "ca_id",
    text: "Institution",
    classes: "content-table-body-md text-center",
    headerClasses: "text-center bg-default text-white font-weight-bold",
    formatter: FormatFieldTable,
  },
  {
    dataField: "username",
    text: "Username",
    classes: "content-table-body-md",
    headerClasses: "bg-default text-white font-weight-bold",
    formatter: FormatFieldTable,
  },

  {
    dataField: "email",
    text: "Email",
    classes: "content-table-body-md",
    headerClasses: "bg-default text-white font-weight-bold",
    formatter: FormatFieldTable,
  },
  {
    dataField: "status",
    text: "Status",
    classes: "content-table-body-sm text-center",
    headerClasses: "text-center bg-default text-white font-weight-bold",
    formatter: BadgeStatusUser,
  },
  {
    dataField: "phone_number",
    text: "Phone Number",
    classes: "content-table-body-md text-center",
    headerClasses: "text-center bg-default text-white font-weight-bold",
    formatter: FormatPhoneNumber,
  },
  {
    dataField: "role_name",
    text: "Role",
    classes: "content-table-body-sm text-center",
    headerClasses: "text-center bg-default text-white font-weight-bold",
    formatter: BadgeRole,
  },
  {
    dataField: "action",
    text: "Actions",
    formatter: ActionsColumnFormatter,
    formatExtraData: {
      setDataSelected: usersUIProps.setDataSelected,
      goToScreenUpdateUser: usersUIProps.goToScreenUpdateUser,
      goToScreenUpdateStatus: usersUIProps.goToScreenUpdateStatus,
      goToScreenUpdatePassword: usersUIProps.goToScreenUpdatePassword,
      goToScreenDeleteSessionUser: usersUIProps.goToScreenDeleteSessionUser,
      goToScreenResetTOTPUser: usersUIProps.goToScreenResetTOTPUser,
    },
    classes: "content-table-body-md text-center",
    headerClasses: "bg-default text-white font-weight-bold text-center",
  },
];

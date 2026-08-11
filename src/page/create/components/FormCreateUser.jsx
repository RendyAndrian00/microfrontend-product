import React, { useState } from "react";
import { Modal } from "react-bootstrap";
import { Formik, Field, Form } from "formik";
import {
  Input,
  InputPassword,
  Select,
} from "host/metronicPagination";
import { ButtonFormDialog } from "host/buttonSearch";
import { Roles } from "host/roleConfig";
import {
  initialValues,
  validationSchemaWithCA,
  validationSchemaWithoutCA,
} from "./form-model";

export function FormCreateUser({
  dropdownRole,
  dropdownInstitution,
  onHide,
  handleCreateUser,
}) {
  const [isModeFormUser, setModeFormUser] = useState(false);

  const handleSelectRole = (event) => {
    const findRole = dropdownRole.DropdownRole.find(
      (filter) => filter.value === event.target.value,
    );
    if (findRole.label?.toUpperCase() === Roles.ROLE_USER.toUpperCase()) {
      setModeFormUser(true);
    } else {
      setModeFormUser(false);
    }
    return event.target.value;
  };

  const handeValidationForm = (isModeUser) => {
    if (isModeUser) {
      return validationSchemaWithCA;
    } else if (!isModeUser) {
      return validationSchemaWithoutCA;
    }
  };

  return (
    <Formik
      enableReinitialize={true}
      initialValues={initialValues}
      validationSchema={handeValidationForm(isModeFormUser)}
      onSubmit={(values, { setSubmitting }) => {
        if (isModeFormUser) {
          handleCreateUser(
            {
              ca_id: values.ca_id,
              first_name: values.first_name,
              last_name: values.last_name,
              phone_number: values.phone_number,
              username: values.username,
              email: values.email,
              password: values.password,
              confirm_password: values.confirm_password,
              role: values.role,
            },
            setSubmitting,
          );
        } else if (!isModeFormUser) {
          handleCreateUser(
            {
              ca_id: "",
              first_name: values.first_name,
              last_name: values.last_name,
              phone_number: values.phone_number,
              username: values.username,
              email: values.email,
              password: values.password,
              confirm_password: values.confirm_password,
              role: values.role,
            },
            setSubmitting,
          );
        }
      }}
    >
      {({ isSubmitting, setFieldValue, handleSubmit }) => (
        <>
          <Modal.Body>
            <Form className="form form-label-right">
              <div className="form-group row">
                <div className={isModeFormUser ? "col-lg-6" : "col-lg-12"}>
                  <Field
                    component={Select}
                    name="role"
                    label="Role"
                    disabled={dropdownRole.isLoading}
                    onChange={(event) =>
                      setFieldValue("role", handleSelectRole(event))
                    }
                  >
                    <option value="" disabled={true}>
                      Choose Role
                    </option>
                    {dropdownRole.DropdownRole.map((item, index) => (
                      <option key={index} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </Field>
                </div>
                <div
                  className="col-lg-6"
                  style={{
                    display: !isModeFormUser && "none",
                  }}
                >
                  <Field
                    component={Select}
                    name="ca_id"
                    label="Institutions"
                    disabled={dropdownInstitution.isLoading}
                  >
                    <option value="" disabled={true}>
                      Choose Institutions
                    </option>
                    {dropdownInstitution.DropdownInstitutions.map(
                      (item, index) => (
                        <option key={index} value={item.value}>
                          {item.label}
                        </option>
                      ),
                    )}
                  </Field>
                </div>
              </div>
              <div className="form-group row">
                <div className="col-lg-6">
                  <Field
                    component={Input}
                    name="first_name"
                    label="Firstname"
                  />
                </div>
                <div className="col-lg-6">
                  <Field component={Input} name="last_name" label="Lastname" />
                </div>
              </div>
              <div className="form-group row">
                <div className="col-lg-12">
                  <Field
                    name="phone_number"
                    label="Phone Number"
                    component={Input}
                  />
                </div>
              </div>
              <div className="form-group row">
                <div className="col-lg-6">
                  <Field component={Input} name="username" label="Username" />
                </div>
                <div className="col-lg-6">
                  <Field component={Input} name="email" label="Email" />
                </div>
              </div>
              <div className="form-group row">
                <div className="col-lg-12">
                  <Field
                    component={InputPassword}
                    withPasswordMeter={true}
                    name="password"
                    label="Password"
                  />
                </div>
              </div>
              <div className="form-group row">
                <div className="col-lg-12">
                  <Field
                    component={InputPassword}
                    withPasswordMeter={true}
                    name="confirm_password"
                    label="Confirm Password"
                  />
                </div>
              </div>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <ButtonFormDialog
              isSubmitting={isSubmitting}
              onClickCancel={onHide}
              onClickSubmit={() => handleSubmit()}
            />
          </Modal.Footer>
        </>
      )}
    </Formik>
  );
}

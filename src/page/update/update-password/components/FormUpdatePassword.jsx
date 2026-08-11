import React from "react";
import { Modal } from "react-bootstrap";
import { Formik, Field, Form } from "formik";
import { InputPassword } from "host/metronicPagination";
import { ButtonFormDialog } from "host/buttonSearch";
import { validationSchema, initialValues } from "./form-model";

export function FormUpdatePassword({ onHide, handleUpdatePassword }) {
  return (
    <Formik
      enableReinitialize={true}
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values, { setSubmitting }) => {
        handleUpdatePassword(values, setSubmitting);
      }}
    >
      {({ isSubmitting, handleSubmit }) => (
        <>
          <Modal.Body>
            <Form className="form form-label-right">
              <div className="form-group row">
                <div className="col-lg-12">
                  <Field
                    component={InputPassword}
                    name="current_password"
                    label="Current Password"
                  />
                </div>
              </div>
              <div className="form-group row">
                <div className="col-lg-12">
                  <Field
                    component={InputPassword}
                    withPasswordMeter={true}
                    name="new_password"
                    label="New Password"
                  />
                </div>
              </div>
              <div className="form-group row">
                <div className="col-lg-12">
                  <Field
                    component={InputPassword}
                    withStrengthMeterOnly={true}
                    name="confirm_new_password"
                    label="Confirm New Password"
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

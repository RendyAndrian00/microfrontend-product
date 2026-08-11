import React from "react";
import { Modal } from "react-bootstrap";
import { Formik, Field, Form } from "formik";
import { Input } from "host/metronicPagination";
import { ButtonFormDialog } from "host/buttonSearch";
import { validationSchema, initialValues } from "./form-model";

export function FormUpdateUser({ dataSelected, onHide, handleUpdateUser }) {
  return (
    <Formik
      enableReinitialize={true}
      initialValues={initialValues(dataSelected)}
      validationSchema={validationSchema}
      onSubmit={(values, { setSubmitting }) => {
        handleUpdateUser(values, setSubmitting);
      }}
    >
      {({ isSubmitting, handleSubmit }) => (
        <>
          <Modal.Body>
            <Form className="form form-label-right">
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

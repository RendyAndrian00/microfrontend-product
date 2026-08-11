import React from "react";
import { Modal } from "react-bootstrap";
import { Formik, Field, Form } from "formik";
import { Select } from "host/metronicPagination";
import {
  ButtonFormDialog,
  BadgeStatusUser,
} from "host/buttonSearch";
import { validationSchema, initialValues } from "./form-model";

export function FormUpdateStatus({ dataSelected, onHide, handleUpdateStatus }) {
  return (
    <Formik
      enableReinitialize={true}
      initialValues={initialValues(dataSelected)}
      validationSchema={validationSchema}
      onSubmit={(values, { setSubmitting }) => {
        handleUpdateStatus(values, setSubmitting);
      }}
    >
      {({ values, isSubmitting, handleSubmit }) => (
        <>
          <Modal.Body>
            <Form className="form form-label-right">
              <div className="form-group row">
                <div className="col-lg-12">
                  <h4 className="text-center m-5">
                    Status : {BadgeStatusUser(values.current_status || "")}
                  </h4>
                  <Field component={Select} name="new_status" label="Status">
                    <option value="" disabled={true}>
                      Choose Status
                    </option>
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="INACTIVE">INACTIVE</option>
                    <option value="BLOCKED">BLOCKED</option>
                  </Field>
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

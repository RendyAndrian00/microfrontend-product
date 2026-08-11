import React, { useMemo } from "react";
import { Formik, Form, Field } from "formik";
import { isEqual } from "lodash";
import {
  SearchInput,
  SelectInstitutions,
  SelectStatusUser,
  SelectRole,
} from "host/searchTable";
import { ButtonFormSearch } from "host/buttonSearch";
import { useUsersUIContext } from "../../../UsersUIContext";

const initialValues = {
  name: "",
  institution: "",
  status: "",
  role: "",
};

const prepareFilter = (queryParams, values, filterActive) => {
  const { name, institution, status, role } = values;
  const newQueryParams = { ...queryParams };
  const filter = {
    paramsName: name ?? "",
    paramsInstitution: institution?.value ?? "",
    paramsStatus: status?.value ?? "",
    paramsRole: role?.value ?? "",
  };
  newQueryParams.filter = filter;
  newQueryParams.isActiveFilter = filterActive;
  return newQueryParams;
};

export function SearchUsers() {
  const usersUIContext = useUsersUIContext();
  const usersUIProps = useMemo(() => {
    return {
      data: usersUIContext.data,
      queryParams: usersUIContext.queryParams,
      setQueryParams: usersUIContext.setQueryParams,
    };
  }, [usersUIContext]);

  const { data, queryParams, setQueryParams } = usersUIProps;
  const { isActiveFilter } = queryParams;
  const { isLoading } = data;

  const applyFilter = (values, filterActive) => {
    const newQueryParams = prepareFilter(queryParams, values, filterActive);
    if (!isEqual(newQueryParams, queryParams)) {
      newQueryParams.pageNumber = 1;
      setQueryParams(newQueryParams);
    }
  };

  const handleApplyFilter = (values) => {
    if (!isActiveFilter) {
      applyFilter(values, true);
    } else {
      applyFilter(initialValues, false);
    }
  };

  return (
    <>
      <Formik
        initialValues={initialValues}
        onSubmit={(values) => {
          handleApplyFilter(values);
        }}
      >
        {({ dirty, handleSubmit }) => (
          <Form
            onSubmit={handleSubmit}
            className="form form-label-right"
            autoComplete="false"
          >
            <div className="form-group row">
              <div className="col-lg-4">
                <div className='info'>
                  <i className='fa fa-user'></i> <div className='showTitle'><b>Name</b> </div>
                </div>
                <Field
                  name="name"
                  component={SearchInput}
                  disabled={isActiveFilter}
                  label="Name"
                />
              </div>
              <div className="col-lg-4">
                <div className='info'>
                  <i className='fa fa-building'></i> <div className='showTitle'><b>Institution</b> </div>
                </div>
                <Field
                  name="institution"
                  component={SelectInstitutions}
                  disabled={isActiveFilter}
                />
              </div>
              <div className="col-lg-4">
                <div className='info'>
                  <i className='fa fa-check'></i> <div className='showTitle'><b>Status User</b> </div>
                </div>
                <Field
                  name="status"
                  component={SelectStatusUser}
                  disabled={isActiveFilter}
                />
              </div>
              <div className="col-lg-4">
                <div className='info'>
                  <i className='fa fa-recycle'></i> <div className='showTitle'><b>Role</b> </div>
                </div>
                <Field
                  name="role"
                  component={SelectRole}
                  disabled={isActiveFilter}
                />
              </div>
            </div>
            <div className="d-flex justify-content-end">
              <ButtonFormSearch
                formikDirty={dirty}
                isLoading={isLoading}
                isActiveFilter={isActiveFilter}
                onClickSubmit={handleSubmit}
              />
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
}

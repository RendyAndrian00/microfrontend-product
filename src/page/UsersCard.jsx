import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { SearchUsers } from "./view/components";
import { Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import { TableUserManagement } from "./view/TableUserManagement";
import { useUsersUIContext } from "./UsersUIContext";

export function UsersCard() {
  // accordion
  const [expanded, setExpanded] = React.useState(false);
  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const usersUIContext = useUsersUIContext();
  const usersUIProps = useMemo(() => {
    return {
      goToScreenCreate: usersUIContext.goToScreenCreate,
    };
  }, [usersUIContext]);

  const { goToScreenCreate } = usersUIProps;

  return (
    <>
      <div className="container mt-4 p-0">
        <div className="row">
          <div className="col-md-8">
            <h3>
              <b>User Management List</b>
              <p className="fontSize12 pt-2">
                This page is used to show user list
              </p>
            </h3>
          </div>
          <div className="col-md-4">
            <button
              type="button"
              className="btn btn-warning floatRight"
              onClick={goToScreenCreate}
            >
              <i className="fa fa-plus-square"></i>
              New User
            </button>
          </div>
        </div>
      </div>
      {/* Accordion */}
      <Accordion expanded={expanded === 'panel1'} onChange={handleChange('panel1')} className="mt-2 rounded">
        <div className="custom-accordion rounded">
        <AccordionSummary
          expandIcon={<i className="fa fa-angle-down text-white"></i> }
          aria-controls="panel1bh-content"
          id="panel1bh-header"
        >
          <i className="fa fa-file-alt font-title text-white pr-3"></i> 
          Filter User List
        </AccordionSummary>
        </div>
        <AccordionDetails className="mt-0">
          {/* <CardBody className="p-0 m-0"> */}
            <SearchUsers />
          {/* </CardBody> */}
        </AccordionDetails>
      </Accordion>
      <div className="card container mt-4 p-0 shadow">
        {/* <div className="card-body"> */}
            <TableUserManagement />
          {/* <pre>{JSON.stringify(data, null, 2)}</pre>{" "} */}
        {/* </div> */}
      </div>
    </>
  );
}
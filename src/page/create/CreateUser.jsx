import React, { useMemo, useEffect } from "react";
import { Modal } from "react-bootstrap";
import { createUserURL } from "host/storeActionUserManagement";
import { useUsersUIContext } from "../UsersUIContext";
import { FormCreateUser } from "./components/FormCreateUser";
//REDUX
import { useDispatch, useSelector, shallowEqual } from "react-redux";

export function CreateUser({ showDialog, setNotify, onHide }) {
  const usersUIContext = useUsersUIContext();
  const usersUIProps = useMemo(() => {
    return {
      handleResetData: usersUIContext.handleResetData,
    };
  }, [usersUIContext]);

  const { handleResetData } = usersUIProps;

  const { dropdownRole, dropdownInstitution } = useSelector(
    (state) => ({
      dropdownRole: state.DropdownRole,
      dropdownInstitution: state.DropdownInstitutions,
    }),
    shallowEqual,
  );
  const dispatch = useDispatch();

  useEffect(() => {
    let mounted = true;
    async function loadAction() {
      const { getDropdownRolePayload, getDropdownInstitutionsPayload } =
        await import("host/storeReference");

      if (!mounted) return;

      dispatch(getDropdownRolePayload());
      dispatch(getDropdownInstitutionsPayload());
    }

    loadAction();

    return () => {
      mounted = false;
    };
  }, [dispatch]);

  const handleCreateUser = (values, setSubmitting) => {
    createUserURL(values)
      .then((response) => {
        setSubmitting(false);
        setNotify({
          isOpen: true,
          message: response.data.message,
          type: "success",
        });
        handleResetData();
        onHide();
      })
      .catch((error) => {
        setSubmitting(false);
        if (error.response) {
          setNotify({
            isOpen: true,
            message: error.response.data.message,
            type: "error",
          });
        } else {
          setNotify({
            isOpen: true,
            message: error.message,
            type: "error",
          });
        }
        handleResetData();
        onHide();
      });
  };
  return (
    <Modal
      size="md"
      show={showDialog}
      onHide={onHide}
      animation={true}
      backdrop="static"
      keyboard={false}
      centered={true}
    >
      <Modal.Header closeButton className="bg-default">
        <Modal.Title style={{color:'#fff'}}><i className="fa fa-user"></i> New User</Modal.Title>
      </Modal.Header>
      <FormCreateUser
        dropdownRole={dropdownRole}
        dropdownInstitution={dropdownInstitution}
        onHide={onHide}
        handleCreateUser={handleCreateUser}
      />
    </Modal>
  );
}

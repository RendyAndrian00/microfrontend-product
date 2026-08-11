import React, { useMemo, useEffect } from "react";
import { Modal } from "react-bootstrap";
import { updateUserURL } from "host/storeActionUserManagement";
import { useUsersUIContext } from "../../UsersUIContext";
import { FormUpdateUser } from "./components/FormUpdateUser";
import { AESDecryptURL } from "host/cryptoDecrypt";

export function UpdateUser({ showDialog, id, setNotify, onHide }) {

  const decrypt_params = AESDecryptURL(id);
  const usersUIContext = useUsersUIContext();
  const usersUIProps = useMemo(() => {
    return {
      dataSelected: usersUIContext.dataSelected,
      handleResetData: usersUIContext.handleResetData,
    };
  }, [usersUIContext]);

  const { dataSelected, handleResetData } = usersUIProps;

  useEffect(() => {
    if (showDialog && decrypt_params !== dataSelected.user_id) {
      onHide();
    }
  }, [showDialog, decrypt_params, dataSelected, onHide]);

  const handleUpdateUser = async (values, setSubmitting) => {
    await updateUserURL(decrypt_params, values)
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
      <Modal.Header className="bg-default" closeButton>
        <Modal.Title  className="text-white">Update Profile User</Modal.Title>
      </Modal.Header>
      <FormUpdateUser
        dataSelected={dataSelected}
        onHide={onHide}
        handleUpdateUser={handleUpdateUser}
      />
    </Modal>
  );
}

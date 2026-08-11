import React, { useEffect, useMemo } from "react";
import { Modal } from "react-bootstrap";
import { updatePasswordUserURL } from "host/storeActionUserManagement";
import { useUsersUIContext } from "../../UsersUIContext";
import { FormUpdatePassword } from "./components/FormUpdatePassword";
import { AESDecryptURL } from "host/cryptoDecrypt";

export function UpdatePassword({ showDialog, id, setNotify, onHide }) {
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

  const handleUpdatePassword = async (values, setSubmitting) => {
    await updatePasswordUserURL(decrypt_params, values)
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
        <Modal.Title className="text-white">Edit Password User</Modal.Title>
      </Modal.Header>
      <FormUpdatePassword
        onHide={onHide}
        handleUpdatePassword={handleUpdatePassword}
      />
    </Modal>
  );
}

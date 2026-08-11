import React, { useMemo, useEffect } from "react";
import { Modal } from "react-bootstrap";
import { updateStatusUserURL } from "host/storeActionUserManagement";
import { useUsersUIContext } from "../../UsersUIContext";
import { FormUpdateStatus } from "./components/FormUpdateStatus";
import { AESDecryptURL } from "host/cryptoDecrypt";

export function UpdateStatus({ showDialog, id, setNotify, onHide }) {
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

  const handleUpdateStatus = async (values, setSubmitting) => {
    await updateStatusUserURL(decrypt_params, values)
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
        <Modal.Title className="text-white">Update Status User</Modal.Title>
      </Modal.Header>
      <FormUpdateStatus
        dataSelected={dataSelected}
        onHide={onHide}
        handleUpdateStatus={handleUpdateStatus}
      />
    </Modal>
  );
}

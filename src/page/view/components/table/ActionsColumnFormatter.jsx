/* eslint-disable no-script-url,jsx-a11y/anchor-is-valid */
import React from "react";
import { OverlayTrigger, Tooltip } from "react-bootstrap";
import { AESEncryptURL } from "host/cryptoEncrypt";


export const ActionsColumnFormatter = (
  cellContent,
  row,
  rowIndex,
  {
    setDataSelected,
    goToScreenUpdateUser,
    goToScreenUpdateStatus,
    goToScreenUpdatePassword,
    // goToScreenDeleteSessionUser,
    goToScreenResetTOTPUser,
  }
) => {
  const handleUpdateUsers = (current_row) => {
    goToScreenUpdateUser(AESEncryptURL(current_row.user_id));
    setDataSelected(current_row);
  };

  const handleUpdateStatus = (current_row) => {
    goToScreenUpdateStatus(AESEncryptURL(current_row.user_id));
    setDataSelected(current_row);
  };

  const handleUpdatePassword = (current_row) => {
    goToScreenUpdatePassword(AESEncryptURL(current_row.user_id));
    setDataSelected(current_row);
  };

  const handleResetTotp = (current_row) => {
    // goToScreenResetTOTPUser(AESEncryptURL(current_row.user_id));
    setDataSelected(current_row);
  };
  // const { HOSTNAME, LOGIN_OTP_BASE } = domainConfig;

  // const handleDeleteSessionUser = (current_row) => {
  //   goToScreenDeleteSessionUser(AESEncryptURL(current_row.user_id));
  //   setDataSelected(current_row);
  // };

  return (
    <>
      {/* Profile User */}
      <OverlayTrigger overlay={<Tooltip>Profile User</Tooltip>}>
        <button
          className="btn btn-icon btn-primary btn-hover-light btn-sm"
          onClick={() => handleUpdateUsers(row)}
        >
          <i className="fa fa-user" style={{ fontSize: 10 }}></i>
        </button>
      </OverlayTrigger>

      {/* Status User */}
      <OverlayTrigger overlay={<Tooltip>Status User</Tooltip>}>
        <button
          className="btn btn-icon btn-success btn-hover-light btn-sm mx-1"
          onClick={() => handleUpdateStatus(row)}
        >
          <i className="fa fa-check" style={{ fontSize: 10 }}></i>
        </button>
      </OverlayTrigger>

      {/* Password User */}
      <OverlayTrigger overlay={<Tooltip>Password User</Tooltip>}>
        <button
          className="btn btn-icon btn-danger btn-hover-light btn-sm mx-1"
          onClick={() => handleUpdatePassword(row)}
        >
          <i className="fa fa-lock" style={{ fontSize: 10 }}></i>
        </button>
      </OverlayTrigger>

      {/* Delete Session User */}
      {/* <OverlayTrigger overlay={<Tooltip>Delete Session</Tooltip>}>
        <button
          className="btn btn-icon btn-warning btn-hover-light btn-sm mx-1"
          onClick={() => handleDeleteSessionUser(row)}
        >
          <i className="fa fa-key" style={{ fontSize: 10 }}></i>
        </button>
      </OverlayTrigger> */}

      {/* <OverlayTrigger overlay={<Tooltip>Edit</Tooltip>}>
        <Dropdown className="dropdown-inline" alignRight>
          <Dropdown.Toggle
            id="dropdown-toggle-top"
            className="btn btn-icon btn-light btn-hover-warning btn-sm px-7"
          >
            <span className="svg-icon svg-icon-md svg-icon-warning">
              <SVG
                src={toAbsoluteUrl("/media/svg/icons/Communication/Write.svg")}
              />
            </span>
          </Dropdown.Toggle>
          <Dropdown.Menu className="dropdown-menu dropdown-menu-sm dropdown-menu-right">
            <ul className="navi navi-hover">
              <li className="navi-item">
                <a className="navi-link" onClick={() => handleUpdateUsers(row)}>
                  <span className="navi-text text-left">Profile User</span>
                </a>
              </li>
              <li className="navi-separator opacity-70"></li>
              <li className="navi-item">
                <a
                  className="navi-link"
                  onClick={() => handleUpdateStatus(row)}
                >
                  <span className="navi-text text-left">Status User</span>
                </a>
              </li>
              <li className="navi-separator opacity-70"></li>
              <li className="navi-item">
                <a
                  className="navi-link"
                  onClick={() => handleUpdatePassword(row)}
                >
                  <span className="navi-text text-left">Password User</span>
                </a>
              </li>
            </ul>
          </Dropdown.Menu>
        </Dropdown>
      </OverlayTrigger> */}
    </>
  );
};

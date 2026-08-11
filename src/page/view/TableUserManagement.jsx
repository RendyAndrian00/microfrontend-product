/* eslint-disable no-script-url,jsx-a11y/anchor-is-valid,jsx-a11y/role-supports-aria-props */
import React, { useMemo } from "react";
import BootstrapTable from "react-bootstrap-table-next";
import paginationFactory, {
  PaginationProvider,
} from "react-bootstrap-table2-paginator";
import { Pagination } from "host/metronicPagination";
import { getHandlerTableChange } from "host/metronicHelpers";
import { NoDataIndicator } from "host/noDataIndicator";
import { sizePerPageList } from "host/UIHelpers";
import { useUsersUIContext } from "../UsersUIContext";
import { columns } from "./components";

import { PaginationListStandalone } from 'react-bootstrap-table2-paginator';

export function TableUserManagement() {
  const usersUIContext = useUsersUIContext();
  const usersUIProps = useMemo(() => {
    return {
      data: usersUIContext.data,
      setQueryParams: usersUIContext.setQueryParams,
      setDataSelected: usersUIContext.setDataSelected,
      goToScreenUpdateStatus: usersUIContext.goToScreenUpdateStatus,
      goToScreenUpdatePassword: usersUIContext.goToScreenUpdatePassword,
      goToScreenUpdateUser: usersUIContext.goToScreenUpdateUser,
    };
  }, [usersUIContext]);
  const { data, setQueryParams } = usersUIProps;

  const {
    TotalData,
    TotalPage,
    CurrentLimit,
    CurrentPage,
    isLoading,
    DataUserManagement,
  } = data;

  const paginationOptions = {
    custom: true,
    totalSize: TotalData,
    totalPage: TotalPage,
    sizePerPageList: sizePerPageList,
    sizePerPage: CurrentLimit,
    page: CurrentPage,
    paginationSize: 3,
  };

  return (
     <>
    <PaginationProvider pagination={paginationFactory(paginationOptions)}>
      {({ paginationProps, paginationTableProps }) => {
        return (
          <Pagination isLoading={isLoading} paginationProps={paginationProps}>
            <BootstrapTable
              wrapperClasses="table-responsive"
              bordered={false}
              classes="table table-head-custom table-vertical-center table-striped"
              bootstrap4
              remote
              keyField="user_id"
              data={DataUserManagement}
              columns={columns(usersUIProps)}
              onTableChange={getHandlerTableChange(setQueryParams)}
              noDataIndication={
                <NoDataIndicator
                  isLoading={isLoading}
                  data={DataUserManagement}
                />
              }
              {...paginationTableProps}
            />
          </Pagination>
        );
      }}
    </PaginationProvider>
    </>
  );
}

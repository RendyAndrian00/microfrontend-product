import React, { useState } from "react";
import { Route, useHistory } from "react-router-dom";
import { ContentRouteAdmin } from "host/roleAccess";
import { UsersUIProvider } from "./UsersUIContext";
//MENU
import  { UsersCard }  from "./UsersCard";
import { CreateUser } from "./create/CreateUser";
import { Notification } from "host/notificationToast";
import { UpdateStatus } from "./update/update-status/UpdateStatus";
import { UpdatePassword } from "./update/update-password/UpdatePassword";
import { UpdateUser } from "./update/update-user/UpdateUser";

export function UsersPage() {
  const history = useHistory();
  const [notify, setNotify] = useState({
    isOpen: false,
    message: "",
    type: "",
  });
  const dataUsersUIEvents = {
    goToScreenUsers: () => {
      history.push(`/operational/monitoring/network`);
    },
    goToScreenCreate: () => {
      history.push(`/operational/monitoring/network/create`);
    },
    goToScreenUpdateStatus: (id) => {
      history.push(`/operational/monitoring/network/${id}/update-status`);
    },
    goToScreenUpdatePassword: (id) => {
      history.push(`/operational/monitoring/network/${id}/update-password`);
    },
    goToScreenUpdateUser: (id) => {
      history.push(`/operational/monitoring/network/${id}/update-user`);
    },
  };
  return (
    <UsersUIProvider dataUsersUIEvents={dataUsersUIEvents}>
      <Route path="/operational/monitoring/network/create">
        {({ history, match }) => (
          <ContentRouteAdmin>
            <CreateUser
              showDialog={match != null}
              setNotify={setNotify}
              onHide={() => {
                history.push("/operational/monitoring/network");
              }}
            />
          </ContentRouteAdmin>
        )}
      </Route>
       <Route path="/operational/monitoring/network/:id/update-status">
        {({ history, match }) => (
          <ContentRouteAdmin>
            <UpdateStatus
              showDialog={match != null}
              id={match && match.params.id}
              setNotify={setNotify}
              onHide={() => {
                history.push("/operational/monitoring/network");
              }}
            />
          </ContentRouteAdmin>
        )}
      </Route>
      <Route path="/operational/monitoring/network/:id/update-user">
        {({ history, match }) => (
          <ContentRouteAdmin>
            <UpdateUser
              showDialog={match != null}
              id={match && match.params.id}
              setNotify={setNotify}
              onHide={() => {
                history.push("/operational/monitoring/network");
              }}
            />
          </ContentRouteAdmin>
        )}
      </Route>
      <Route path="/operational/monitoring/network/:id/update-password">
        {({ history, match }) => (
          <ContentRouteAdmin>
            <UpdatePassword
              showDialog={match != null}
              id={match && match.params.id}
              setNotify={setNotify}
              onHide={() => {
                history.push("/operational/monitoring/network");
              }}
            />
          </ContentRouteAdmin>
        )}
      </Route>
      <UsersCard />
      <Notification notify={notify} setNotify={setNotify} />
    </UsersUIProvider>
  );
}

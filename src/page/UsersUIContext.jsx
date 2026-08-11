import React, {
  useState,
  createContext,
  useContext,
  useEffect,
  useCallback,
} from "react";
import { isEqual, isFunction } from "lodash";
import { initialFilter } from "./UsersUIHelpers";
//REDUX
import { useDispatch, useSelector, shallowEqual } from "react-redux";

const UsersUIContext = createContext();

export const useUsersUIContext = () => {
  return useContext(UsersUIContext);
};

export const UsersUIConsumer = UsersUIContext.Consumer;

export function UsersUIProvider({ dataUsersUIEvents, children }) {
  const [dataSelected, setDataSelected] = useState([]);
  const [queryParams, setQueryParamsBase] = useState(initialFilter);
   const dispatch = useDispatch();

  const data = useSelector((state) => state.DataUserManagement, shallowEqual);

  useEffect(() => {
    let mounted = true;
    async function loadAction() {
      const { getDataUserManagementPayload } =
        await import("host/storeUserManagement");

      if (!mounted) return;

      dispatch(getDataUserManagementPayload(queryParams));
    }

    loadAction();

    return () => {
      mounted = false;
    };
  }, [queryParams,dispatch]);

  const setQueryParams = useCallback((nextQueryParams) => {
    setQueryParamsBase((prevQueryParams) => {
      if (isFunction(nextQueryParams)) {
        nextQueryParams = nextQueryParams(prevQueryParams);
      }
      if (isEqual(prevQueryParams, nextQueryParams)) {
        return prevQueryParams;
      }
      return nextQueryParams;
    });
  }, []);

  const handleResetData = async () => {
    setQueryParamsBase(initialFilter);
    const { getDataUserManagementPayload } =
    await import("host/storeUserManagement");

  dispatch(getDataUserManagementPayload(initialFilter));
  };

  const value = {
    data,
    queryParams,
    dataSelected,
    setQueryParams,
    setDataSelected,
    setQueryParamsBase,
    handleResetData,
    goToScreenUsers: dataUsersUIEvents.goToScreenUsers,
    goToScreenCreate: dataUsersUIEvents.goToScreenCreate,
    goToScreenUpdateStatus: dataUsersUIEvents.goToScreenUpdateStatus,
    goToScreenUpdatePassword: dataUsersUIEvents.goToScreenUpdatePassword,
    goToScreenUpdateUser: dataUsersUIEvents.goToScreenUpdateUser,
  };
  return (
    <UsersUIContext.Provider value={value}>{children}</UsersUIContext.Provider>
  );
}

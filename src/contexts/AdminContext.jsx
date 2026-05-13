import { notification } from "antd";
import { createContext } from "react";

export const AdminContext = createContext();

const AdminProvider = ({ children }) => {
    const [api, contextHolder] = notification.useNotification({
        placement: "topRight"
    });
    return (
        <AdminContext.Provider value={{ api }}>
            {contextHolder}
            {children}
        </AdminContext.Provider>
    );
}

export default AdminProvider;
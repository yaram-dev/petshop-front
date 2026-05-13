import { Outlet } from "react-router";
import Menu from "../components/Menu";
import Header from "../components/Header";

const AdminLayout = () => {
    return ( 
        <div className=" bg-areia h-dvh flex flex-col">
            <Header />
            <div className="grow overflow-auto p-4">
                <Outlet />
            </div>
            <Menu />
        </div>
     );
}
 
export default AdminLayout;
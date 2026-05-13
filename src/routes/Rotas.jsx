import { BrowserRouter, Route, Routes } from "react-router";
import Painel from "../pages/admin/Painel";
import Usuarios from "../pages/admin/Usuarios";
import Login from "../pages/auth/Login";
import AdminLayout from "../layouts/AdminLayout";
import Concorrentes from "../pages/admin/Concorrentes";
import Produtos from "../pages/admin/Produtos";
import Missoes from "../pages/admin/Missoes";   
import RotasProtegidas from "./RotasProtegidas";
import NotFound from "../pages/Notfound";

const Rotas = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/admin" element={<RotasProtegidas><AdminLayout /></RotasProtegidas>} >
                    <Route index element={<Painel />} />
                    <Route path="/admin/usuarios" element={<Usuarios />} />
                    <Route path="/admin/concorrentes" element={<Concorrentes />} />
                    <Route path="/admin/produtos" element={<Produtos />} />
                    <Route path="/admin/missoes" element={<Missoes />} />

                </Route>
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}

export default Rotas;
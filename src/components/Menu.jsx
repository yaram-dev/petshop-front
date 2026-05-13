import { NavLink } from "react-router";
import { LuHouse, LuListTodo, LuShoppingCart, LuStore, LuUser } from "react-icons/lu";

const Menu = () => {
    return (
        <div className="p-4">

            <nav className='bg-roxo text-white flex *:flex-1 *:[&.active]:text-vermelho items-center *:flex *:flex-col *:items-center px-5 py-2 rounded-4xl'>

                <NavLink className='group' end to="/admin"><LuHouse /><span className="hidden group-[&.active]:block">Painel</span></NavLink>

                <NavLink className='group' end to="/admin/usuarios"><LuUser /><span className="hidden group-[&.active]:block">Usuários</span></NavLink>

                <NavLink className='group' end to="/admin/concorrentes"><LuStore /><span className="hidden group-[&.active]:block">Concorrentes</span></NavLink>

                <NavLink className='group' end to="/admin/missoes"><LuListTodo /><span className="hidden group-[&.active]:block">Missões</span></NavLink>

                <NavLink className='group' end to="/admin/produtos"><LuShoppingCart /><span className="hidden group-[&.active]:block">Produtos</span></NavLink>

            </nav>
        </div>
    );
}

export default Menu;
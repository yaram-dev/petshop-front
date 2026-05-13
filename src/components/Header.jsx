import logo from '../assets/logo.png';
import perfil from '../assets/yara.jpg';


const Header = () => {
    return ( <div className='flex justify-between p-4'>
        <img className = 'h-10 mix-blend-multiply'src={logo} alt="Logo" />
        <img className='h-10 w-10 object-cover rounded-full' src={perfil} alt="Perfil" />
    </div> );
}
 
export default Header;
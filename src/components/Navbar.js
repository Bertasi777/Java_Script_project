import home from "../assets/home.svg";
import user from "../assets/user.svg";
import menu from "../assets/menu-burger.svg";
import logo from "../assets/logo-horizontal.svg"
import "../styles/Navbar.css"

function Navbar (){
    return (
            <header className=" bg-[#004B9B] p-[10px] flex flex-row gap-[10px]">
                <img className="Logo" src={logo} width="156" height="50.51"/>
                <nav className="border-[1px] border-white"> 
                Trem
                </nav>
            </header>
    )

}

export default Navbar;
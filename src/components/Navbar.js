import home from "../assets/home.svg";
import user from "../assets/user.svg";
import menu from "../assets/menu-burger.svg";
import logo from "../assets/logo-horizontal.svg"
import "../styles/Navbar.css"

function Navbar (){
    return (
        <section className=" Nav">
            <header>
                <img className="Logo" src={logo} width="156" height="50.51"/>
            </header>
            <nav> 
            
            </nav>
        </section>
    )

}

export default Navbar;
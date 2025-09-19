import "./Header.css";
import SidebarMenu from "../SidebarMenu/SidebarMenu"; // Importera din nya meny
import { useWindowWidth } from "../useWindowWidth";
import DesktopMenu from "../DesktopMenu/DesktopMenu";
import HeaderText from "./HeaderText";

function Header() {
  const width = useWindowWidth();
  console.log("window width:", width);
  return (
    <div className="header-container">
      <nav className="navbar">
        {width > 700 ? <DesktopMenu /> : <SidebarMenu />}
      </nav>
      <div className="front-text">
        <HeaderText />
      </div>
    </div>
  );
}

export default Header;

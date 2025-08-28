import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <nav>
      <ul>
        <li>
          <NavLink to="/" activeclassname="active">Home</NavLink>
        </li>
        <li>
          <NavLink to="/about" activeclassname="active">About</NavLink>
        </li>
        <li>
          <NavLink to="/contact/Contact" activeclassname="active">Contact</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Header;

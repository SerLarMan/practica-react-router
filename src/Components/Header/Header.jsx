import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <nav>
      <ul>
        <li>
          <NavLink to="/" activeClassName="active">Home</NavLink>
        </li>
        <li>
          <NavLink to="/about" activeClassName="active">About</NavLink>
        </li>
        <li>
          <NavLink to="/contact/:title" activeClassName="active">Contact</NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Header;

import { NavLink } from "react-router-dom";
import { navigation } from "../../../data/navigation";

const NavLinks = () => {
  return (
    <ul className="flex items-center gap-10">
      {navigation.map((item) => (
        <li key={item.path}>
          <NavLink to={item.path}
            className={({ isActive }) =>
              `relative text-sm uppercase tracking-wider transition duration-300 ${
                isActive
                  ? "text-primary"
                  : "text-white hover:text-primary"
              }`
            }
          >
            {item.name}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default NavLinks;
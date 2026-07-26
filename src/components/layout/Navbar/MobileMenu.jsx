import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import { navigation } from "../../../data/navigation";

const MobileMenu = ({ open, setOpen }) => {
  return (
    <div
      className={`fixed top-0 right-0 z-50 h-screen w-72 bg-background transition-transform duration-300 ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex justify-end p-6">
        <button onClick={() => setOpen(false)}>
          <X className="text-white" />
        </button>
      </div>

      <div className="flex flex-col gap-8 px-8 pt-10">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "text-primary text-lg"
                : "text-white text-lg hover:text-primary"
            }
          >
            {item.name}
          </NavLink>
        ))}

        <button className="mt-6 rounded-xl bg-primary px-6 py-3 font-semibold text-black transition hover:scale-105">
          Book Table
        </button>
      </div>
    </div>
  );
};

export default MobileMenu;
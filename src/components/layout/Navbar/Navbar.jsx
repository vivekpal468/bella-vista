import { useEffect, useState } from "react";
import { Menu } from "lucide-react";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/90 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Logo />

            <div className="hidden lg:flex items-center gap-10">
              <NavLinks />
            </div>

            <div className="hidden lg:block">
              <button className="bg-primary text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
                Book Table
              </button>
            </div>

            <button
              onClick={() => setOpen(true)}
              className="lg:hidden text-white"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>

        <MobileMenu open={open} setOpen={setOpen} />
      </header>
    </>
  );
};

export default Navbar;

import { UtensilsCrossed } from "lucide-react";
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-black">
        <UtensilsCrossed size={22} />
      </div>

      <div>
        <h1 className="font-heading text-2xl font-bold text-white">
          Bella Vista
        </h1>

        <p className="text-xs tracking-[3px] uppercase text-primary">
          Restaurant
        </p>
      </div>
    </Link>
  );
};

export default Logo;
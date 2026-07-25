import clsx from "clsx";

const Button = ({
  children,
  variant = "primary",
  className,
  ...props
}) => {
  return (
    <button
      className={clsx(
        "rounded-full px-6 py-3 font-medium transition-all duration-300",
        variant === "primary" &&
          "bg-amber-500 hover:bg-amber-600 text-white",

        variant === "secondary" &&
          "border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white",

        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
import React from "react";

const Button = ({
  text,
  onClick,
  variant = "primary",
  size = "md",
  children,
}) => {
  let baseClass = "px-6 py-3 rounded-lg font-medium transition ";

  let variantClass =
    variant === "primary"
      ? "bg-custom-primary text-white hover:opacity-90"
      : variant === "secondary"
      ? "bg-custom-secondary text-white hover:opacity-90"
      : "bg-gray-500 text-white hover:opacity-80";

  let sizeClass =
    size === "sm" ? "text-sm" : size === "lg" ? "text-lg" : "text-base";

  return (
    <button
      onClick={onClick}
      className={`${baseClass} ${variantClass} ${sizeClass} flex items-center gap-2`}
    >
      {text} {children}
    </button>
  );
};

export default Button;

import React from "react";
import { ButtonProps } from "../types";
import "./button.css";

const Button: React.FC<ButtonProps> = ({
  size = "medium",
  className = "",
  children = "",
  onClick,
}) => {
  const buttonClasses = `wd-button wd-button-${size} ${className}`;

  return (
    <button type="button" onClick={onClick} className={buttonClasses}>
      {children}
    </button>
  );
};

export default Button;

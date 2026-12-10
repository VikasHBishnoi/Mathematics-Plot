import React from "react";
import "./Button.scss";
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  bgClassName?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  bgClassName = "",
  icon,
  children,
  ...rest
}) => {
  return (
    <button className={`focus:outline-none ${bgClassName}`} {...rest}>
      {icon}
      {children}
    </button>
  );
};

export default Button;

import type { ButtonHTMLAttributes } from "react";

type ButtonProps = {
  text: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({ text, className, ...props }: ButtonProps) => {
  return (
    <button
      className={` px-4 py-2 rounded-md w-full font-bold  transition-all duration-300 cursor-pointer uppercase ${className ?? ""}`}
      {...props}
    >
      {text}
    </button>
  );
};

export default Button;

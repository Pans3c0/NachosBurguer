"use client";
import { ComponentProps } from "react";

type Props = ComponentProps<"button">;

export default function Button({ children, className, ...props }: Props) {
  const baseStyles =
    "w-full p-3 rounded-[5px] text-center font-bold transition-colors disabled:opacity-50 " +
    "bg-yellow-400 text-[#2D1810] " +
    "hover:bg-yellow-500";
  return (
    <button className={`${baseStyles} ${className || ""}`} {...props}>
      {children}
    </button>
  );
}

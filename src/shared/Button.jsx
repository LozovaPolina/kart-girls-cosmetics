import Link from "next/link";
import React from "react";

function Button({
  variant = "black",
  style = "",
  rounded = true,
  children,
  href = "#",
}) {
  const varints = {
    black: ` ${
      rounded ? "buy-btn2 hover-btn3" : "primary-btn1 style-2 hover-btn3"
    }`,
    white: "buy-btn hover-btn4",
  };
  return (
    <Link legacyBehavior href={href}>
      <a className={`${varints[variant]} ${style}`}>{children}</a>
    </Link>
  );
}

export default Button;

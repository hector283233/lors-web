import { Link } from "react-router";

const base =
  "inline-flex h-12 items-center justify-center gap-2 rounded-[10px] px-6 text-[15px] font-semibold transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "bg-brand-dark text-white hover:bg-brand-darker",
  secondary: "border border-line-strong text-ink hover:bg-white",
  light: "bg-white text-ink hover:bg-ice",
};

// Use buttonClass() to style plain <a> links (downloads, phone numbers) like buttons
export function buttonClass(variant = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

export function Button({ variant = "primary", className = "", type = "button", ...props }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}

export function ButtonLink({ variant = "primary", className = "", ...props }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}
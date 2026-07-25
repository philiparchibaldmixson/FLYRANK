import Link from "next/link";

// Single source of truth for the booking link.
// Every CTA in the app renders through this component —
// change the URL once here, it updates everywhere.
const CALENDLY_URL = "https://calendly.com/philiparchibaldmixson/30min";

type CTAButtonProps = {
  variant?: "primary" | "ghost";
  size?: "sm" | "lg";
  className?: string;
};

export default function CTAButton({
  variant = "primary",
  size = "lg",
  className = "",
}: CTAButtonProps) {
  const base =
    "inline-flex items-center justify-center font-heading font-semibold transition-colors";

  const sizes = {
    sm: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const variants = {
    primary: "bg-ink text-bg hover:bg-accent",
    ghost:
      "border border-ink text-ink hover:border-accent hover:text-accent",
  };

  return (
    <Link
      href={CALENDLY_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      Book a Discovery Call
    </Link>
  );
}

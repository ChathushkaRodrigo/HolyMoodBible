"use client";

export default function ShinyText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`bg-clip-text text-transparent animate-shine ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(90deg, #436558 0%, #7DA192 25%, #FFFFFF 50%, #7DA192 75%, #436558 100%)",
        backgroundSize: "200% 100%",
      }}
    >
      {children}
    </span>
  );
}

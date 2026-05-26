"use client";

export default function Aurora({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full opacity-60 blur-3xl animate-aurora"
        style={{ background: "radial-gradient(circle at 30% 30%, #A9CFBE 0%, transparent 60%)" }}
      />
      <div
        className="absolute top-1/3 -right-32 h-[600px] w-[600px] rounded-full opacity-50 blur-3xl animate-aurora"
        style={{
          background: "radial-gradient(circle at 60% 40%, #F5EFDF 0%, transparent 60%)",
          animationDelay: "-4s",
        }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[440px] w-[440px] rounded-full opacity-40 blur-3xl animate-aurora"
        style={{
          background: "radial-gradient(circle, #C8E7FB 0%, transparent 60%)",
          animationDelay: "-8s",
        }}
      />
    </div>
  );
}

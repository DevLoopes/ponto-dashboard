export default function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-[#1F232B] rounded-xl border border-[#2A2F38] shadow-deep ${className ?? ""}`}>
      {children}
    </div>
  );
}

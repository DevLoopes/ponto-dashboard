export default function PageContainer({ children }: { children: React.ReactNode }) {
  return <div className="max-w-[1400px] mx-auto flex flex-col gap-6">{children}</div>;
}

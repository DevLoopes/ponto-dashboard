interface Props {
  label: string;
  children: React.ReactNode;
}

export default function Tooltip({ label, children }: Props) {
  return (
    <div className="relative group inline-flex">
      {children}
      <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#12151A] px-3 py-1 text-xs text-gray-200 opacity-0 transition group-hover:opacity-100">
        {label}
      </div>
    </div>
  );
}

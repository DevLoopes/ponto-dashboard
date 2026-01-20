"use client";

interface Props {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ open, title, onClose, children }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-[360px] bg-[#1F232B] rounded-xl border border-[#2A2F38] shadow-deep">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#2A2F38]">
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-white transition"
          >
            x
          </button>
        </div>
        <div className="p-4 text-sm text-gray-300">{children}</div>
      </div>
    </div>
  );
}

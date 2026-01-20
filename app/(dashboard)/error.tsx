"use client";

import { useEffect } from "react";

export default function Error({ error }: { error: Error }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center h-[70vh] text-gray-300 gap-2">
      <h2 className="text-lg font-semibold">Falha ao carregar</h2>
      <p className="text-sm text-gray-400">Tente recarregar em instantes.</p>
    </div>
  );
}

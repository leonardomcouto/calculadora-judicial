"use client";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

export function CodigoRecuperacao() {
  const {
    calculo
  } = useCalculoForm();

  if (!calculo.codigo) {
    return null;
  }

  return (
    <div
      className="
        border
        rounded
        bg-green-50
        p-4
      "
    >
      <div
        className="
          text-sm
          text-gray-500
        "
      >
        Código de Recuperação
      </div>

      <div
        className="
          text-2xl
          font-bold
          tracking-widest
        "
      >
        {calculo.codigo}
      </div>
    </div>
  );
}
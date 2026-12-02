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
    <section
      className="
        border
        rounded
        p-4
        bg-green-50
      "
    >
      <h2
        className="
          text-lg
          font-bold
          mb-2
        "
      >
        Código de Recuperação
      </h2>

      <div
        className="
          text-2xl
          font-bold
          tracking-widest
        "
      >
        {calculo.codigo}
      </div>

      <div
        className="
          text-sm
          text-gray-600
          mt-2
        "
      >
        Guarde este código
        para recuperar o cálculo futuramente.
      </div>

    </section>
  );
}
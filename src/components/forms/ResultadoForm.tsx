"use client";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

export function ResultadoForm() {
  const {
    calculo
  } = useCalculoForm();

  return (
    <section
      className="
        border
        rounded
        bg-white
        p-4
      "
    >
      <h2
        className="
          text-xl
          font-bold
          mb-4
        "
      >
        Resultado
      </h2>

      <div className="space-y-2">

        <div>
          Débitos cadastrados:{" "}
          {calculo.debitos.length}
        </div>

        <div>
          Processo:{" "}
          {
            calculo.identificacao
              .numeroProcesso
          }
        </div>

        <div>
          Autor:{" "}
          {
            calculo.identificacao
              .autor
          }
        </div>

        <div>
          Réu:{" "}
          {
            calculo.identificacao
              .reu
          }
        </div>

        <div className="font-bold">
          Total Final:{" "}
          {
            calculo.resultado
              .totalFinal
          }
        </div>

      </div>
    </section>
  );
}